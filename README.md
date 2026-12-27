# FinSight ABSA

**Research analytics and interactive aspect-based sentiment analysis for Indonesian digital finance applications.**

FinSight ABSA combines a React dashboard with a Streamlit inference service. The project analyzes consumer reviews across six service aspects, compares machine learning and neural approaches, and supports single-review and batch predictions. Research charts are based on aggregates exported from the project dataset; no raw review text is distributed in this repository.

## Project overview

| Measure | Research corpus |
| --- | ---: |
| Applications | 10 |
| Reviews collected | 100,000 |
| Reviews after cleaning | 68,549 |
| Human-annotated reviews | 1,098 |
| Gold training reviews | 789 |
| In-domain test reviews | 184 |
| Out-of-domain test reviews | 125 |
| Experiment configurations | 44 |
| Individual evaluation rows | 292 (146 ID and 146 OOD) |
| Inference model configurations | 36 |

The six aspect categories are **security and fraud**, **funds and balances**, **transactions**, **verification and account blocking**, **access and login**, and **fees and limits**. Each category has four labels: *not discussed*, *negative*, *neutral*, and *positive*.

## Features

- **Overview:** research counts, application composition, aspect frequency, sentiment distribution, and highest-performing experiment configurations.
- **Model Evaluation:** in-domain/out-of-domain metrics, experiment filters, downloadable result tables, available per-aspect classification reports, and published confusion matrix figures.
- **Dataset Explorer:** label counts by application, data source, aspect, and sentiment.
- **Single Prediction:** interactive model inference for one review.
- **Batch Prediction:** multiple reviews, exportable outputs, and inspection of per-aspect predictions.
- **Methodology:** processing stages, experimental approach, and searchable research configurations.

### Research results and inference models

FinSight presents **research evaluation aggregates** and **live model inference** as separate, clearly identified functions. Evaluation reports originate from `tubes_ml_insiden_100k 3/absa/hasil_final`; model predictions use the configured inference artifacts. A research result is not asserted to be a measurement of a particular deployed artifact unless the corresponding checkpoint and evaluation protocol have been independently matched.

For repeated runs, the dashboard reports the arithmetic mean of each metric for a given model, augmentation, and split. Standard deviations and run counts are included in the CSV download. Evaluation configurations are not the same thing as deployable model IDs.

## Technology

- React 19 and Vite for the web interface.
- Python and Streamlit for hosting and the server-side inference bridge.
- scikit-learn, PyTorch, Transformers, and Hugging Face for model loading and prediction.
- Streamlit Custom Components v2 for connecting React to Python without a separate public API server.

The React bundle is built locally and committed for Streamlit Community Cloud. Private model tokens remain server-side.

## Getting started

Requirements: **Node.js 20+**, **Python 3.11**, **Git**, and npm. macOS and Linux commands:

```bash
# In the repository root
npm install
npm run check:data
npm run build:streamlit

python3.11 -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip
python -m pip install -r requirements.txt

python -m streamlit run streamlit_app.py
```

Open `http://localhost:8501`. The six dashboard pages can render without a Hugging Face token. For inference, configure a **read-only** Hugging Face token in Streamlit secrets or environment variables. Do not place credentials in the frontend or commit them to Git.

Read **[Local development and deployment](docs/SETUP_DEPLOY.md)** for a complete VS Code, macOS, GitHub, and Streamlit Community Cloud walkthrough.

## Repository layout

```text
FinSight-ABSA-Final/
├── src/
│   ├── pages/              # Six React dashboard pages
│   ├── components/         # Layout components
│   ├── data/               # Public aggregate research JSON and inference listing
│   ├── assets/             # Published research figures
│   ├── streamlit/          # React ↔ Streamlit bridge
│   └── styles/             # Application styles
├── research/               # Small, public aggregate research tables
├── scripts/                # Source and build checks
├── streamlit_build/        # Generated JS/CSS, committed after local build
├── docs/                   # Installation and methodology notes
├── tests/                  # Inference bridge and research integrity tests
├── engine.py               # Model inference engine
├── neural.py               # Neural inference helper
├── finsight_server.py      # Python service layer
├── streamlit_app.py        # Streamlit entry point
├── registry.json           # Available inference configurations
└── dashboard_connection.json
```

### Data provenance

Research summaries are derived **exclusively** from the `tubes_ml_insiden_100k 3` Drive directory. Source files used include `ringkasan_data.csv`, `hasil_semua_eksperimen.csv`, `perbandingan_fase_A_vs_B.csv`, `classification_report_per_aspek.csv`, `reviews_clean.csv`, and `label_seluruh_data_bersih.csv`. Review content and review IDs are **not included** in the distributed project. Source-generated aggregate arrays are in `src/data/` and source report CSVs are in `research/`.

Confusion matrix images cover the selected IndoBERT mean-pool + full EDA experiment for ID and OOD; the source folder did not contain a complete per-configuration confusion matrix export for all 44 configurations. These figures are intentionally not misrepresented as universally applicable to every model.

## Quality checks

```bash
npm run check:data
python -m unittest discover -s tests -v
npm run build:streamlit
```

These checks validate source data, registry consistency, and the Python bridge using mocked inference. Successful test execution does not guarantee that every neural model will fit into a free Streamlit Cloud instance; actual inference must also be validated with credentials on the deployment environment.

## Privacy, security, and limitations

This repository excludes raw reviews, review identifiers, original gold-label row-level datasets, training notebooks, private checkpoints, and authentication credentials. Predictions are model estimates, not claims about financial service providers. Labels marked as model-generated are not human annotations. Evaluation scores can vary across seeds and splits. Free hosting availability and resource capacity are not guaranteed.

## Deployment

This repository uses `streamlit_app.py` as the entry point. Build the React bundle locally with `npm run build:streamlit` and commit `streamlit_build/finsight.js` and `streamlit_build/finsight.css`. Configure `HF_TOKEN` in Streamlit Community Cloud **Secrets**, never in GitHub source code. Full directions: **[docs/SETUP_DEPLOY.md](docs/SETUP_DEPLOY.md)**.

## Project status

The repository provides a functional research dashboard and inference integration. Cloud inference depends on access to model artifacts and available server resources. The research dataset and model artifacts are not publicly redistributed here.

## Interface and model availability

The application uses an editorial, section-based layout and includes classification reports available in the research archive. The report viewer only exposes configurations present in the source files.

To enable live inference, configure a read-only `HF_TOKEN` in Streamlit Secrets with access to the repository and revision specified in `dashboard_connection.json`, or set `FINSIGHT_MODEL_DIR` to a verified local model-artifact directory. The **Periksa akses model** control verifies repository/artifact availability without loading weights. Successful access checks do not guarantee that a neural model will fit within the hosting memory limit.

For inference diagnostics and backend readiness, see [`docs/INFERENCE_TROUBLESHOOTING.md`](docs/INFERENCE_TROUBLESHOOTING.md).
