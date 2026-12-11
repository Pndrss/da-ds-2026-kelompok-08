# BPS Sumut Scraper

Pipeline Python untuk mengambil data pembangunan **33 kabupaten/kota di Sumatera Utara**, beserta agregat provinsi, dari sumber BPS. Cakupan tetap **2021-2026** dan **7 indikator**. Tidak ada interpolasi, prediksi, atau pengisian data kosong dengan nol.

## Indikator

| Indikator | Kegunaan |
| --- | --- |
| PDRB ADHK | Besarnya ekonomi pada harga konstan; bandingkan seri dengan tahun dasar yang sama. |
| Pertumbuhan ekonomi | Laju perubahan ekonomi dari waktu ke waktu. |
| PDRB per kapita | Ukuran ekonomi per penduduk untuk membandingkan wilayah; bukan pendapatan rumah tangga. |
| Indeks Pembangunan Manusia (IPM) | Ringkasan dimensi kesehatan, pendidikan, dan standar hidup. |
| Persentase penduduk miskin | Proporsi kemiskinan untuk membandingkan wilayah berbeda ukuran penduduk. |
| Tingkat Pengangguran Terbuka (TPT) | Proporsi angkatan kerja yang menganggur. |
| Tingkat Partisipasi Angkatan Kerja (TPAK) | Partisipasi penduduk usia kerja dalam angkatan kerja. |

Komponen IPM terpisah, jumlah pengangguran/angkatan kerja, PDRB ADHB agregat, P1/P2, dan indikator tambahan lainnya tidak masuk hasil. Aturan untuk mengenali indikator yang dikecualikan tetap diperlukan agar kolom dalam tabel gabungan tidak keliru dianggap sebagai indikator terpilih.

## Persiapan

Gunakan Python **3.10 atau lebih baru**. Jalankan perintah dari folder proyek.

Windows PowerShell, tanpa perlu mengaktifkan virtual environment:

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
# Hanya jika .env belum ada:
Copy-Item .env.example .env
```

Linux/macOS:

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
# Hanya jika .env belum ada:
cp .env.example .env
```

Isi `BPS_API_KEY` di `.env` dengan kunci Anda. Variabel lingkungan `BPS_API_KEY` juga didukung dan memiliki prioritas. Dapatkan akses melalui [WebAPI BPS](https://webapi.bps.go.id/); jangan memasukkan kunci ke kode atau Git.

## Menjalankan

Di PowerShell, gunakan `.\.venv\Scripts\python.exe` sebagai pengganti `python` pada perintah berikut jika environment belum diaktifkan.

```bash
# Persiapan pertama: unduh dua publikasi IPM yang didukung parser
python fetch_publication.py

# Ambil data, gunakan cache yang tersedia, dan ekspor CSV/JSON/Excel
python pipeline.py

# Periksa hasil sekaligus angka pada sumber asli
python validate_dataset.py --raw
```

Publikasi IPM edisi 2024 dan 2025 menjadi sumber tambahan lampiran historis. Tahun observasi dibaca dari judul lampiran, bukan tahun terbit. PDF dan metadata disimpan di `data/publications/`; hanya IPM pada 2021-2026 yang diekstrak. Tidak perlu lagi membuat `pdf_rows.json`.

```bash
# Ambil ulang respons API terbaru; PDF diperbarui melalui perintah terpisah
python fetch_publication.py --refresh
python pipeline.py --refresh

# Bangun ulang tanpa jaringan dari cache dan PDF lokal
python pipeline.py --offline --no-xlsx

# Subset tahun di dalam batas tetap 2021-2026
python pipeline.py --start-year 2021 --end-year 2025

# Jalankan tanpa sumber PDF
python pipeline.py --sources dynamic,simdasi,static

# Matikan penelusuran tambahan domain kabupaten/kota;
# tabel provinsi tetap dapat memuat baris kabupaten/kota
python pipeline.py --districts off

# Validasi struktur dan kesesuaian CSV/JSON tanpa cache/PDF
python validate_dataset.py

# Buat Excel dari hasil lokal yang sudah ada
python export_excel.py
```

`Scrapping.py` tetap tersedia sebagai alias `pipeline.py`. Gunakan `--help` untuk opsi lengkap, termasuk `--output`, `--publication-dir`, dan `--detailed`. Opsi `--detailed` menambah rincian untuk tujuh indikator yang sama; tidak memperluas tahun atau indikator.

`--offline` memerlukan cache lokal dan tidak memeriksa pembaruan BPS. Pada salinan baru dari GitHub, jalankan pengambilan daring terlebih dahulu. `--offline` dan `--refresh` tidak dapat dipakai bersamaan. Jangan menjalankan dua proses penulis pada folder output yang sama.

## Struktur proyek

```text
bps_client.py            Akses API, cache, jeda, retry, dan log tanpa API key
bps_transform.py         Cakupan, klasifikasi, normalisasi, parser data dinamis
bps_fallback.py          Adapter SIMDASI dan tabel statis dari WebAPI
bps_publication.py       Parser lampiran IPM dari PDF lokal
fetch_publication.py     Pengunduhan publikasi IPM yang didukung
pipeline.py              Orkestrasi pengambilan dan ekspor
Scrapping.py             Alias entrypoint lama
export_excel.py          Ekspor Excel melalui Python
validate_dataset.py      Validasi hasil dan pencocokan angka sumber
requirements.txt         Dependensi runtime, termasuk dukungan PDF AES
requirements-dev.txt     Dependensi pengembangan dan Ruff
pyproject.toml           Aturan lint dan format
.env.example             Contoh konfigurasi tanpa kunci asli
tests/                   Pengujian sintetis tanpa jaringan atau API key
.github/workflows/ci.yml Pemeriksaan otomatis Windows dan Linux
```

## Hasil

Folder lokal `outputs/sumut/` berisi:

| Berkas | Isi |
| --- | --- |
| `data_bps_sumut.csv`, `.json`, `.xlsx` | Observasi sumber dalam format long; Excel dibuat kecuali memakai `--no-xlsx`. |
| `cakupan.csv`, `cakupan.json` | Cakupan wilayah x indikator x tahun, termasuk sel yang belum ditemukan. |
| `wilayah.csv`, `regions.json` | Daftar wilayah dari master resmi BPS. |
| `run_summary.json` | Rentang, indikator, jumlah observasi, mode offline, dan status cakupan. |
| `sources.json`, `issues.json` | Sumber yang diproses dan kegagalan atau struktur yang belum didukung. |
| `cache/`, `cache_manifest.json` | Respons mentah dan daftar cache yang dipakai pada pengambilan terakhir. |
| `requests.jsonl` | Log permintaan jaringan, apabila ada permintaan baru. |
| `validation.json` | Hasil validasi terakhir; `source_validation` membedakan audit sumber dari pemeriksaan struktur saja. |

CSV menggunakan UTF-8 BOM. `kode_wilayah` adalah teks; `tahun` dan `nilai` adalah angka. Persentase disimpan dalam satuan persen: 7,5% menjadi `7.5`, bukan `0.075`.

Dataset memiliki 17 kolom: `kode_wilayah`, `nama_wilayah`, `indikator`, `tahun`, `periode`, `nilai`, `satuan`, `kategori`, `tahun_dasar`, `sumber`, `url_sumber`, `tanggal_akses`, `id_sumber`, `kunci_data`, `nilai_asli`, `catatan`, dan `metode`. Identitas sel, nilai mentah, dan sumber dipertahankan untuk audit.

## Metode dan batas penggunaan

- Wilayah berasal dari master domain BPS, bukan hasil menebak rentang kode.
- Katalog diseleksi berdasarkan indikator; ID tahun memakai respons BPS. Data dinamis diminta maksimal dua tahun per batch, dengan percobaan satu tahun bila batch gagal.
- Tahun dan indikator diperiksa pada hasil setiap adapter dan kembali saat ekspor. Respons mentah dapat memuat metadata atau kolom tambahan karena format tabel gabungan BPS; isinya dipertahankan untuk audit.
- Sel sumber yang sama dideduplikasi. Seri berbeda tetap dipisahkan, termasuk IPM SP2010/LF SP2020, PDRB per kapita ADHB/ADHK, rincian sektor, dan periode survei.
- Nilai kosong, `...`, dan `-` tidak dijadikan nol. Nol eksplisit tetap nol. Satuan tidak dikonversi skalanya; metadata yang tidak diketahui tetap kosong.
- Jeda permintaan minimal satu detik, timeout, dan retry terbatas diterapkan. Status parsial dan masalah sumber dicatat. Exit code `0` berarti ada hasil, bukan jaminan semua sel lengkap; exit code `2` berarti tidak ada observasi.

Hasil **bukan panel bersih dengan satu baris per kabupaten/tahun**. Sebelum analisis, pilih seri, kategori, satuan, dan periode yang konsisten; pisahkan agregat provinsi dan jangan menjumlahkan observasi lintas sumber. Laporan cakupan hanya menunjukkan ada observasi, bukan kesetaraan metode antarseri.

Snapshot lokal yang diverifikasi saat perapian 2 November 2026 memiliki 2.057 observasi dan angka yang sama dengan snapshot sebelumnya (akses sumber 22 dan 29 Oktober 2026). Seluruh 33 kabupaten/kota memiliki observasi tujuh indikator pada 2021-2025. Data 2026 hanya ditemukan untuk TPT provinsi; PDRB per kapita provinsi 2025 belum ditemukan. Ada 68 baris dengan satuan kosong. Ini menjelaskan snapshot tersebut, bukan jaminan hasil berikutnya atau pemeriksaan rilis terbaru.

Dokumentasi layanan: [WebAPI BPS](https://webapi.bps.go.id/documentation/). Sumber per observasi tersedia di `url_sumber`. Proyek ini bukan produk resmi BPS.

## Pengujian dan GitHub

```bash
python -m pip install -r requirements-dev.txt
python -m ruff check .
python -m ruff format --check .
python -m unittest discover -s tests -v
```

Pengujian menggunakan data sintetis dan mock; tidak membutuhkan `.env`, cache, atau PDF lokal. Workflow GitHub Actions menjalankan format, lint, dan pengujian pada Windows/Linux dengan Python 3.10 dan 3.12. Audit data nyata dilakukan terpisah menggunakan `python validate_dataset.py --raw` setelah pengambilan data.

`.gitignore` mengecualikan `.env`, virtual environment, `outputs/`, `data/`, cache, log, dan `.tmp/`. Kode, tes, konfigurasi, dan dokumentasi yang masuk Git. Dataset dan publikasi tidak dibundel dalam repositori; pengguna lain membangunnya memakai API key sendiri. Arsip eksplorasi lama hanya disimpan lokal di `.tmp/legacy_cleanup/` dan tidak dibutuhkan pipeline.

Untuk mengunggah ke repositori GitHub kosong milik Anda:

```bash
git init -b main
git add .
git diff --cached --stat
git commit -m "Prepare BPS Sumut scraper for 2021-2026"
git remote add origin https://github.com/USERNAME/REPOSITORY.git
git push -u origin main
```

Ganti `USERNAME/REPOSITORY` dengan tujuan Anda. Unggah melalui Git agar `.gitignore` diterapkan; jangan mengunggah seluruh folder kerja secara manual.