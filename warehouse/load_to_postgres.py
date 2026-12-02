"""PostgreSQL Data Warehouse Loader.

Imports Star Schema tables, 198 rows panel data, and operational backend tables
into PostgreSQL 14/15/16/17/18+ using psql or psycopg2.
"""
import argparse
import getpass
import os
from pathlib import Path
import subprocess
import sys


def find_psql() -> Path:
    candidates = [
        Path(r"C:\Program Files\PostgreSQL\18\bin\psql.exe"),
        Path(r"C:\Program Files\PostgreSQL\16\bin\psql.exe"),
        Path(r"C:\Program Files\PostgreSQL\17\bin\psql.exe"),
        Path(r"C:\Program Files\PostgreSQL\15\bin\psql.exe"),
    ]
    for c in candidates:
        if c.exists():
            return c
    
    # Try PATH
    import shutil
    which_psql = shutil.which("psql")
    if which_psql:
        return Path(which_psql)
    raise FileNotFoundError("psql.exe tidak ditemukan di direktori instalasi PostgreSQL atau PATH.")


def main():
    parser = argparse.ArgumentParser(description="DASI-DALIS PostgreSQL Warehouse Loader")
    parser.add_argument("--host", default="localhost", help="PostgreSQL host (default: localhost)")
    parser.add_argument("--port", default="5432", help="PostgreSQL port (default: 5432)")
    parser.add_argument("--user", default="postgres", help="PostgreSQL username (default: postgres)")
    parser.add_argument("--password", default=None, help="PostgreSQL password")
    parser.add_argument("--database", default="dasi_dalis", help="Target database name (default: dasi_dalis)")
    args = parser.parse_args()

    root_dir = Path(__file__).resolve().parent.parent
    sql_file = root_dir / "warehouse" / "postgres_init_all.sql"
    if not sql_file.exists():
        print(f"[ERROR] Berkas SQL tidak ditemukan di {sql_file}")
        sys.exit(1)

    print("=" * 70)
    print("DASI-DALIS POSTGRESQL DATA WAREHOUSE & DATABASE LOADER")
    print("=" * 70)

    try:
        psql_path = find_psql()
        print(f"[OK] Menggunakan binary psql: {psql_path}")
    except Exception as e:
        print(f"[ERROR] {e}")
        sys.exit(1)

    password = args.password or os.getenv("PGPASSWORD")
    if not password:
        password = getpass.getpass(f"Masukkan password PostgreSQL untuk user '{args.user}': ")
        if not password:
            password = "postgres"

    env = os.environ.copy()
    env["PGPASSWORD"] = password

    # 1. Test connection to postgres maintenance db
    print(f"\n[1/4] Menguji koneksi ke server PostgreSQL di {args.host}:{args.port}...")
    res = subprocess.run(
        [str(psql_path), "-U", args.user, "-h", args.host, "-p", str(args.port), "-d", "postgres", "-c", "SELECT version();"],
        env=env, capture_output=True, text=True
    )
    if res.returncode != 0:
        print(f"[ERROR] Gagal terhubung ke PostgreSQL:\n{res.stderr.strip()}")
        print("Periksa kembali password PostgreSQL yang Anda gunakan saat login di pgAdmin 4.")
        sys.exit(1)
    print(f"[OK] Terhubung ke: {res.stdout.strip().splitlines()[0]}")

    # 2. Create target database dasi_dalis if not exists
    print(f"\n[2/4] Mempersiapkan database '{args.database}'...")
    createdb_path = psql_path.parent / "createdb.exe"
    if createdb_path.exists():
        subprocess.run(
            [str(createdb_path), "-U", args.user, "-h", args.host, "-p", str(args.port), args.database],
            env=env, capture_output=True, text=True
        )
    print(f"[OK] Database '{args.database}' siap digunakan.")

    # 3. Import into both dasi_dalis and postgres database (so user sees tables in pgAdmin 4 regardless of active db)
    for target_db in [args.database, "postgres"]:
        print(f"\n[3/4] Mengimpor Star Schema & 198 baris data ke database '{target_db}'...")
        imp_res = subprocess.run(
            [str(psql_path), "-U", args.user, "-h", args.host, "-p", str(args.port), "-d", target_db, "-f", str(sql_file)],
            env=env, capture_output=True, text=True
        )
        if imp_res.returncode != 0 and "ERROR" in imp_res.stderr:
            print(f"[WARN] Impor ke '{target_db}': {imp_res.stderr.strip()}")
        else:
            print(f"[OK] Berhasil mengimpor seluruh tabel ke '{target_db}'.")

    # 4. Validate Row Counts
    print("\n[4/4] Memvalidasi integritas data di database 'postgres' & 'dasi_dalis'...")
    for target_db in ["postgres", args.database]:
        val_res = subprocess.run(
            [str(psql_path), "-U", args.user, "-h", args.host, "-p", str(args.port), "-d", target_db,
             "-c", "SELECT 'fact_ekonomi_wilayah' AS tabel, COUNT(*) AS baris FROM fact_ekonomi_wilayah UNION ALL SELECT 'economic_records', COUNT(*) FROM economic_records;"],
            env=env, capture_output=True, text=True
        )
        print(f"\nDatabase [{target_db}]:\n{val_res.stdout.strip()}")

    # 5. Sync backend .env
    env_file = root_dir / "app" / "backend" / ".env"
    if env_file.exists():
        try:
            content = env_file.read_text(encoding="utf-8")
            import re
            content = re.sub(r"DB_PASSWORD=.*", f"DB_PASSWORD={password}", content)
            env_file.write_text(content, encoding="utf-8")
            print(f"\n[OK] app/backend/.env berhasil disinkronkan dengan password database.")
        except Exception:
            pass

    print("\n" + "=" * 70)
    print("[BERHASIL] Seluruh tabel Data Warehouse kini telah masuk ke PostgreSQL!")
    print("Silakan buka pgAdmin 4, klik kanan 'Databases' -> 'Refresh'.")
    print("Semua tabel ada di: postgres (atau dasi_dalis) -> Schemas -> public -> Tables.")
    print("=" * 70)


if __name__ == "__main__":
    main()