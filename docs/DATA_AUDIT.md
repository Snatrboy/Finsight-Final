# Data and evaluation audit

## Source boundary

All research visualizations and tabular performance figures shipped in this project are derived from one source: Google Drive folder **`tubes_ml_insiden_100k 3`**, specifically `absa/hasil_final` and its associated source data in `absa/` and root. Data from similarly named folders or later notebook experiments was **not merged**.

| Quantity | Verification | Result |
| --- | --- | ---: |
| Raw review records | `ringkasan_data.csv` | 100,000 |
| Cleaned review records | `ringkasan_data.csv` and `reviews_clean.csv` | 68,549 |
| Manually annotated records | `ringkasan_data.csv`, `label_seluruh_data_bersih.csv` | 1,098 |
| Training gold | `ringkasan_data.csv` | 789 |
| In-domain gold test | `ringkasan_data.csv` | 184 |
| Out-of-domain gold test | `ringkasan_data.csv` | 125 |
| Results | `hasil_semua_eksperimen.csv` | 292 evaluation rows |
| Unique research configs | model × augmentation | 44 |
| Complete ID/OOD run pairs | 292 / 2 | 146 |
| Served model configurations | pre-existing inference `registry.json` | 36 |

The public JSON stores no original review IDs or user text. Application counts use `reviews_clean.csv` rather than `ulasan_per_aplikasi.csv` because the latter is a validation-accuracy table, not a review-count table.

## Metric definitions

Each configuration is identified by its source `model` and `aug` value. Phase B means semi-automatic gold+pseudo experiments; other entries are Phase A. The `modelRegistry.json` aggregate contains the arithmetic mean of metrics across run rows in `hasil_semua_eksperimen.csv` for each ID/OOD split. For `n > 1`, standard deviation uses sample standard deviation (ddof=1); for `n=1`, std is 0 and should not be interpreted as experimental certainty.

The interactive scoring chart therefore shows averages of results from the source dataset. The full run list is available in the Evaluation tab and `src/data/researchRuns.json`.

## Model inference distinction

The `registry.json` file at the project root and `src/data/inferenceRegistry.json` both reflect 36 available model artifact configurations. These stay unchanged so Prediction and Batch can use existing server IDs. The evaluation model registry contains 44 independent research configurations. There is no asserted one-to-one mapping between an arbitrary aggregate research model ID and a private checkpoint ID. This is essential to avoid silently changing model behavior or mislabelling results.

## Classification reports and confusion matrices

The research source includes 84 individual rows of per-aspect classification report, which are displayed without extrapolation. The source provides two PNG matrices, covering **IndoBERT mean-pool + EDA lengkap**, one each for ID and OOD, with six aspect panels. They are displayed with the actual model attribution. The application does **not** fabricate confusion matrices for the other 43 configurations.

## Privacy and published files

The following source files were used for aggregation but are **not included** in this public project: `raw_reviews.csv`, `reviews_clean.csv`, `label_seluruh_data_bersih.csv`, training pseudo-label rows, and gold row-level datasets. No Hugging Face token or trained model binaries are included. Small aggregate research tables and provenance metadata remain in `research/` and `src/data/`.

## Limitations

This distribution is a research dashboard with a separate inference interface. The analysis of a particular model's performance and the loading of a particular inference artifact are distinct concerns. Cloud resources may not support all 36 neural/transformer models concurrently. Image reports are authentic source figures but do not prove reproducibility for every experimental run.
