# Repository migration checklist

This final distribution is designed as a self-contained project. Creating a fresh GitHub repository is safer than merging over a previous prototype.

## Replace

When updating the existing FinSight 2.0 repository, replace `README.md`, `.gitignore`, `package.json`, `src/data/`, the React pages in `src/pages/`, and `src/assets/` with the final versions. Add `research/`, `docs/`, and the research validation test.

**Important:** keep `engine.py`, `neural.py`, `finsight_server.py`, `streamlit_app.py`, `registry.json`, and `dashboard_connection.json` from this package as a matched set. Their inference IDs are different from the research configuration IDs.

## Remove obsolete material

Remove development-only copies with names such as `prototype*`, `trial*`, `v0.2*`, `v0.3*`, or `v0.4*` when they are not referenced in code; remove superseded patch documentation and duplicate ZIP files. Do not delete a file merely because its name is unfamiliar: inspect it and verify references. No historical model checkpoint is needed inside the public repository because inference artifacts are loaded through the private model storage.

Keep `src/data/inferenceRegistry.json` and root `registry.json` (36 inference configurations); keep `src/data/modelRegistry.json` (44 evaluation configurations). Both are required by different application features.

## Never commit

The `.gitignore` excludes `.venv/`, `node_modules/`, `.streamlit/secrets.toml`, `.env`, raw reviews, record-level label CSVs, model weight files, and notebooks. Do not force-add those resources. Only small public aggregate research files in `research/` and `src/data/` should be in the repository.

## Required generated files

The GitHub repository **must include** both `streamlit_build/finsight.js` and `streamlit_build/finsight.css` after running `npm run build:streamlit`. If these are not created locally, the Streamlit deployment cannot display React. Do not commit `streamlit_build/BUILD_FIRST.txt`.
