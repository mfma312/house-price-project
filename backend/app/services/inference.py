from pathlib import Path
import joblib

class ModelService:
    def __init__(self, model_path: Path):
        self.model_path = model_path
        self.model = None

    def load(self):
        if not self.model_path.exists():
            raise FileNotFoundError(
                f"Model not found at {self.model_path}. "
                "Run the notebook first to generate backend/models/house_price.pkl."
            )
        self.model = joblib.load(self.model_path)

    def predict(self, dataframe):
        if self.model is None:
            raise RuntimeError("Model has not been loaded.")
        return float(self.model.predict(dataframe)[0])
