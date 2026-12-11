#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Build all NeoMaths fiche PDFs from tools/content/sheets.json."""
import json, os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

import fonts as nm_fonts
import pdfkit as K
from doc import Fiche

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
CONTENT = os.path.join(ROOT, "tools", "content")
OUT = os.path.join(ROOT, "assets", "files")


def register():
    paths = nm_fonts.build_all()
    for name, path in paths.items():
        pdfmetrics.registerFont(TTFont(name, path))


def main():
    register()
    cur = json.load(open(os.path.join(CONTENT, "curriculum.json")))
    sheets = json.load(open(os.path.join(CONTENT, "sheets.json")))
    types = {t["key"]: t["label"] for t in cur["resourceTypes"]}
    meta = {}
    for s in sheets:
        s["typeLabel"] = types.get(s["type"], s["type"])
        outdir = os.path.join(OUT, s["subject"])
        os.makedirs(outdir, exist_ok=True)
        path = os.path.join(outdir, s["slug"] + ".pdf")
        Fiche(s, path).build()
        import pymupdf
        pages = pymupdf.open(path).page_count
        meta[s["slug"]] = {"pages": pages, "kb": round(os.path.getsize(path) / 1024, 1)}
        print(f"  ✓ {os.path.relpath(path, ROOT)}  ({pages} p · {meta[s['slug']]['kb']} Ko)")
    json.dump(meta, open(os.path.join(CONTENT, "pdf-meta.json"), "w"), indent=1)
    print(f"\n{len(sheets)} fiches PDF générées.")


if __name__ == "__main__":
    main()
