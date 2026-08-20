# Architecture

```text
┌──────────────────────────────┐
│ React + TypeScript + Vite    │
│ http://localhost:5173        │
│ Prediction Form / Result UI  │
└──────────────┬───────────────┘
               │ POST /predict
               ▼
┌──────────────────────────────┐
│ FastAPI                      │
│ http://localhost:8000        │
│ Validation + preprocessing   │
└──────────────┬───────────────┘
               │
               ▼
┌──────────────────────────────┐
│ Scikit-learn Pipeline        │
│ Gradient Boosting Regressor  │
│ house_price.pkl              │
└──────────────┬───────────────┘
               │
               ▼
        Predicted Price
```
