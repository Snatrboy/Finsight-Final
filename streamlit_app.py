"""FinSight ABSA Final — one Streamlit app hosting the original six-page React UI."""
from pathlib import Path
from collections import deque
import os

# Shared CPU hosting: avoid a large thread pool per math library.
# These must be configured before model/NumPy/PyTorch imports.
for _variable in ("OMP_NUM_THREADS", "MKL_NUM_THREADS", "OPENBLAS_NUM_THREADS", "NUMEXPR_NUM_THREADS"):
    os.environ.setdefault(_variable, "2")

import streamlit as st
from finsight_server import available_models, max_batch, process_action, setting

st.set_page_config(page_title="FinSight 2.0 — ABSA Dashboard", page_icon="📊", layout="wide", initial_sidebar_state="collapsed")

# Streamlit reserves margins for ordinary Python widgets; React is the entire page.
st.markdown("""<style>
[data-testid="stAppViewContainer"] { background: #e9e9e8; }
[data-testid="stMainBlockContainer"], .block-container { max-width: 100% !important; padding: 0 !important; margin: 0 !important; }
[data-testid="stHeader"] { display: none; }
[data-testid="stBottom"] { display: none; }
</style>""", unsafe_allow_html=True)

root = Path(__file__).resolve().parent
bundle = root / "streamlit_build" / "finsight.js"
styles = root / "streamlit_build" / "finsight.css"
if not bundle.exists() or not styles.exists():
    st.error("Build React untuk Streamlit belum tersedia.")
    st.code("npm install\nnpm run build:streamlit", language="bash")
    st.info("Commit folder streamlit_build/ ke GitHub setelah build lokal. Streamlit Cloud tidak perlu menjalankan npm.")
    st.stop()

# V2 components allow raw JavaScript + CSS, so no extra Python wheel/package build is required.
@st.cache_resource(show_spinner=False)
def register_frontend(js_path: str, css_path: str, build_signature: tuple[int, int]):
    return st.components.v2.component(
        "finsight_react_v05",
        html='<div id="finsight-root"></div>',
        # Streamlit v2 strips leading whitespace while distinguishing inline
        # source from asset paths. Keep an INTERNAL newline after a comment.
        # Streamlit Component v2 executes the compiled React bundle in a browser.
        # A few transitive libraries may still reference Node's `process` global.
        # Initialize the browser shim BEFORE the bundle is evaluated.
        js=(
            "/* FinSight browser compatibility */\n"
            "globalThis.process ??= { env: { NODE_ENV: 'production' } };\n"
            "globalThis.process.env ??= { NODE_ENV: 'production' };\n"
            "globalThis.process.env.NODE_ENV ??= 'production';\n"
            + Path(js_path).read_text(encoding="utf-8")
        ),
        css="/* FinSight inline CSS */\n" + Path(css_path).read_text(encoding="utf-8"),
        isolate_styles=True,
    )

component = register_frontend(str(bundle), str(styles), (bundle.stat().st_mtime_ns, styles.stat().st_mtime_ns))
st.session_state.setdefault("finsight_reply", None)
st.session_state.setdefault("finsight_last_request_id", None)
st.session_state.setdefault("finsight_request_times", deque())

# Only metadata/results cross the boundary. HF_TOKEN is never sent to the browser.
result = component(
    key="finsight_main",
    data={
        "models": available_models(),
        "max_batch": max_batch(),
        "model_access_configured": bool(setting("HF_TOKEN") or setting("FINSIGHT_MODEL_DIR")),
        "response": st.session_state["finsight_reply"],
    },
    on_action_change=lambda: None,
)

request = getattr(result, "action", None)
if isinstance(request, dict):
    request_id = request.get("id")
    if isinstance(request_id, str) and request_id != st.session_state["finsight_last_request_id"]:
        st.session_state["finsight_last_request_id"] = request_id
        with st.spinner("Memuat model dan memproses inferensi…"):
            st.session_state["finsight_reply"] = process_action(
                request, st.session_state["finsight_request_times"]
            )
        st.rerun()
