from fastapi import APIRouter, Request
from app.schemas.prediction import PredictionRequest, PredictionResponse
from app.services.preprocessing import make_input_dataframe

router = APIRouter()

@router.get("/health")
def health(request: Request):
    return {"status": "ok"}

@router.post("/predict", response_model=PredictionResponse)
def predict(payload: PredictionRequest, request: Request):
    dataframe = make_input_dataframe(payload, request.app.state.locations)
    predicted_price = request.app.state.model_service.predict(dataframe)
    return {"status": "ok", "predicted_price": predicted_price}
