"""Portable Python XLSX export for repeat runs; source strings never become formulas."""

import csv
import json
from pathlib import Path


def export_excel(root):
    from openpyxl import Workbook, load_workbook
    from openpyxl.styles import Alignment, Font, PatternFill

    root = Path(root)
    wb = Workbook()
    wb.remove(wb.active)
    for name, filename in [
        ("Data", "data_bps_sumut.csv"),
        ("Cakupan", "cakupan.csv"),
        ("Wilayah", "wilayah.csv"),
    ]:
        ws = wb.create_sheet(name)
        with (root / filename).open(encoding="utf-8-sig", newline="") as f:
            reader = csv.DictReader(f)
            columns = reader.fieldnames
            ws.append(columns)
            for row in reader:
                values = []
                for c in columns:
                    value = row[c]
                    if c in ("tahun", "tahun_dasar", "observasi") and value:
                        value = int(value)
                    if c == "nilai" and value:
                        value = float(value)
                    values.append(value)
                ws.append(values)
                for cell, value in zip(ws[ws.max_row], values):
                    if isinstance(value, str):
                        cell.data_type = "s"
        ws.freeze_panes = "D2" if name == "Data" else "C2"
        ws.sheet_view.showGridLines = False
        ws.auto_filter.ref = ws.dimensions
        for cell in ws[1]:
            cell.font = Font(name="Arial", bold=True, color="FFFFFF")
            cell.fill = PatternFill("solid", fgColor="24435C")
            cell.alignment = Alignment(wrap_text=True, vertical="center")
        ws.row_dimensions[1].height = 30
        widths = {
            "kode_wilayah": 16,
            "nama_wilayah": 24,
            "indikator": 48,
            "tahun": 10,
            "periode": 20,
            "nilai": 18,
            "satuan": 20,
            "kategori": 50,
            "tahun_dasar": 14,
            "sumber": 70,
            "url_sumber": 65,
            "tanggal_akses": 28,
            "id_sumber": 34,
            "kunci_data": 22,
            "nilai_asli": 18,
            "catatan": 65,
            "metode": 22,
            "status": 48,
        }
        for i, c in enumerate(columns, 1):
            ws.column_dimensions[ws.cell(1, i).column_letter].width = widths.get(c, 30)
        if "nilai" in columns:
            for cells in ws.iter_rows(
                min_row=2, min_col=columns.index("nilai") + 1, max_col=columns.index("nilai") + 1
            ):
                cells[0].number_format = "#,##0.########"
    target = root / "data_bps_sumut.xlsx"
    temporary = root / "data_bps_sumut.tmp.xlsx"
    wb.save(temporary)
    check = load_workbook(temporary, read_only=True, data_only=False)
    expected = len(json.loads((root / "data_bps_sumut.json").read_text(encoding="utf-8")))
    assert check["Data"].max_row == expected + 1
    assert all(cell.data_type != "f" for row in check["Data"] for cell in row)
    check.close()
    temporary.replace(target)
    return target


if __name__ == "__main__":
    import sys

    print(export_excel(sys.argv[1] if len(sys.argv) > 1 else "outputs/sumut"))
