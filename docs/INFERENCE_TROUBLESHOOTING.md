# Live Inference — Validation & Troubleshooting

The dashboard includes working Streamlit bridge and model inference code, but successful predictions depend on access to the model artifacts. The 36 model entries are *available configurations*, not proof that all 36 models have been verified on the deployment host.

## Prerequisites

- Set `HF_TOKEN` in Streamlit Community Cloud Secrets (read-only token authorized for the private model repository), **or** use `FINSIGHT_MODEL_DIR` pointing to a local directory with the expected model-ID folders.
- Confirm `dashboard_connection.json` has a valid repository ID and revision/commit that still exist.
- Use Python 3.11 and the pinned dependencies in `requirements.txt`.

## Diagnose

1. On **Prediksi Langsung**, choose a model and click **Periksa akses model**. The access test calls the Hugging Face file-list endpoint and does not download weights.
2. If access passes, enter a review and click **Analisis ulasan**. The first inference may download the artifact. Start with an LR or DT model because these consume less memory.
3. If *HF_TOKEN tidak tersedia*, add it to Secrets, then restart the Streamlit application.
4. If *Repositori model tidak dapat diakses*, verify token permissions and the private model repository.
5. If *artefak konfigurasi tidak ditemukan*, check the model-ID folders under the commit specified in `dashboard_connection.json`.
6. If inference fails with an OOM or import error, inspect Streamlit logs and first try `FINSIGHT_ALLOWED_FAMILIES="lr,dt,majority"`. This is a deployment diagnostic, not a change in the research metrics.
7. Model performance tables and the published research report come from Google Drive folder `tubes_ml_insiden_100k 3`, while live inference continues to use model artifacts in the existing Hugging Face repository. These are distinct sources and should not be represented as identical runs without artifact and split verification.

## Build and restart

```bash
npm install
npm run check:data
npm run build:streamlit
python -m unittest discover -s tests -v
python -m streamlit run streamlit_app.py
```

For a Cloud deployment, commit `streamlit_build/finsight.js` and `streamlit_build/finsight.css` after building locally. Restart the Cloud app if an older in-process bundle remains cached.
