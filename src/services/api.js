// Vite proxy forwards /api locally; production VITE_API_BASE_URL points to public API.
// NEVER store Hugging Face tokens or other secrets in VITE_* variables.
const base = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");

async function fetchJson(path, options = {}) {
  let response;
  try {
    response = await fetch(`${base}${path}`, { cache: "no-store", ...options });
  } catch {
    throw new Error(
      "Backend tidak dapat dihubungi. Periksa alamat API dan status server.",
    );
  }
  const payload = await response.json().catch(() => null);
  if (!response.ok) {
    let detail = payload?.detail;
    if (Array.isArray(detail)) detail = detail.map((x) => x.msg).join("; ");
    throw new Error(detail || `Permintaan gagal (HTTP ${response.status}).`);
  }
  return payload;
}
export const fetchModels = () => fetchJson("/api/models");
export const predictReview = (modelId, text) =>
  fetchJson("/api/predict", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ model_id: modelId, text }),
  });
export const predictBatch = (modelId, texts) =>
  fetchJson("/api/predict/batch", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ model_id: modelId, texts }),
  });
