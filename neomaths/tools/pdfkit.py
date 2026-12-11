#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""NeoMaths — editorial PDF kit.

A small typesetting engine on top of ReportLab that draws the NeoMaths
house style: cream paper, navy masthead, gold rules, laurel emblem, and
maths set the way a teacher writes it on the board (stacked fractions,
real radicals, exponents, multiplication signs).
"""
import json, math, os, re

from reportlab.lib.pagesizes import A4
from reportlab.lib.colors import HexColor
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.graphics import renderPDF

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
OUTP = os.path.join(ROOT, "assets", "files")

PW, PH = A4
M = 56
CW = PW - 2 * M
TOP = PH - 86
BOT = 66

NAVY = HexColor("#0B2347")
NAVY_DEEP = HexColor("#071730")
NAVY_MID = HexColor("#153561")
NAVY_LINE = HexColor("#1E3F72")
GOLD = HexColor("#C0902A")
GOLD_BRIGHT = HexColor("#E5B24C")
GOLD_PALE = HexColor("#FBF1DA")
GOLD_DEEP = HexColor("#96691A")
INK = HexColor("#2B3A54")
SOFT = HexColor("#465773")
MUTED = HexColor("#7C8AA3")
JADE = HexColor("#0E7466")
CREAM = HexColor("#FBF7EF")
CREAM2 = HexColor("#F2E9D7")
WHITE = HexColor("#FFFFFF")
RULE = HexColor("#E3DAC8")
ROW = HexColor("#F7F1E4")
PALE_BLUE = HexColor("#EDF2FB")

R = "Manrope"
RB = "Manrope-Bold"
RM = "Manrope-Med"
RXB = "Manrope-XBold"
S = "Fraunces"
SM = "Fraunces-Med"
SB = "Fraunces-Bold"
SI = "Fraunces-It"
SIM = "Fraunces-ItMed"

SPACE = "\u2009"   # thin space for grouped digits


# ============================================================ maths ==========
def fmt_num(s):
    """90000 -> 90 000 ; 1234.5 untouched if has ,/. letters mixed"""
    return re.sub(r"(?<=\d)(?=(\d{3})+(\D|$))", SPACE, s)


TOKEN_RE = re.compile(
    r"(?P<frac>-?\d+(?:,\d+)?(?:\s?[A-Za-z]{1,3})?/\d+(?:,\d+)?)"
    r"|(?P<sqrt>√\([^)]*\)|√-?\d+(?:,\d+)?(?:[A-Za-z]{1,3})?|√[A-Za-z]{1,2})"
    r"|(?P<exp>(?:[A-Za-z\)]|\d)\^\{?-?\d+\}?)"
    r"|(?P<mult>\d)\s?×(?=\s?\d)"
)


def split_math(text):
    """'3/8 + 5/8' -> [('frac','3','8'),('t',' + '),('frac','5','8')]"""
    out, pos = [], 0
    for m in TOKEN_RE.finditer(text):
        if m.start() > pos:
            out.append(("t", text[pos:m.start()]))
        if m.group("frac"):
            n, d = m.group("frac").split("/")
            out.append(("frac", n.strip(), d.strip()))
        elif m.group("sqrt"):
            out.append(("sqrt", m.group("sqrt")[1:]))
        elif m.group("exp"):
            s = m.group("exp").replace("{", "").replace("}", "")
            out.append(("exp", s[:-1], s[-1]))
        elif m.group("mult"):
            out.append(("t", m.group("mult")))
            out.append(("mul",))
        pos = m.end()
    if pos < len(text):
        out.append(("t", text[pos:]))
    return out


def frac_dims(tok, size):
    n, d = tok[1], tok[2]
    fw = max(pdfmetrics.stringWidth(n, RM, size * 0.70),
             pdfmetrics.stringWidth(d, RM, size * 0.70)) + size * 0.42
    return fw, size * 1.28


def measure(tokens, size, font=R):
    w = 0
    for t in tokens:
        if t[0] == "t":
            w += pdfmetrics.stringWidth(fmt_num(t[1]), font, size)
        elif t[0] == "frac":
            w += frac_dims(t, size)[0]
        elif t[0] == "sqrt":
            w += 0.36 * size + 0.04 * size + pdfmetrics.stringWidth(fmt_num(t[1]), RM, size) + 0.13 * size
        elif t[0] == "exp":
            w += pdfmetrics.stringWidth(fmt_num(t[1]), font, size) + pdfmetrics.stringWidth(t[2], font, size * 0.62)
        elif t[0] == "mul":
            w += pdfmetrics.stringWidth("×", font, size)
    return w


def draw_tokens(c, x, y, tokens, size, color=INK, font=R, rule_color=None):
    cx = x
    c.setFillColor(color)
    rc = rule_color or color
    for t in tokens:
        if t[0] == "t":
            txt = fmt_num(t[1])
            c.setFont(font, size)
            c.drawString(cx, y, txt)
            cx += pdfmetrics.stringWidth(txt, font, size)
        elif t[0] == "frac":
            n, d = t[1], t[2]
            fw, _ = frac_dims(t, size)
            bar_y = y + size * 0.30
            c.setFont(RM, size * 0.70)
            c.drawCentredString(cx + fw / 2, bar_y + size * 0.13, fmt_num(n))
            c.setStrokeColor(rc)
            c.setLineWidth(size * 0.062)
            c.line(cx + 1.5, bar_y, cx + fw - 1.5, bar_y)
            c.setFont(RM, size * 0.70)
            c.drawCentredString(cx + fw / 2, bar_y - size * 0.62, fmt_num(d))
            cx += fw
        elif t[0] == "sqrt":
            content = fmt_num(t[1])
            cw = pdfmetrics.stringWidth(content, RM, size)
            chk = 0.36 * size
            top_y = y + 0.86 * size
            c.setFillColor(color)
            c.setFont(RM, size)
            c.drawString(cx + chk + 0.04 * size, y + 0.12 * size, content)
            c.setStrokeColor(rc)
            c.setLineWidth(max(0.8, size * 0.075))
            p = c.beginPath()
            p.moveTo(cx + 0.02 * size, y + 0.08 * size)
            p.lineTo(cx + 0.11 * size, y + 0.20 * size)
            p.lineTo(cx + 0.20 * size, y - 0.10 * size)
            p.lineTo(cx + chk, top_y)
            p.lineTo(cx + chk + cw + 0.10 * size, top_y)
            c.drawPath(p)
            cx += chk + cw + 0.13 * size
        elif t[0] == "exp":
            base = fmt_num(t[1])
            c.setFont(font, size)
            c.setFillColor(color)
            c.drawString(cx, y, base)
            bx = cx + pdfmetrics.stringWidth(base, font, size)
            sup = t[2]
            c.setFont(RM, size * 0.64)
            c.drawString(bx + size * 0.03, y + size * 0.42, sup)
            cx = bx + size * 0.03 + pdfmetrics.stringWidth(sup, RM, size * 0.64)
        elif t[0] == "mul":
            c.setFont(font, size)
            c.setFillColor(color)
            c.drawString(cx, y, "×")
            cx += pdfmetrics.stringWidth("×", font, size)
    return cx


# ============================================================ rich text ======
RICH_RE = re.compile(r"(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)")


def rich_parts(text):
    parts, pos = [], 0
    for m in RICH_RE.finditer(text):
        if m.start() > pos:
            parts.append(("t", text[pos:m.start()]))
        tok = m.group(0)
        if tok[0] == "`":
            parts.append(("m", split_math(tok[1:-1])))
        elif tok.startswith("**"):
            parts.append(("b", tok[2:-2]))
        else:
            parts.append(("i", tok[1:-1]))
        pos = m.end()
    if pos < len(text):
        parts.append(("t", text[pos:]))
    return parts


def font_for(kind, size):
    return {"t": R, "b": RB, "i": SI}[kind]


def wrap(parts, size, width):
    lines, line, cur = [], [], 0.0
    for kind, val in parts:
        if kind == "m":
            w = measure(val, size)
            if cur + w > width and line:
                lines.append(line); line, cur = [], 0.0
            line.append((kind, val)); cur += w
            continue
        fname = font_for(kind, size)
        for wd in re.split(r"(\s+)", val):
            if not wd:
                continue
            w = pdfmetrics.stringWidth(fmt_num(wd), fname, size)
            if cur + w > width and line and not wd.isspace():
                lines.append(line); line, cur = [], 0.0
            line.append((kind, wd)); cur += w
    if line:
        lines.append(line)
    return lines


def draw_parts(c, x, y, line, size):
    cx = x
    for kind, val in line:
        if kind == "m":
            cx = draw_tokens(c, cx, y, val, size)
        else:
            f = font_for(kind, size)
            if kind == "i":
                f = SI
            c.setFont(f, size)
            c.setFillColor(NAVY if kind == "b" else INK)
            txt = fmt_num(val)
            c.drawString(cx, y, txt)
            cx += pdfmetrics.stringWidth(txt, f, size)
    return cx


def plain(s):
    s = re.sub(r"`([^`]+)`", r"\1", s)
    s = re.sub(r"\*\*([^*]+)\*\*", r"\1", s)
    s = re.sub(r"\*([^*]+)\*", r"\1", s)
    return s
