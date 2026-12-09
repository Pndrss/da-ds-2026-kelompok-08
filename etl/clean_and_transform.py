"""Data Cleaning & Panel Reconstruction Pipeline.

Implements the exact logic and methodology from `notebooks/03_ipynb_cleaning_and_EDA.ipynb`.
Transforms raw `data_bps_sumut.csv` into the verified single dataset `dataset_ekonomi_sumut_final.csv` (198 rows).
"""
import sys
from pathlib import Path
import pandas as pd
import numpy as np


def klasifikasi(row):
    ind = row['indikator']
    k = str(row['kategori']).lower()
    sumber = str(row['sumber']).lower()
    if ind == 'PDRB ADHK':
        if k == 'total' or k in ['produk domestik regional bruto', 'produk domestik bruto/produk domestik regional bruto'] or k.startswith('produk domestik bruto/produk domestik regional bruto atas dasar harga konstan'):
            return 'pdrb_adhk'
    elif ind == 'Pertumbuhan ekonomi':
        if k == 'total' or k in ['produk domestik regional bruto', 'produk domestik bruto/produk domestik regional bruto'] or k.startswith('laju pertumbuhan produk domestik bruto/produk domestik regional bruto atas dasar harga konstan'):
            return 'pertumbuhan_bps'
    elif ind == 'PDRB per kapita':
        if ('harga konstan' in sumber or k == 'produk domestik regional bruto per kapita hk') and 'harga berlaku' not in sumber:
            return 'pdrb_perkapita_adhk'
    elif ind == 'Indeks Pembangunan Manusia':
        if 'lf sp2020' in k or 'long form' in sumber:
            return 'ipm_lf'
    elif ind == 'Persentase penduduk miskin':
        if k == 'total' or 'persentase penduduk miskin' in k:
            return 'kemiskinan'
    elif ind == 'Tingkat Partisipasi Angkatan Kerja (TPAK)':
        if k == 'total' or 'tingkat partisipasi angkatan kerja' in k:
            return 'tpak'
    elif ind == 'Tingkat Pengangguran Terbuka (TPT)':
        if k == 'total' or ('tingkat pengangguran terbuka' in k and ('agustus' in k or 'tpt)' in k)):
            return 'tpt'
    return None


def prediksi_naive(histori):
    histori = histori.dropna()
    return float(histori.iloc[-1]) if len(histori) else np.nan


def prediksi_ma3(histori):
    histori = histori.dropna()
    return float(histori.tail(3).mean()) if len(histori) else np.nan


def run_pipeline(input_csv: Path, output_csv: Path):
    print("=" * 60)
    print("DASI-DALIS: DATA CLEANING & RECONSTRUCTION PIPELINE")
    print(f"Reading raw file : {input_csv}")
    print("=" * 60)

    raw = pd.read_csv(input_csv, encoding='utf-8-sig')
    df = raw.copy()

    kolom_teks = ['nama_wilayah', 'indikator', 'periode', 'satuan', 'kategori', 'sumber', 'metode']
    for kolom in kolom_teks:
        df[kolom] = df[kolom].fillna('').astype(str).str.strip()

    df['nilai'] = pd.to_numeric(df['nilai'], errors='coerce')
    df['tahun'] = pd.to_numeric(df['tahun'], errors='coerce').astype('Int64')
    df['kode_wilayah'] = pd.to_numeric(df['kode_wilayah'], errors='coerce').astype('Int64')
    df = df.drop_duplicates().dropna(subset=['kode_wilayah', 'tahun', 'nilai'])
    df = df[df['tahun'].between(2021, 2025)].copy()

    # Klasifikasi indikator
    df['variabel'] = df.apply(klasifikasi, axis=1)
    terpilih = df.dropna(subset=['variabel']).copy()

    # Prioritas sumber
    key = ['kode_wilayah', 'tahun', 'variabel']
    terpilih['prioritas'] = 2
    terpilih.loc[terpilih['metode'].str.contains('WebAPI dinamis', case=False, na=False), 'prioritas'] = 1
    terpilih.loc[(terpilih['variabel'] == 'ipm_lf') & terpilih['metode'].str.contains('Publikasi BPS', case=False, na=False), 'prioritas'] = 0

    terpilih = terpilih.sort_values(key + ['prioritas', 'tanggal_akses', 'id_sumber'], kind='mergesort')
    unik = terpilih.drop_duplicates(key, keep='first').copy()

    # Pivot wide
    wide = unik.pivot(index=['kode_wilayah', 'nama_wilayah', 'tahun'], columns='variabel', values='nilai').reset_index()
    wide.columns.name = None
    wide['tingkat_wilayah'] = np.where(wide['kode_wilayah'] == 1200, 'Provinsi', 'Kabupaten/Kota')

    # Pertumbuhan hitung cross-check
    wide = wide.sort_values(['kode_wilayah', 'tahun']).reset_index(drop=True)
    wide['pertumbuhan_hitung'] = wide.groupby('kode_wilayah')['pdrb_adhk'].pct_change(fill_method=None) * 100
    wide['selisih_pertumbuhan'] = wide['pertumbuhan_bps'] - wide['pertumbuhan_hitung']
    wide['pertumbuhan'] = wide['pertumbuhan_bps'].fillna(wide['pertumbuhan_hitung'])

    # Filter 33 Kabupaten/Kota
    kab = wide[wide['kode_wilayah'] != 1200].copy()
    kab = kab.sort_values(['kode_wilayah', 'tahun']).copy()
    kab['pertumbuhan_sebelumnya'] = kab.groupby('kode_wilayah')['pertumbuhan'].shift(1)
    kab['perubahan_pp'] = kab['pertumbuhan'] - kab['pertumbuhan_sebelumnya']
    kab['arah_pertumbuhan'] = np.select([kab['perubahan_pp'] < -0.01, kab['perubahan_pp'] > 0.01], ['Melambat', 'Meningkat'], default='Relatif stabil')

    # Backtest 2025: Naive vs MA3
    baris_uji = []
    for kode, grup in kab.groupby('kode_wilayah'):
        train = grup[grup['tahun'] <= 2024].sort_values('tahun')['pertumbuhan']
        aktual = grup.loc[grup['tahun'] == 2025, 'pertumbuhan']
        if len(aktual) and pd.notna(aktual.iloc[0]):
            baris_uji.append({
                'kode_wilayah': kode,
                'nama_wilayah': grup['nama_wilayah'].iloc[0],
                'aktual_2025': aktual.iloc[0],
                'naive': prediksi_naive(train),
                'rata_rata_3': prediksi_ma3(train)
            })
    uji = pd.DataFrame(baris_uji)
    mae_naive = (uji['aktual_2025'] - uji['naive']).abs().mean()
    mae_ma3 = (uji['aktual_2025'] - uji['rata_rata_3']).abs().mean()
    model_terpilih = 'naive' if mae_naive <= mae_ma3 else 'rata_rata_3'
    print(f"Backtest 2025 MAE -> Naive: {mae_naive:.3f} pp | MA3: {mae_ma3:.3f} pp. Model terpilih: {model_terpilih}")

    # Prediksi 2026
    proyeksi = []
    for kode, grup in kab.groupby('kode_wilayah'):
        seri = grup.sort_values('tahun')['pertumbuhan']
        nilai_pred = prediksi_naive(seri) if model_terpilih == 'naive' else prediksi_ma3(seri)
        proyeksi.append({
            'kode_wilayah': kode,
            'nama_wilayah': grup['nama_wilayah'].iloc[0],
            'tahun': 2026,
            'prediksi_pertumbuhan': nilai_pred
        })
    forecast = pd.DataFrame(proyeksi)

    # Heuristic Risk Scoring (0-3)
    aktual_2025 = kab[kab['tahun'] == 2025][['kode_wilayah', 'pertumbuhan', 'perubahan_pp', 'pdrb_adhk', 'ipm_lf', 'kemiskinan', 'tpt', 'tpak', 'pdrb_perkapita_adhk']].copy()
    aktual_2025 = aktual_2025.rename(columns={'pertumbuhan': 'pertumbuhan_2025'})
    risiko = forecast.merge(aktual_2025, on='kode_wilayah', how='left')
    rata_2025 = kab.loc[kab['tahun'] == 2025, 'pertumbuhan'].mean()

    risiko['sinyal_melambat_2025'] = (risiko['perubahan_pp'] < -0.01).astype(int)
    risiko['sinyal_prediksi_turun'] = (risiko['prediksi_pertumbuhan'] < risiko['pertumbuhan_2025'] - 0.01).astype(int)
    risiko['sinyal_di_bawah_rata_rata'] = (risiko['prediksi_pertumbuhan'] < rata_2025).astype(int)
    risiko['skor_risiko'] = risiko[['sinyal_melambat_2025', 'sinyal_prediksi_turun', 'sinyal_di_bawah_rata_rata']].sum(axis=1)
    risiko['kategori_risiko'] = risiko['skor_risiko'].map({0: 'Rendah', 1: 'Sedang', 2: 'Tinggi', 3: 'Tinggi'})
    risiko['jenis_data'] = 'Proyeksi sederhana, bukan BPS resmi'
    risiko['model_prediksi'] = model_terpilih

    # Concat Final Panel
    historis = kab.copy()
    historis['jenis_data'] = 'Aktual'
    historis['prediksi_pertumbuhan'] = np.nan
    historis['skor_risiko'] = np.nan
    historis['kategori_risiko'] = pd.NA
    historis['model_prediksi'] = pd.NA
    historis['pertumbuhan_acuan_2025'] = np.nan

    prediksi_df = risiko[['kode_wilayah', 'nama_wilayah', 'tahun', 'prediksi_pertumbuhan', 'skor_risiko', 'kategori_risiko', 'model_prediksi', 'pertumbuhan_2025']].copy()
    prediksi_df = prediksi_df.rename(columns={'pertumbuhan_2025': 'pertumbuhan_acuan_2025'})
    prediksi_df['jenis_data'] = 'Prediksi'

    dataset_final = pd.concat([historis, prediksi_df], ignore_index=True, sort=False)
    kolom_utama = [
        'kode_wilayah', 'nama_wilayah', 'tahun', 'jenis_data',
        'pertumbuhan', 'prediksi_pertumbuhan', 'pertumbuhan_acuan_2025',
        'skor_risiko', 'kategori_risiko', 'model_prediksi',
        'pdrb_adhk', 'pdrb_perkapita_adhk', 'ipm_lf', 'kemiskinan', 'tpt', 'tpak',
        'perubahan_pp', 'arah_pertumbuhan'
    ]
    kolom_lain = [k for k in dataset_final.columns if k not in kolom_utama]
    dataset_final = dataset_final[[k for k in kolom_utama if k in dataset_final.columns] + kolom_lain]
    dataset_final = dataset_final.sort_values(['kode_wilayah', 'tahun']).reset_index(drop=True)

    # Validasi Ketat Sesuai Notebook 03
    assert len(dataset_final) == 33 * 6, f"Expected 198 rows, got {len(dataset_final)}"
    assert not dataset_final.duplicated(['kode_wilayah', 'tahun']).any(), "Duplikasi wilayah dan tahun."
    assert (dataset_final['jenis_data'].value_counts().to_dict() == {'Aktual': 165, 'Prediksi': 33})
    assert dataset_final.query("jenis_data == 'Aktual'")['prediksi_pertumbuhan'].isna().all()
    assert dataset_final.query("jenis_data == 'Prediksi'")['pertumbuhan'].isna().all()
    assert dataset_final.query("jenis_data == 'Prediksi'")['pdrb_adhk'].isna().all()
    assert dataset_final.query("jenis_data == 'Prediksi'")['prediksi_pertumbuhan'].notna().all()

    # Simpan output
    output_csv.parent.mkdir(parents=True, exist_ok=True)
    dataset_final.to_csv(output_csv, index=False, encoding='utf-8-sig')
    print(f"[OK] Berhasil menyimpan dataset final: {output_csv} ({len(dataset_final)} baris)")
    return dataset_final


if __name__ == '__main__':
    root = Path(__file__).resolve().parent.parent
    in_file = root / 'data' / 'raw' / 'data_bps_sumut.csv'
    out_file = root / 'data' / 'processed' / 'dataset_ekonomi_sumut_final.csv'
    if not in_file.exists():
        in_file = Path('data_bps_sumut.csv')
    run_pipeline(in_file, out_file)
