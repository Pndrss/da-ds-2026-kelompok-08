"""ETL Loader: Builds and Populates the Relational Data Warehouse (SQLite & PostgreSQL).

Transforms dataset_ekonomi_sumut_final.csv into Star Schema tables for OLAP.
Generates SQLite warehouse (warehouse.sqlite) and PostgreSQL setup scripts (postgres_init_all.sql).
"""
from pathlib import Path
import sqlite3
import subprocess
import pandas as pd


def build_warehouse():
    root_dir = Path(__file__).resolve().parent.parent
    schema_path = root_dir / "warehouse" / "schema.sql"
    db_path = root_dir / "warehouse" / "warehouse.sqlite"
    csv_path = root_dir / "data" / "processed" / "dataset_ekonomi_sumut_final.csv"

    if not csv_path.exists():
        csv_path = root_dir / "data" / "dataset_ekonomi_sumut_final.csv"

    print("=" * 60)
    print("DASI-DALIS DATA WAREHOUSE BUILDER (STAR SCHEMA)")
    print("=" * 60)
    print(f"Reading CSV dataset: {csv_path}")
    df = pd.read_csv(csv_path)

    # ---------------------------------------------------------
    # PART 1: SQLITE LOCAL WAREHOUSE
    # ---------------------------------------------------------
    if db_path.exists():
        db_path.unlink()  # Fresh build
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()

    print(f"Applying SQLite schema from: {schema_path}")
    with open(schema_path, "r", encoding="utf-8") as f:
        schema_sql = f.read()
    cursor.executescript(schema_sql)

    indikator_rows = [
        ("pertumbuhan", "Pertumbuhan Ekonomi", "%", "naik", "Pertumbuhan"),
        ("pdrb_adhk", "PDRB ADHK", "Miliar Rp", "naik", "Pertumbuhan"),
        ("pdrb_perkapita_adhk", "PDRB per Kapita ADHK", "Ribu Rp", "naik", "Pertumbuhan"),
        ("ipm_lf", "Indeks Pembangunan Manusia (IPM)", "Indeks", "naik", "Kesejahteraan"),
        ("kemiskinan", "Persentase Kemiskinan", "%", "turun", "Kesejahteraan"),
        ("tpt", "Tingkat Pengangguran Terbuka (TPT)", "%", "turun", "Ketenagakerjaan"),
        ("tpak", "Tingkat Partisipasi Angkatan Kerja (TPAK)", "%", "naik", "Ketenagakerjaan"),
    ]
    cursor.executemany(
        "INSERT INTO dim_indikator (kode_indikator, nama_indikator, satuan, arah_baik, kategori_pilar) VALUES (?, ?, ?, ?, ?)",
        indikator_rows
    )

    years = sorted(df["tahun"].unique())
    waktu_rows = []
    for y in years:
        y = int(y)
        if y <= 2019:
            fase = "Pra-Pandemi (2016-2019)"
        elif y == 2020:
            fase = "Kontraksi Pandemi COVID-19"
        elif y <= 2022:
            fase = "Pemulihan Awal Pascapandemi"
        elif y <= 2025:
            fase = "Ekspansi & Normalisasi"
        else:
            fase = "Proyeksi Masa Depan"
        waktu_rows.append((y, f"Tahun {y}", fase))
    cursor.executemany(
        "INSERT INTO dim_waktu (tahun, periode_label, fase_pemulihan) VALUES (?, ?, ?)",
        waktu_rows
    )

    wilayah_unique = df[["kode_wilayah", "nama_wilayah", "tingkat_wilayah"]].drop_duplicates().dropna(subset=["kode_wilayah"])
    wilayah_rows = []
    for _, row in wilayah_unique.iterrows():
        kode = int(row["kode_wilayah"])
        nama = row["nama_wilayah"]
        tingkat = row["tingkat_wilayah"] if pd.notna(row["tingkat_wilayah"]) else "Kabupaten/Kota"

        if kode in [1201, 1214, 1224, 1225, 1278]:
            zona = "Kepulauan Nias"
        elif kode in [1202, 1203, 1204, 1205, 1206, 1210, 1211, 1215, 1216, 1217, 1271, 1277]:
            zona = "Dataran Tinggi & Pantai Barat"
        else:
            zona = "Pantai Timur & Urban Metropolitan"

        wilayah_rows.append((kode, nama, tingkat, zona))

    cursor.executemany(
        "INSERT OR IGNORE INTO dim_wilayah (kode_wilayah, nama_wilayah, tingkat_wilayah, zona_wilayah) VALUES (?, ?, ?, ?)",
        wilayah_rows
    )

    fact_rows = []
    for _, row in df.iterrows():
        fact_rows.append((
            int(row["kode_wilayah"]),
            int(row["tahun"]),
            str(row["jenis_data"]) if pd.notna(row.get("jenis_data")) else "Aktual",
            float(row["pertumbuhan"]) if pd.notna(row.get("pertumbuhan")) else None,
            float(row["pdrb_adhk"]) if pd.notna(row.get("pdrb_adhk")) else None,
            float(row["pdrb_perkapita_adhk"]) if pd.notna(row.get("pdrb_perkapita_adhk")) else None,
            float(row["ipm_lf"]) if pd.notna(row.get("ipm_lf")) else None,
            float(row["kemiskinan"]) if pd.notna(row.get("kemiskinan")) else None,
            float(row["tpt"]) if pd.notna(row.get("tpt")) else None,
            float(row["tpak"]) if pd.notna(row.get("tpak")) else None,
            str(row["arah_pertumbuhan"]) if pd.notna(row.get("arah_pertumbuhan")) else None,
        ))

    cursor.executemany("""
        INSERT INTO fact_ekonomi_wilayah (
            kode_wilayah, tahun, jenis_data, pertumbuhan, pdrb_adhk,
            pdrb_perkapita_adhk, ipm_lf, kemiskinan, tpt, tpak, arah_pertumbuhan
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, fact_rows)

    conn.commit()
    conn.close()
    print(f"[OK] SQLite warehouse successfully built at: {db_path}")

    # ---------------------------------------------------------
    # PART 2: GENERATE POSTGRESQL ARTIFACTS
    # ---------------------------------------------------------
    gen_script = root_dir / "warehouse" / "generate_postgres_seed.js"
    if gen_script.exists():
        subprocess.run(["node", str(gen_script)], check=True)
        print("[OK] PostgreSQL initialization scripts synchronized (postgres_init_all.sql).")


if __name__ == "__main__":
    build_warehouse()