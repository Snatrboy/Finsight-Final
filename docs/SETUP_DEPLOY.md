# FinSight ABSA — VS Code, GitHub, and Streamlit Community Cloud

This guide is a reproducible setup and deployment procedure. Commands below target **macOS** using Terminal inside Visual Studio Code. The dashboard app is **`streamlit_app.py`**, not `app.py`.

## 1. Install the prerequisites

Install **VS Code**, Git, Node.js 20 or later (recommended LTS), and **Python 3.11**. Check versions in macOS Terminal:

```bash
code --version   # optional: VS Code command-line launcher
node --version
npm --version
python3.11 --version
git --version
```

In VS Code, install the official **Python** extension. Optionally install ESLint. Do not copy an old `.venv` from another project.

## 2. Open the final project

Unzip `FinSight_ABSA_Final.zip` into a working directory such as `~/Documents/FinSight-ABSA-Final`. Open **File → Open Folder** in VS Code and select the project root: the folder containing `package.json` and `streamlit_app.py`. Then use **Terminal → New Terminal**.

```bash
cd ~/Documents/FinSight-ABSA-Final
pwd
ls -la
```

Ensure `src/`, `package.json`, `requirements.txt`, `streamlit_app.py`, and `finsight_server.py` exist. **Do not** run `streamlit run app.py` (that file is not part of this project).

## 3. Build the React frontend

```bash
npm install
npm run check:data
npm run build:streamlit
```

Check that the build produced:

```text
streamlit_build/finsight.js
streamlit_build/finsight.css
```

The two files are needed for Cloud deployment. If they are missing, solve the build error before continuing; Streamlit Cloud will not run npm automatically.

Optional pure React preview (for web UI only; not connected to Streamlit inference):

```bash
npm run dev
```

## 4. Prepare Python in VS Code

```bash
python3.11 -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
```

In VS Code run **Command Palette → Python: Select Interpreter**, then choose `.venv/bin/python`. Always check `python --version` to confirm it reports Python 3.11.

In a terminal already activated with `.venv`:

```bash
python -m unittest discover -s tests -v
python -m streamlit run streamlit_app.py
```

Open `http://localhost:8501` and check all six pages: Overview, Prediction, Batch, Evaluation, Dataset, Methodology. All public research charts should load without a token.

## 5. Enable inference securely

Private model artifacts are configured in `dashboard_connection.json`. This file contains the model repository and revision, **not a secret**. Do not change it unless you also verify a compatible model registry and checkpoints.

A read-only Hugging Face token can be configured in a local `.streamlit/secrets.toml` (which is ignored by Git):

```bash
cp .streamlit/secrets.toml.example .streamlit/secrets.toml
```

Edit `secrets.toml` **locally** to set `HF_TOKEN` to your actual private token. Never include it in source code, screenshots, issues, or commits. Alternatively use a temporary environment variable. For a tokenless demonstration, Overview, Evaluation, Dataset, and Methodology still work.

If inference cannot access the model repository, inspect the terminal log and verify the token has read access. The server might also lack RAM for large neural models; trying a classical model first is useful.

## 6. Create a clean GitHub repository

Recommended: create a **new empty repository** named `FinSight-ABSA-Final`. Do not initialize it with a README, because this project already has one.

In VS Code terminal:

```bash
cd ~/Documents/FinSight-ABSA-Final
# Verify local paths before committing
git init
git branch -M main
git status

# Optional: inspect exactly what will enter public GitHub
git add .
git status --short
```

**STOP if `git status --short` lists** `.env`, `.streamlit/secrets.toml`, `node_modules`, `.venv`, raw reviews, individual gold labels, checkpoint/model binaries, or notebooks. Correct `.gitignore`, then stage again. The intended JS and CSS build files **must** appear.

Once correct:

```bash
git commit -m "Release FinSight ABSA research dashboard"
git remote add origin https://github.com/YOUR_USERNAME/FinSight-ABSA-Final.git
git push -u origin main
```

Use your own real repository URL instead of `YOUR_USERNAME`. GitHub may prompt you to authenticate in a browser. Never paste a GitHub token into source files.

### Replacing the existing FinSight 2.0 repository instead

The **safe option** is to publish a new repository and keep the previous one intact. If you want to keep the existing repository URL, back it up first, create a fresh local branch from its current `main`, replace project files with this final package, inspect `git status`, and commit the changes. Do not copy the `.git` directory from a ZIP or delete a repository's Git history. Before removing old files, compare against the removal checklist in `docs/FILE_MIGRATION.md`.

## 7. Deploy on Streamlit Community Cloud

1. Visit **https://share.streamlit.io/** and sign in with GitHub.
2. Choose **Create app** → **Deploy from GitHub** (interface wording may differ).
3. Select the new `FinSight-ABSA-Final` repository.
4. Set branch `main` and main file path **`streamlit_app.py`**.
5. Set Python to **3.11** if offered under advanced settings.
6. Open **App settings → Secrets** and enter:

```toml
HF_TOKEN = "hf_your_read_only_token"
FINSIGHT_MAX_BATCH = "20"
```

Replace the placeholder with your own private token. Cloud Secrets must never be committed. If no model access is desired, omit the secret, and research pages remain usable.

7. Deploy. Test every page on desktop and mobile, and make one short prediction with an existing classical model. A neural model might exceed free hosting resources.
8. When you update files in GitHub `main`, the cloud app usually rebuilds; check the deployment logs if the page does not refresh.

## 8. Troubleshooting

| Error | Action |
| --- | --- |
| `File does not exist: app.py` | Run `python -m streamlit run streamlit_app.py` from the project root. |
| Build React belum tersedia | Run `npm install && npm run build:streamlit`; commit the generated CSS/JS. |
| `ModuleNotFoundError: ...` | Confirm `.venv` is active and `pip install -r requirements.txt` completed. |
| `npm: command not found` | Install Node.js LTS and reopen Terminal. |
| Permission error for model repository | Verify `HF_TOKEN` is in Secrets and has read permission. |
| High RAM / deployment restarts | Try a classical model and review Cloud limits. CPU/RAM capacity is outside the repository's control. |
| Wrong model scores shown | Rebuild React (`npm run build:streamlit`) and commit new bundle; old compiled JS may still be deployed. |

## 9. Verify updated research counts

Overview should show **100,000 raw reviews**, **68,549 clean reviews**, and **1,098 human-labeled reviews**. Evaluation contains **44 research configurations**, **292 evaluation rows**, ID n=184, OOD n=125, and the specific confusion matrix image for the selected IndoBERT + EDA experiment. The Prediction/Batch selector uses the separate 36-model inference registry; this difference is intentional.

To validate the source and dashboard assets locally:

```bash
python -m unittest discover -s tests -v
npm run check:data
```

This project does not include private model weights or row-level review corpora. Do not upload those files to the public repo to troubleshoot an error.
