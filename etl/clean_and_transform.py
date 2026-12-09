"""Entry point pipeline cleaning data BPS Sumut (2016-2025).

Menggantikan pipeline lama: langsung memproses data mentah long format
(`data/raw/data_bps_sumut_2016_2025_long.csv`) melalui tahap Data Cleaning
sesuai materi (W4S01 & W5S01) menjadi 3 file CSV wide terpisah di `data/cleaned/`:
  1. provinsi_sumut.csv
  2. kabupaten_kota.csv
  3. sektor_lapangan_usaha.csv
"""

from __future__ import annotations

import argparse
from pathlib import Path

from clean_dataset import (
    DEFAULT_OUT_DIR,
    DEFAULT_RAW_PATH,
    print_report,
    run_cleaning,
)


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Jalankan Data Cleaning BPS Sumut menjadi 3 CSV wide terpisah."
    )
    parser.add_argument("--raw", type=Path, default=DEFAULT_RAW_PATH, help="Path file CSV mentah")
    parser.add_argument(
        "--out-dir", type=Path, default=DEFAULT_OUT_DIR, help="Folder output hasil cleaning"
    )
    args = parser.parse_args()

    _, _, _, report = run_cleaning(args.raw, args.out_dir)
    print_report(report, args.out_dir)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())