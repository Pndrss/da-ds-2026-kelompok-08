"""FastAPI Router for Ekonomi Endpoints matching frontend expectations."""
from typing import Optional
from fastapi import APIRouter, HTTPException, Query, Request

router = APIRouter(prefix="/ekonomi", tags=["Ekonomi"])


def get_service(request: Request):
    """Retrieve shared EkonomiService instance from app state."""
    service = getattr(request.app.state, "ekonomi_service", None)
    if not service:
        raise HTTPException(status_code=500, detail="EkonomiService is not initialized")
    return service


@router.get("/wilayah")
def get_wilayah(request: Request):
    """Daftar seluruh wilayah Kabupaten/Kota dan Provinsi."""
    return get_service(request).get_wilayah_list()


@router.get("/wilayah/{kode_wilayah}")
def get_wilayah_detail(kode_wilayah: int, request: Request):
    """Profil ekonomi lengkap 2016-2026 & 17 sektor lapangan usaha untuk 1 kabupaten/kota."""
    res = get_service(request).get_wilayah_detail(kode_wilayah)
    if "error" in res:
        raise HTTPException(status_code=404, detail=res["error"])
    return res


@router.get("/overview")
def get_overview(request: Request):
    """Ringkasan indikator makroekonomi untuk dashboard utama."""
    return get_service(request).get_overview()


@router.get("/tren")
def get_tren(
    request: Request,
    kode_wilayah: Optional[int] = Query(None, description="Kode wilayah"),
    indikator: str = Query("pertumbuhan", description="Indikator ekonomi")
):
    """Tren indikator pertumbuhan dari tahun ke tahun."""
    return get_service(request).get_tren(kode_wilayah, indikator)


@router.get("/prediksi")
def get_prediksi(request: Request):
    """Data proyeksi pertumbuhan ekonomi 2026."""
    return get_service(request).get_prediksi()


@router.get("/klasifikasi")
def get_klasifikasi(request: Request):
    """Klasifikasi status indikator: Tumbuh, Stagnan, atau Berisiko Melambat."""
    return get_service(request).get_klasifikasi()


@router.get("/faktor")
def get_faktor(request: Request):
    """Analisis korelasi dan faktor pengaruh terhadap pertumbuhan ekonomi."""
    return get_service(request).get_faktor_analisis()


@router.get("/perbandingan")
def get_perbandingan(
    request: Request,
    tahun: Optional[int] = Query(None, description="Tahun perbandingan"),
    wilayah: Optional[str] = Query(None, description="Daftar kode wilayah dipisah koma")
):
    """Perbandingan kondisi antar Kabupaten/Kota dan benchmark Provinsi."""
    kode_list = None
    if wilayah:
        try:
            kode_list = [int(w.strip()) for w in wilayah.split(",") if w.strip()]
        except ValueError:
            raise HTTPException(status_code=400, detail="Format kode wilayah tidak valid")
    return get_service(request).get_perbandingan(kode_list, tahun)


@router.get("/prioritas")
def get_prioritas(request: Request):
    """Identifikasi sektor prioritas pengembangan per wilayah."""
    return get_service(request).get_prioritas()