# House Price Prediction — End-to-End ML Web App

A complete machine-learning product built from the supplied Student Project Guide: data cleaning and EDA in Jupyter, a scikit-learn regression pipeline, a FastAPI inference API, and a React + TypeScript + Vite frontend.

## Overview

The application predicts an estimated Indian property price from property details such as location, carpet area, floor, bathrooms, balcony count, furnishing, transaction type, ownership, and facing.

The trained model is included because it is only about 469 KB, well below GitHub's 50 MB single-file limit. The raw CSV is intentionally **not** included because it is large (~106 MB). The README explains how to download it.

## Architecture

![Architecture](docs/architecture.md)

```text
React Frontend (5173)
        │ POST /predict
        ▼
FastAPI Backend (8000)
        │
        ▼
scikit-learn preprocessing + Gradient Boosting model
        │
        ▼
Predicted house price
```

## Tech Stack

| Layer | Technology |
|---|---|
| Data / ML | Python 3.11+, Pandas, NumPy, scikit-learn |
| Notebook | Jupyter |
| Visualization | Matplotlib, Seaborn |
| Model | Linear Regression + Gradient Boosting Regressor |
| Backend | FastAPI, Uvicorn, Pydantic |
| Frontend | React, TypeScript, Vite, React Router |
| Testing | Pytest, FastAPI TestClient |
| Packaging | Docker |
| Version control | Git + GitHub |

## Project Structure

```text
house-price-app/
├── backend/
│   ├── app/
│   │   ├── api/routes/prediction.py
│   │   ├── core/config.py
│   │   ├── schemas/prediction.py
│   │   ├── services/inference.py
│   │   ├── services/preprocessing.py
│   │   └── main.py
│   ├── models/
│   │   ├── house_price.pkl
│   │   └── locations.json
│   ├── tests/test_prediction.py
│   ├── requirements.txt
│   ├── .env.example
│   └── Dockerfile
├── frontend/
│   ├── public/locations.json
│   ├── src/api/
│   ├── src/components/
│   ├── src/pages/
│   ├── src/types/
│   ├── src/App.tsx
│   └── package.json
├── notebooks/
│   ├── data/README.md
│   ├── outputs/
│   └── house_price_model.ipynb
├── docs/
│   ├── architecture.md
│   └── screenshots/
├── .gitignore
├── PROJECT_CHECKLIST.md
├── notebook_requirements.txt
├── sync_model_artifacts.py
└── README.md
```

## Dataset

Dataset: **House Price by Juhi Bhojani**

Kaggle: https://www.kaggle.com/datasets/juhibhojani/houseprice

### Download

1. Sign in to Kaggle.
2. Open the dataset page above.
3. Download the dataset.
4. Extract it.
5. Put `house_prices.csv` in:

```text
notebooks/data/house_prices.csv
```

The raw CSV is excluded from Git by `.gitignore` because it is approximately 106 MB.

## Notebook / ML Pipeline

Create the environment:

```bash
python -m venv .venv
.venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate
pip install -r notebook_requirements.txt
jupyter notebook
```

Open `notebooks/house_price_model.ipynb`.

The notebook performs:

1. Load and inspect the 187,531 × 21 dataset.
2. Parse prices including Lac/Cr values.
3. Normalize area values to square feet.
4. Extract floor numbers.
5. Convert bathroom/balcony/car-parking values to numeric.
6. Group high-cardinality locations into the top 50 plus `other`.
7. Build a scikit-learn `ColumnTransformer` + `Pipeline`.
8. Train and compare two regression models.
9. Evaluate MAE, RMSE and R².
10. Save `house_price.pkl` and `locations.json`.

## Model Metrics

The selected model is **Gradient Boosting Regressor**.

| Model | MAE (INR) | RMSE (INR) | R² |
|---|---:|---:|---:|
| Linear Regression | 5,343,916.00 | 8,765,002.00 | 0.618489 |
| **Gradient Boosting** | **1,706,154.60** | **4,749,350.03** | **0.887986** |

Gradient Boosting was selected because it achieved the highest test-set R². The executed notebook also contains the EDA plots and the predicted-vs-actual evaluation plot.

## Backend Setup

From the project root:

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

API documentation:

`http://localhost:8000/docs`

Health check:

`http://localhost:8000/health`

### Backend Environment Variables

Copy `.env.example` to `.env` if you need to customize the defaults.

| Variable | Example | Purpose |
|---|---|---|
| `API_TITLE` | `House Price Prediction API` | FastAPI title |
| `API_VERSION` | `1.0.0` | API version |
| `MODEL_PATH` | `models/house_price.pkl` | Trained model path |
| `LOCATIONS_PATH` | `models/locations.json` | Allowed locations |
| `FRONTEND_URL` | `http://localhost:5173` | CORS origin |

`.env` is ignored by Git.

## Frontend Setup

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open:

`http://localhost:5173`

Create `frontend/.env` locally if needed:

```env
VITE_API_BASE_URL=http://localhost:8000
```

### Frontend Environment Variables

| Variable | Example | Purpose |
|---|---|---|
| `VITE_API_BASE_URL` | `http://localhost:8000` | FastAPI base URL |

## API Reference

### GET `/health`

Returns the API health status.

Example:

```bash
curl http://localhost:8000/health
```

Response:

```json
{"status":"ok"}
```

### POST `/predict`

Request body:

```json
{
  "location": "other",
  "carpet_area_sqft": 1200,
  "floor_num": 3,
  "bathroom": 2,
  "balcony": 1,
  "furnishing": "Furnished",
  "transaction": "Resale",
  "ownership": "Freehold",
  "facing": "North"
}
```

Windows CMD curl example:

```bash
curl -X POST "http://localhost:8000/predict" ^
  -H "Content-Type: application/json" ^
  -d "{\"location\":\"other\",\"carpet_area_sqft\":1200,\"floor_num\":3,\"bathroom\":2,\"balcony\":1,\"furnishing\":\"Furnished\",\"transaction\":\"Resale\",\"ownership\":\"Freehold\",\"facing\":\"North\"}"
```

Example response:

```json
{
  "status": "ok",
  "predicted_price": 7944718.14
}
```

## Tests

From `backend`:

```bash
pytest -q
```

The included suite covers health, a valid prediction, and invalid input. The prepared project was verified with **3 passing tests**.

## Screenshots

The `docs/screenshots/` directory contains the prepared UI reference screenshots. For submission, replace/add them with fresh screenshots captured after starting the backend and frontend locally, then keep the same filenames.

### Home / Prediction Form

![Prediction form](docs/screenshots/prediction-form.png)

### Prediction Result

![Prediction result](docs/screenshots/prediction-result.png)

### Swagger API

![Swagger API](docs/screenshots/swagger.png)

## Docker

The backend includes a Dockerfile. After generating/placing the model under `backend/models/`:

```bash
cd backend
docker build -t house-price-api .
docker run -p 8000:8000 house-price-api
```

## GitHub Submission

Before the first commit, `.gitignore` excludes Python caches, virtual environments, `node_modules/`, `dist/`, `.env`, `*.log`, and the raw CSV. The trained `.pkl` is intentionally allowed because the included model is under 50 MB.

Initialize and commit:

```bash
git init
git add .
git commit -m "House price prediction: notebook, FastAPI backend, React frontend"
git branch -M main
```

Create a **public** GitHub repository named `house-price-app` without initializing it with a README, then connect it:

```bash
git remote add origin https://github.com/<your-username>/house-price-app.git
git push -u origin main
```

## Stranger Verification

To verify the repository like a new user:

```bash
git clone https://github.com/<your-username>/house-price-app.git
cd house-price-app
```

Then follow only this README: install the notebook/backend/frontend dependencies, download the CSV into `notebooks/data/`, run the notebook if a fresh model is required, start FastAPI, start Vite, and run the tests.

## Important Git Safety Rules

Do not commit:

- `notebooks/data/house_prices.csv`
- `.env`
- `kaggle.json`
- `.venv/`
- `node_modules/`
- generated logs
- Python cache files

The trained `backend/models/house_price.pkl` is safe to commit because it is approximately 469 KB.
