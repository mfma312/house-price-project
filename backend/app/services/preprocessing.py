import json
from pathlib import Path
import pandas as pd

MODEL_COLUMNS = [
    "carpet_area_sqft",
    "floor_num",
    "bathroom",
    "balcony",
    "location_grouped",
    "Furnishing",
    "Transaction",
    "Ownership",
    "facing",
]

def load_locations(path: Path) -> list[str]:
    if not path.exists():
        return ["other"]
    with path.open("r", encoding="utf-8") as f:
        locations = json.load(f)
    return locations if isinstance(locations, list) and locations else ["other"]

def make_input_dataframe(payload, locations: list[str]) -> pd.DataFrame:
    location = payload.location.strip()
    if location not in locations:
        location = "other"

    return pd.DataFrame([{
        "carpet_area_sqft": payload.carpet_area_sqft,
        "floor_num": payload.floor_num,
        "bathroom": payload.bathroom,
        "balcony": payload.balcony,
        "location_grouped": location,
        "Furnishing": payload.furnishing.strip(),
        "Transaction": payload.transaction.strip(),
        "Ownership": payload.ownership.strip(),
        "facing": payload.facing.strip(),
    }], columns=MODEL_COLUMNS)
