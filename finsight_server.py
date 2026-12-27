"""FinSight inference bridge for Streamlit Community Cloud.

No React-side access to HF_TOKEN and no separate FastAPI server.
Uses the original project's engine.py and neural.py unchanged.
"""
from __future__ import annotations

import json
import os
import re
import time
import logging
import threading
from collections import deque
from pathlib import Path

ROOT = Path(__file__).resolve().parent
REGISTRY = json.loads((ROOT / "registry.json").read_text(encoding="utf-8"))
CONNECTION = json.loads((ROOT / "dashboard_connection.json").read_text(encoding="utf-8"))
MODELS = {m["artifact_id"]: m for m in REGISTRY}
CLASSES = ("Tidak dibahas", "Negatif", "Netral", "Positif")
MODEL_ID_PATTERN = re.compile(r"^[0-9a-f]{16}$")
MAX_TEXT_LENGTH = 5_000
LOGGER = logging.getLogger("finsight.performance")

# Shared process-wide protection: preserve all 36 models but execute only one
# prediction at a time. Static pages are not blocked by this semaphore.
INFERENCE_SLOT = threading.BoundedSemaphore(1)
GLOBAL_RATE_LOCK = threading.Lock()
GLOBAL_REQUESTS = deque()


def global_rate_limit() -> None:
    # This guards cumulative visitor load, unlike the original per-session limit.
    # Count inferencing requests, not simple viewing of the dashboard.
    try:
        limit = max(1, min(120, int(setting("FINSIGHT_GLOBAL_REQUESTS_PER_MIN", "16"))))
    except ValueError:
        limit = 16
    with GLOBAL_RATE_LOCK:
        now = time.monotonic()
        while GLOBAL_REQUESTS and GLOBAL_REQUESTS[0] <= now - 60:
            GLOBAL_REQUESTS.popleft()
        if len(GLOBAL_REQUESTS) >= limit:
            raise UserFacingError("Server sedang ramai. Silakan coba kembali beberapa saat.")
        GLOBAL_REQUESTS.append(now)


def inference_chunk(family: str) -> int:
    # Retain the user-facing batch limit (20 by default). Use smaller forward
    # passes for transformer models and larger ones for cheap classical models.
    default = 2 if family == "bert" else (4 if family == "lstm" else 20)
    name = "FINSIGHT_NEURAL_CHUNK" if family in {"bert", "lstm"} else "FINSIGHT_CLASSICAL_CHUNK"
    try:
        requested = int(setting(name, str(default)))
    except ValueError:
        requested = default
    return max(1, min(20, requested))



class UserFacingError(Exception):
    """Safe error text to display in the public React UI."""


def setting(name: str, default: str = "") -> str:
    """Read server environment or Streamlit secrets without exposing values."""
    if os.environ.get(name):
        return os.environ[name]
    try:
        import streamlit as st
        value = st.secrets.get(name, default)
    except Exception:  # No local secrets.toml, or streamlit not installed during isolated tests.
        return default
    return str(value) if value is not None else default


def max_batch() -> int:
    try:
        raw = int(setting("FINSIGHT_MAX_BATCH", "20"))
    except ValueError:
        raw = 20
    return max(1, min(raw, 500))


def available_models() -> list[dict]:
    """All 36 research configurations unless explicitly restricted for low-RAM cloud."""
    raw = setting("FINSIGHT_ALLOWED_FAMILIES", "").strip()
    families = {part.strip().lower() for part in raw.split(",") if part.strip()}
    id_raw = setting("FINSIGHT_ALLOWED_MODEL_IDS", "").strip()
    ids = {part.strip() for part in id_raw.split(",") if part.strip()}
    result = []
    for model in REGISTRY:
        if families and model["family"].lower() not in families:
            continue
        if ids and model["artifact_id"] not in ids:
            continue
        result.append({
            "model_id": model["artifact_id"],
            "name": model["name"],
            "phase": model["phase"],
            "mode": model["mode"],
            "family": model["family"],
        })
    return result


def verify_action(action: object) -> tuple[str, dict, list[str]]:
    """Validate untrusted component input before touching model artifacts."""
    if not isinstance(action, dict):
        raise UserFacingError("Permintaan tidak valid.")
    action_type = action.get("type")
    if action_type not in {"predict", "batch"}:
        raise UserFacingError("Jenis permintaan tidak dikenali.")
    model_id = action.get("model_id")
    if not isinstance(model_id, str) or not MODEL_ID_PATTERN.fullmatch(model_id):
        raise UserFacingError("Identitas model tidak valid.")
    model = MODELS.get(model_id)
    if model is None or model_id not in {m["model_id"] for m in available_models()}:
        raise UserFacingError("Model tidak tersedia untuk server ini.")
    texts = [action.get("text")] if action_type == "predict" else action.get("texts")
    if not isinstance(texts, list) or not (1 <= len(texts) <= max_batch()):
        raise UserFacingError(f"Jumlah ulasan harus 1–{max_batch()}.")
    if any(not isinstance(t, str) or not t.strip() or len(t) > MAX_TEXT_LENGTH for t in texts):
        raise UserFacingError("Setiap ulasan harus berisi 1–5.000 karakter.")
    return action_type, model, texts


def format_predictions(model: dict, texts: list[str], norm: list[str], raw) -> dict:
    """Same output layout as the previously working FastAPI backend."""
    if raw.shape != (len(texts), 6, 4):
        raise ValueError("Keluaran model tidak sesuai dengan 6 aspek × 4 kelas.")
    results = []
    for text, normalized, matrix in zip(texts, norm, raw):
        aspects = []
        for i, label in enumerate(model["labels"]):
            probs = matrix[i].tolist()
            cls = int(max(range(4), key=lambda j: probs[j]))
            aspects.append({
                "key": label,
                "name": model["aspects"].get(label.removeprefix("a_"), label),
                "class_id": cls,
                "sentiment": CLASSES[cls],
                "confidence": round(float(probs[cls]), 6),
                "probabilities": [round(float(v), 6) for v in probs],
            })
        results.append({"normalized": normalized, "aspects": aspects})
    return {"model_id": model["artifact_id"], "count": len(results), "results": results}


def infer_action(action: dict) -> dict:
    """Run actual inference. Never substitute a mock if the model fails."""
    action_type, model, texts = verify_action(action)
    token = setting("HF_TOKEN")
    local_dir = setting("FINSIGHT_MODEL_DIR")
    if not token and not local_dir:
        raise UserFacingError("HF_TOKEN belum tersedia di Streamlit Secrets. Aktifkan akses baca ke artefak model terlebih dahulu.")
    if local_dir:
        os.environ["FINSIGHT_MODEL_DIR"] = local_dir
    from engine import normalize_model_v2, predict
    import numpy as np
    norm = [normalize_model_v2(t) for t in texts]
    if any(not t for t in norm):
        raise UserFacingError("Ada ulasan kosong setelah normalisasi.")
    # Keep per-forward-pass memory modest, especially for BERT.
    matrices = []
    chunk_size = inference_chunk(model["family"])
    for start in range(0, len(texts), chunk_size):
        matrices.append(predict(model, texts[start:start + chunk_size], CONNECTION, token or None))
    raw = np.concatenate(matrices, axis=0)
    formatted = format_predictions(model, texts, norm, raw)
    if action_type == "predict":
        return {"model_id": formatted["model_id"], "result": formatted["results"][0]}
    return formatted



def check_model_access(model_id: str) -> dict:
    # Verify metadata access without loading model weights.
    if not isinstance(model_id, str) or model_id not in MODELS or model_id not in {m['model_id'] for m in available_models()}:
        raise UserFacingError("Model tidak tersedia pada server.")
    local_dir = setting('FINSIGHT_MODEL_DIR')
    if local_dir:
        folder = Path(local_dir) / model_id
        if not folder.is_dir():
            raise UserFacingError("Folder artefak model tidak ditemukan pada FINSIGHT_MODEL_DIR.")
        return {'accessible': True, 'message': 'Folder artefak lokal ditemukan. Pemeriksaan ini belum memuat bobot model.'}
    token = setting('HF_TOKEN')
    if not token:
        raise UserFacingError("HF_TOKEN tidak tersedia. Tambahkan token read-only pada Streamlit Secrets.")
    try:
        from huggingface_hub import HfApi
        files = HfApi().list_repo_files(repo_id=CONNECTION['repo_id'], revision=CONNECTION['revision'], token=token)
    except Exception as exc:
        name = type(exc).__name__
        if name in ('RepositoryNotFoundError', 'HfHubHTTPError'):
            raise UserFacingError('Repositori model tidak dapat diakses. Periksa HF_TOKEN dan izin repositori privat.') from exc
        if name == 'RevisionNotFoundError':
            raise UserFacingError('Commit model pada dashboard_connection.json tidak ditemukan.') from exc
        raise UserFacingError(f'Pemeriksaan akses Hugging Face gagal ({name}). Periksa jaringan dan log Streamlit.') from exc
    if not any(f.startswith(model_id + '/') for f in files):
        raise UserFacingError('Akses repositori berhasil, tetapi artefak konfigurasi ini tidak ditemukan.')
    return {'accessible': True, 'message': 'Akses repositori dan folder model terverifikasi. Pengunduhan bobot belum dilakukan.'}

def process_action(action: object, prior_requests: deque | None = None) -> dict:
    """Single JSON-compatible reply for the React component."""
    request_id = action.get("id") if isinstance(action, dict) else "unknown"
    if not isinstance(request_id, str) or len(request_id) > 90:
        request_id = "unknown"
    try:
        # Per-session soft limit; Cloud resources remain shared among visitors.
        if prior_requests is not None:
            now = time.monotonic()
            while prior_requests and prior_requests[0] < now - 60:
                prior_requests.popleft()
            if len(prior_requests) >= 8:
                raise UserFacingError("Batas 8 permintaan per menit tercapai. Coba lagi sebentar.")
            prior_requests.append(now)
        if isinstance(action, dict) and action.get('type') == 'check_access':
            payload = check_model_access(action.get('model_id'))
        else:
            global_rate_limit()
            try:
                timeout = max(1, min(180, int(setting("FINSIGHT_QUEUE_TIMEOUT", "120"))))
            except ValueError:
                timeout = 120
            queued_at = time.monotonic()
            if not INFERENCE_SLOT.acquire(timeout=timeout):
                raise UserFacingError("Server sedang menjalankan prediksi lain. Silakan coba lagi.")
            queue_seconds = time.monotonic() - queued_at
            try:
                began = time.monotonic()
                payload = infer_action(action)
                duration = time.monotonic() - began
                family = MODELS.get(action.get("model_id"), {}).get("family", "unknown")
                # Do not log review text, tokens, or user identifiers.
                LOGGER.warning("inference family=%s batch=%d queue_s=%.2f compute_s=%.2f",
                               family, payload.get("count", 1), queue_seconds, duration)
            finally:
                INFERENCE_SLOT.release()
        return {"id": request_id, "ok": True, "payload": payload}
    except UserFacingError as exc:
        return {"id": request_id, "ok": False, "error": str(exc)}
    except Exception as exc:
        import logging
        logging.getLogger("finsight.streamlit").exception("Inference error: %s", type(exc).__name__)
        return {"id": request_id, "ok": False,
                "error": f"Inferensi gagal ({type(exc).__name__}). Periksa log Streamlit; konfigurasi model mungkin tidak muat di server gratis."}
