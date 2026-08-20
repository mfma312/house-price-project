import os
from dataclasses import dataclass
from pathlib import Path

@dataclass(frozen=True)
class Settings:
    api_title: str = os.getenv("API_TITLE", "House Price Prediction API")
    api_version: str = os.getenv("API_VERSION", "1.0.0")
    model_path: Path = Path(os.getenv("MODEL_PATH", "models/house_price.pkl"))
    locations_path: Path = Path(os.getenv("LOCATIONS_PATH", "models/locations.json"))
    frontend_url: str = os.getenv("FRONTEND_URL", "http://localhost:5173")

settings = Settings()
