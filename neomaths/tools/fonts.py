#!/usr/bin/env python3
"""Build print fonts: instanced variable fonts merged with a maths-symbol subset.

Webfonts (Manrope, Fraunces) don't ship √ ≈ ≠ → Ω π … used by the fiches.
We merge a subset of DejaVu Sans (Bitstream Vera / public domain additions)
so inline maths renders with real glyphs instead of tofu.
"""
import os
from fontTools.ttLib import TTFont
from fontTools.ttLib.scaleUpem import scale_upem
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.merge import Merger

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
FONTS = os.path.join(ROOT, "assets", "fonts")
CACHE = "/tmp/nm_print_fonts"
SYMBOLS = os.path.join(FONTS, "neomaths-symbols.ttf")

os.makedirs(CACHE, exist_ok=True)

# ps name: (source file, axis values)
SPECS = {
    "Manrope":        ("manrope-var.woff2",        {"wght": 400}),
    "Manrope-Med":    ("manrope-var.woff2",        {"wght": 600}),
    "Manrope-Bold":   ("manrope-var.woff2",        {"wght": 700}),
    "Manrope-XBold":  ("manrope-var.woff2",        {"wght": 800}),
    "Fraunces":       ("fraunces-var.woff2",       {"wght": 450, "opsz": 30}),
    "Fraunces-Med":   ("fraunces-var.woff2",       {"wght": 550, "opsz": 30}),
    "Fraunces-Bold":  ("fraunces-var.woff2",       {"wght": 650, "opsz": 20}),
    "Fraunces-It":    ("fraunces-var-italic.woff2", {"wght": 430, "opsz": 30}),
    "Fraunces-ItMed": ("fraunces-var-italic.woff2", {"wght": 560, "opsz": 30}),
}


def _symbols_for(upem):
    p = os.path.join(CACHE, f"symbols-{upem}.ttf")
    if not os.path.exists(p):
        s = TTFont(SYMBOLS)
        if s["head"].unitsPerEm != upem:
            scale_upem(s, upem)
        s.save(p)
    return p


def build(psname):
    out = os.path.join(CACHE, f"{psname}.ttf")
    if os.path.exists(out):
        return out
    src, axes = SPECS[psname]
    f = TTFont(os.path.join(FONTS, src))
    instantiateVariableFont(f, axes, inplace=True, updateFontNames=False)
    f.flavor = None
    base = os.path.join(CACHE, f"_{psname}.ttf")
    f.save(base)
    merged = Merger().merge([base, _symbols_for(f["head"].unitsPerEm)])
    merged.flavor = None
    merged.save(out)
    os.remove(base)
    return out


def build_all():
    return {name: build(name) for name in SPECS}
