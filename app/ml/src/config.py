import os
from pathlib import Path
from dotenv import load_dotenv

load_dotenv()

BASE_DIR = Path(__file__).resolve().parent.parent

def find_data_file(filename: str = "dataset_ekonomi_sumut_final.csv") -> Path:
    """Find dataset file in possible directories."""
    candidates = [
        os.getenv("DATA_PATH"),
        str(BASE_DIR.parent / "data" / "processed"),
        str(BASE_DIR.parent / "data"),
        str(BASE_DIR / "data"),
        "/app/data/processed",
        "/app/data",
    ]
    for candidate in candidates:
        if candidate:
            path = Path(candidate)
            if (path / filename).exists():
                return path / filename
            if path.name == filename and path.exists():
                return path
            
    # Default fallback
    return BASE_DIR.parent / "data" / "processed" / filename


class Settings:
    PROJECT_NAME: str = "DASI-DALIS ML & Analytics Service"
    VERSION: str = "2.0.0"
    API_PREFIX: str = "/api"
    HOST: str = os.getenv("HOST", "0.0.0.0")
    PORT: int = int(os.getenv("PORT", "8000"))
    DATA_FILE: Path = find_data_file()
    UPLOAD_DIR: Path = Path(os.getenv("UPLOAD_DIR", str(BASE_DIR / "uploads")))
    CORS_ORIGINS: list[str] = [
        "http://localhost:3000",
        "http://localhost:5173",
        "http://localhost:8080",
        "http://127.0.0.1:3000",
        "http://127.0.0.1:5173",
        "http://127.0.0.1:8080",
        "*",
    ]

settings = Settings()
settings.UPLOAD_DIR.mkdir(parents=True, exist_ok=True)