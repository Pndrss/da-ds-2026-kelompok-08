"""Data Cleaning and Dataset Upload Endpoints."""
import io
import uuid
from typing import Any, Dict, List, Optional
from fastapi import APIRouter, File, HTTPException, Query, UploadFile
from fastapi.responses import Response, StreamingResponse
from pydantic import BaseModel
import pandas as pd

from ..services.data_cleaner import DataCleaner

router = APIRouter(prefix="/data", tags=["Data Cleaning"])

# In-memory storage for active cleaning sessions
cleaning_sessions: Dict[str, DataCleaner] = {}


class MissingValuesRequest(BaseModel):
    strategy: str = "drop"
    columns: Optional[List[str]] = None
    fill_value: Optional[Any] = None


class RemoveColumnsRequest(BaseModel):
    columns: List[str]


class RenameColumnsRequest(BaseModel):
    mapping: Dict[str, str]


class ChangeDtypeRequest(BaseModel):
    column: str
    dtype: str


def _read_file_to_df(content: bytes, filename: str) -> pd.DataFrame:
    lower = filename.lower()
    stream = io.BytesIO(content)
    if lower.endswith(".csv"):
        return pd.read_csv(stream)
    elif lower.endswith((".xls", ".xlsx")):
        return pd.read_excel(stream)
    else:
        raise ValueError("Format file tidak didukung. Harap unggah CSV atau Excel (.xlsx/.xls)")


@router.post("/upload")
async def upload_dataset(file: UploadFile = File(...)):
    """Upload CSV or Excel file to initialize a cleaning session."""
    if not file.filename:
        raise HTTPException(status_code=400, detail="Nama file tidak boleh kosong")

    content = await file.read()
    try:
        df = _read_file_to_df(content, file.filename)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

    session_id = f"session_{uuid.uuid4().hex[:8]}"
    cleaner = DataCleaner(df)
    cleaning_sessions[session_id] = cleaner

    return {
        "session_id": session_id,
        "filename": file.filename,
        "info": cleaner.get_info(),
        "preview": cleaner.get_preview(10),
    }


def get_cleaner(session_id: str) -> DataCleaner:
    cleaner = cleaning_sessions.get(session_id)
    if not cleaner:
        raise HTTPException(status_code=404, detail="Session data cleaner tidak ditemukan")
    return cleaner


@router.get("/{session_id}/info")
def get_dataset_info(session_id: str):
    return get_cleaner(session_id).get_info()


@router.get("/{session_id}/preview")
def get_dataset_preview(session_id: str, n: int = Query(10, ge=1, le=100)):
    return get_cleaner(session_id).get_preview(n)


@router.get("/{session_id}/statistics")
def get_dataset_statistics(session_id: str):
    return get_cleaner(session_id).get_statistics()


@router.post("/{session_id}/clean/duplicates")
def remove_duplicates(session_id: str):
    return get_cleaner(session_id).remove_duplicates()


@router.post("/{session_id}/clean/missing")
def handle_missing(session_id: str, payload: MissingValuesRequest):
    return get_cleaner(session_id).handle_missing_values(
        strategy=payload.strategy,
        columns=payload.columns,
        fill_value=payload.fill_value
    )


@router.post("/{session_id}/clean/remove-columns")
def remove_columns(session_id: str, payload: RemoveColumnsRequest):
    return get_cleaner(session_id).remove_columns(payload.columns)


@router.post("/{session_id}/clean/rename-columns")
def rename_columns(session_id: str, payload: RenameColumnsRequest):
    return get_cleaner(session_id).rename_columns(payload.mapping)


@router.post("/{session_id}/clean/change-dtype")
def change_dtype(session_id: str, payload: ChangeDtypeRequest):
    return get_cleaner(session_id).change_dtype(payload.column, payload.dtype)


@router.get("/{session_id}/log")
def get_audit_log(session_id: str):
    return {"log": get_cleaner(session_id).get_log()}


@router.get("/{session_id}/download")
def download_cleaned(session_id: str, format: str = Query("csv", regex="^(csv|excel)$")):
    cleaner = get_cleaner(session_id)
    df = cleaner.get_cleaned_dataframe()

    buffer = io.BytesIO()
    if format == "csv":
        df.to_csv(buffer, index=False)
        buffer.seek(0)
        return StreamingResponse(
            buffer,
            media_type="text/csv",
            headers={"Content-Disposition": 'attachment; filename="cleaned_data.csv"'}
        )
    else:
        df.to_excel(buffer, index=False)
        buffer.seek(0)
        return StreamingResponse(
            buffer,
            media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            headers={"Content-Disposition": 'attachment; filename="cleaned_data.xlsx"'}
        )