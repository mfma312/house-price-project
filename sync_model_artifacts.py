from pathlib import Path
import shutil

source = Path("backend/models")
destination = Path("frontend/public")
destination.mkdir(parents=True, exist_ok=True)

locations = source / "locations.json"
if locations.exists():
    shutil.copy2(locations, destination / "locations.json")
    print("Copied locations.json to frontend/public/")
else:
    print("locations.json not found. Run the notebook first.")
