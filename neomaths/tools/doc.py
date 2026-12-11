#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""NeoMaths — PDF document builder (cover + flowing body + running chrome)."""
import json, os, re

from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.graphics import renderPDF

from pdfkit import (
    PW, PH, M, CW, TOP, BOT, NAVY, NAVY_DEEP, NAVY_MID, NAVY_LINE, GOLD, GOLD_BRIGHT,
    GOLD_PALE, GOLD_DEEP, INK, SOFT, MUTED, JADE, CREAM, CREAM2, WHITE, RULE, ROW, PALE_BLUE,
    R, RB, RM, RXB, S, SM, SB, SI, SIM, SPACE,
    rich_parts, wrap, draw_parts, plain, draw_tokens, measure,
)

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
IMG = os.path.join(ROOT, "assets", "img")
FIGS = os.path.join(ROOT, "tools", "content", "figs")

_emblem = None


def emblem():
    global _emblem
    if _emblem is None:
        from svglib.svglib import svg2rlg
        _emblem = svg2rlg(os.path.join(IMG, "logo-emblem.svg"))
    return _emblem


PNG_EMBLEM = os.path.join(os.path.dirname(__file__), "..", "assets", "img", "logo-emblem-900.png")


def draw_emblem(c, x, y, size, alpha=1.0):
    c.saveState()
    if alpha < 1:
        c.setFillAlpha(alpha)
    c.drawImage(PNG_EMBLEM, x, y, width=size, height=size, mask="auto", preserveAspectRatio=True)
    c.restoreState()


def text_width(txt, font, size):
    return pdfmetrics.stringWidth(txt, font, size)


def wrap_plain(txt, font, size, width):
    words = txt.split()
    lines, cur = [], ""
    for w in words:
        test = (cur + " " + w).strip()
        if text_width(test, font, size) > width and cur:
            lines.append(cur)
            cur = w
        else:
            cur = test
    if cur:
        lines.append(cur)
    return lines


def tracked(c, x, y, txt, font, size, tracking, color):
    """Draw letter-spaced caps (manual letter spacing)."""
    c.setFillColor(color)
    c.setFont(font, size)
    cx = x
    for ch in txt:
        c.drawString(cx, y, ch)
        cx += text_width(ch, font, size) + tracking
    return cx


def block_blocks(md):
    blocks, buf, table, in_table = [], [], [], False
    for raw in md.split("\n"):
        line = raw.rstrip()
        if line.strip().startswith("|"):
            in_table = True
            table.append([cell.strip() for cell in line.strip().strip("|").split("|")])
            continue
        if in_table:
            blocks.append(("table", table))
            table, in_table = [], False
        if not line.strip():
            if buf:
                blocks.append(("p", " ".join(buf)))
                buf = []
            continue
        if line.startswith("> "):
            if buf:
                blocks.append(("p", " ".join(buf))); buf = []
            blocks.append(("quote", line[2:].strip()))
            continue
        if line.startswith("### "):
            if buf:
                blocks.append(("p", " ".join(buf))); buf = []
            blocks.append(("h3", line[4:].strip()))
            continue
        if line.startswith("## "):
            if buf:
                blocks.append(("p", " ".join(buf))); buf = []
            blocks.append(("h2", line[3:].strip()))
            continue
        if line.startswith("# "):
            if buf:
                blocks.append(("p", " ".join(buf))); buf = []
            blocks.append(("h1", line[2:].strip()))
            continue
        if re.match(r"^[-*] ", line):
            if buf:
                blocks.append(("p", " ".join(buf))); buf = []
            blocks.append(("li", line[2:].strip()))
            continue
        if re.match(r"^\d+\. ", line):
            if buf:
                blocks.append(("p", " ".join(buf))); buf = []
            blocks.append(("oli", line))
            continue
        buf.append(line)
    if in_table:
        blocks.append(("table", table))
    if buf:
        blocks.append(("p", " ".join(buf)))
    return blocks


class Fiche:
    def __init__(self, sheet, path):
        self.s = sheet
        self.c = canvas.Canvas(path, pagesize=A4)
        c = self.c
        c.setTitle(f"{sheet['title']} — NeoMaths")
        c.setAuthor("NeoMaths")
        c.setSubject(sheet["desc"])
        c.setCreator("NeoMaths · Comprendre, apprendre et réussir.")
        c.setKeywords(", ".join([sheet["level"], sheet["subject"], sheet["typeLabel"]] + sheet.get("tags", [])))
        self.page = 0
        self.y = TOP
        self.flowing = False

    # ------------------------------------------------------------ chrome
    def footer(self):
        c = self.c
        c.setStrokeColor(RULE); c.setLineWidth(0.55)
        c.line(M, 50, PW - M, 50)
        c.setFont(R, 7.1); c.setFillColor(MUTED)
        c.drawString(M, 38, "NeoMaths  ·  Comprendre, apprendre et réussir.")
        c.setFont(RM, 6.8); c.setFillColor(SOFT)
        c.drawCentredString(PW / 2, 38, f"{self.s['level']}  ·  {self.s['typeLabel']}")
        c.setFont(RXB, 7.2); c.setFillColor(NAVY)
        c.drawRightString(PW - M, 38, f"{self.page:02d}")

    def new_page(self):
        if self.flowing:
            self.footer()
            self.c.showPage()
        self.page += 1
        self.flowing = True
        self.y = TOP
        if self.page > 1:
            c = self.c
            c.setStrokeColor(RULE); c.setLineWidth(0.55)
            c.line(M, PH - 48, PW - M, PH - 48)
            c.setFont(RXB, 6.2); c.setFillColor(GOLD_DEEP)
            c.drawString(M, PH - 38, "NEOMATHS")
            c.setFont(RM, 6.5); c.setFillColor(MUTED)
            c.drawRightString(PW - M, PH - 38, f"{self.s['chapter'].upper()}   ·   {self.s['level']}")
            self.y = PH - 76

    def need(self, h):
        if self.y - h < BOT:
            self.new_page()

    # ------------------------------------------------------------ blocks
    def h2(self, text):
        text = plain(text)
        self.need(60)
        self.y -= 26
        c = self.c
        c.setFillColor(GOLD)
        c.rect(M, self.y - 2, 3.2, 16, stroke=0, fill=1)
        c.setFillColor(NAVY)
        c.setFont(SM, 15.4)
        c.drawString(M + 12, self.y, text)
        self.y -= 15
        c.setStrokeColor(RULE); c.setLineWidth(0.55)
        c.line(M, self.y, PW - M, self.y)
        self.y -= 14

    def h3(self, text):
        self.need(36)
        self.y -= 17
        tracked(self.c, M, self.y, plain(text).upper(), RXB, 7.1, 0.35, GOLD_DEEP)
        self.y -= 13

    def para(self, text, size=10.1, leading=16.0, indent=0, gap=8.5):
        lines = wrap(rich_parts(text), size, CW - indent)
        for ln in lines:
            if self.y - leading < BOT:
                self.new_page()
            self.y -= leading
            draw_parts(self.c, M + indent, self.y + leading * 0.30, ln, size)
        self.y -= gap

    def bullets(self, text, ordered=False, num=None):
        self.need(30)
        c = self.c
        indent = 18
        if ordered:
            c.setFont(RXB, 8.4); c.setFillColor(GOLD_DEEP)
            c.drawString(M + 1, self.y - 11.5, num)
            indent = 20
        else:
            c.setFillColor(GOLD)
            c.circle(M + 4.4, self.y - 8.6, 1.7, stroke=0, fill=1)
        self.para(text, size=10.0, leading=15.5, indent=indent, gap=5)

    def quote(self, text):
        lines = wrap(rich_parts(text), 9.7, CW - 48)
        hgt = 14 + len(lines) * 14.8 + 12
        self.need(hgt + 10)
        self.y -= hgt + 8
        c = self.c
        c.setFillColor(GOLD_PALE)
        c.roundRect(M, self.y, CW, hgt, 5, stroke=0, fill=1)
        c.setFillColor(GOLD)
        c.rect(M, self.y, 3, hgt, stroke=0, fill=1)
        yy = self.y + hgt - 19
        for ln in lines:
            draw_parts(c, M + 20, yy, ln, 9.7)
            yy -= 14.8
        self.y -= 12

    def table(self, rows):
        if not rows:
            return
        header, body = rows[0], rows[1:]
        ncol = len(header)
        weights = [0.33, 0.42, 0.25] if ncol == 3 else [1 / ncol] * ncol
        colw = [CW * w for w in weights]
        rh = 22
        self.need(rh * (len(body) + 1) + 12)
        self.y -= rh * (len(body) + 1)
        c = self.c
        x0 = M
        c.setFillColor(NAVY)
        c.rect(x0, self.y, CW, rh, stroke=0, fill=1)
        c.setFillColor(GOLD_BRIGHT)
        c.setFont(RXB, 6.8)
        for i, cell in enumerate(header):
            c.drawString(x0 + sum(colw[:i]) + 10, self.y + 7.6, plain(cell).upper())
        for r, row in enumerate(body):
            yy = self.y - (r + 1) * rh
            if r % 2 == 1:
                c.setFillColor(ROW)
                c.rect(x0, yy, CW, rh, stroke=0, fill=1)
            c.setStrokeColor(RULE); c.setLineWidth(0.45)
            c.line(x0, yy, x0 + CW, yy)
            for i, cell in enumerate(row[:ncol]):
                lines = wrap(rich_parts(cell), 9.0, colw[i] - 22)
                if lines:
                    draw_parts(c, x0 + sum(colw[:i]) + 10, yy + 7.2, lines[0], 9.0)
        self.y -= 14

    def figure(self, name):
        path = os.path.join(FIGS, name + ".svg")
        if not os.path.exists(path):
            return
        from svglib.svglib import svg2rlg
        d = svg2rlg(path)
        if not d:
            return
        bw = CW - 60
        sc = min(bw / d.width, 196 / d.height)
        d.width *= sc
        d.height *= sc
        d.scale(sc, sc)
        box_h = d.height + 26
        self.need(box_h + 16)
        self.y -= box_h + 10
        c = self.c
        c.setFillColor(CREAM2)
        c.setStrokeColor(RULE)
        c.roundRect(M, self.y, CW, box_h, 6, stroke=1, fill=1)
        renderPDF.draw(d, c, M + 30, self.y + 13)
        self.y -= 18

    # ------------------------------------------------------------ cover
    def cover(self, toc):
        c = self.c
        s = self.s
        band = 250
        top = PH - band
        c.setFillColor(CREAM)
        c.rect(0, 0, PW, PH, stroke=0, fill=1)
        c.setFillColor(NAVY_DEEP)
        c.rect(0, top, PW, band, stroke=0, fill=1)
        c.setFillColor(GOLD)
        c.rect(0, top - 3.5, PW, 3.5, stroke=0, fill=1)

        # geometry: faint emblem on the right, cropped by the band
        draw_emblem(c, PW - 218, top + 4, 268, alpha=0.10)
        c.setStrokeColor(NAVY_LINE); c.setLineWidth(0.7)
        c.circle(PW - 26, PH - 26, 148, stroke=1, fill=0)
        c.setStrokeColor(HexColorSafe("#17386A"))
        c.circle(PW - 26, PH - 26, 190, stroke=1, fill=0)

        # brand lockup (top-left)
        draw_emblem(c, M, PH - 74, 38)
        c.setFillColor(WHITE); c.setFont(SM, 17.5)
        c.drawString(M + 47, PH - 54, "Neo")
        w = text_width("Neo", SM, 17.5)
        c.setFillColor(GOLD_BRIGHT); c.setFont(SIM, 17.5)
        c.drawString(M + 47 + w, PH - 54, "Maths")
        tracked(c, M + 47.5, PH - 68, "COMPRENDRE · APPRENDRE · RÉUSSIR", RXB, 5.1, 0.62, HexColorSafe("#8CA0C2"))
        c.setStrokeColor(NAVY_LINE); c.setLineWidth(0.6)
        c.line(M, PH - 88, PW - M, PH - 88)

        # subject pills
        subj = "MATHÉMATIQUES" if s["subject"] == "maths" else "PHYSIQUE-CHIMIE"
        pw_ = text_width(subj, RXB, 6.7) + 19
        c.setFillColor(GOLD_BRIGHT)
        c.roundRect(M, top + 142, pw_, 16.5, 8.25, stroke=0, fill=1)
        c.setFillColor(NAVY_DEEP); c.setFont(RXB, 6.7)
        c.drawString(M + 9.5, top + 147.3, subj)
        c.setFillColor(HexColorSafe("#93A7C9")); c.setFont(RM, 7.4)
        c.drawString(M + pw_ + 10, top + 147.3, f"{s['level']}   ·   Collège   ·   {s['typeLabel']}")

        # title (auto-fit within 2-3 lines)
        title = s["title"]
        size, lead, lines = 25.5, 30, wrap_plain(title, SM, 25.5, CW - 96)
        if len(lines) > 2:
            size, lead = 22, 26.4
            lines = wrap_plain(title, SM, 22, CW - 70)
        ty = top + 116
        c.setFillColor(WHITE)
        for ln in lines:
            c.setFont(SM, size)
            c.drawString(M, ty, ln)
            ty -= lead
        # chapter caption (italic gold)
        c.setFillColor(GOLD_BRIGHT); c.setFont(SI, 9.6)
        c.drawString(M + 1, ty + 4, s["chapter"])

        # ---- body
        y = top - 38
        tracked(c, M, y, "AU PROGRAMME DE CETTE FICHE", RXB, 6.6, 0.5, GOLD_DEEP)
        c.setStrokeColor(GOLD); c.setLineWidth(1.1)
        c.line(M, y - 6, M + 28, y - 6)
        y -= 24
        c.setFillColor(INK); c.setFont(R, 10.4)
        for ln in wrap_plain(s["desc"], R, 10.4, CW - 46):
            c.drawString(M, y, ln)
            y -= 15.2
        y -= 5
        note = {"cours": "Un cours à lire crayon en main : chaque règle est suivie d'un exemple rédigé.",
                "resume": "Tout l'essentiel sur quelques pages : à relire la veille d'un contrôle.",
                "exercices": "Une série graduée, à faire sans le corrigé, puis à vérifier.",
                "corriges": "Chaque exercice est corrigé pas à pas, avec les pièges signalés.",
                "devoir": "À faire en conditions réelles : temps limité, sans aide, chronomètre en main.",
                "examen-local": "Format local : prépare les épreuves de fin de semestre.",
                "examen-regional": "Format régional : durée réelle, barème réel, corrigé inclus.",
                "methodes": "Les gestes qui font gagner des points, illustrés par des exemples."}.get(s["type"], "")
        if note:
            c.setFont(SI, 9.4); c.setFillColor(SOFT)
            c.drawString(M, y, note)
        y -= 28

        # specs box
        rows = [("NIVEAU", f"{s['level']}  ·  Collège"),
                ("MATIÈRE", "Mathématiques" if s["subject"] == "maths" else "Physique-Chimie"),
                ("FORMAT", "PDF A4  ·  imprimable"),
                ("TEMPS D'ÉTUDE CONSEILLÉ", f"≈ {s['minutes']} minutes")]
        box_h = 14 + len(rows) * 21
        c.setFillColor(WHITE); c.setStrokeColor(RULE); c.setLineWidth(0.7)
        c.roundRect(M, y - box_h, CW, box_h, 7, stroke=1, fill=1)
        c.setFillColor(GOLD)
        c.rect(M + 1, y - 1, 40, 1.4, stroke=0, fill=1)
        ry = y - 15
        for i, (k, v) in enumerate(rows):
            tracked(c, M + 16, ry, k, RXB, 6.0, 0.45, MUTED)
            c.setFillColor(NAVY); c.setFont(RB, 8.4)
            c.drawRightString(PW - M - 16, ry - 0.4, v)
            if i < len(rows) - 1:
                c.setStrokeColor(HexColorSafe("#EFE8D9")); c.setLineWidth(0.5)
                c.line(M + 16, ry - 8, PW - M - 16, ry - 8)
            ry -= 21

        # sommaire
        y = y - box_h - 34
        tracked(c, M, y, "DANS CETTE FICHE", RXB, 6.6, 0.5, GOLD_DEEP)
        y -= 17
        for i, h in enumerate(toc[:6]):
            c.setFont(SI, 8.4); c.setFillColor(GOLD); c.drawString(M, y, f"{i+1:02d}")
            c.setFont(RM, 9.5); c.setFillColor(NAVY)
            c.drawString(M + 21, y, h)
            c.setStrokeColor(HexColorSafe("#E7DFCE")); c.setLineWidth(0.4)
            c.line(min(M + 27 + text_width(h, RM, 9.5), PW - M), y + 2.2, PW - M, y + 2.2)
            y -= 16.6

        # spine + baseline
        c.setFillColor(NAVY)
        c.rect(0, 0, 3.5, PH, stroke=0, fill=1)
        draw_emblem(c, M, 44, 30, alpha=0.95)
        c.setFont(RM, 7.6); c.setFillColor(SOFT)
        c.drawString(M + 40, 62, "Comprendre, apprendre et réussir.")
        c.setFont(R, 6.6); c.setFillColor(MUTED)
        c.drawString(M + 40, 51, "Document pédagogique — reproduction autorisée pour un usage en classe.")
        c.setFont(RXB, 7.2); c.setFillColor(NAVY)
        c.drawRightString(PW - M, 56, "neomaths.ma")

        c.showPage()
        self.page = 0
        self.flowing = False
        self.y = TOP

    # ------------------------------------------------------------ build
    def build(self):
        blocks = block_blocks(self.s["body"])
        toc = [plain(b[1]) for b in blocks if b[0] == "h2"]
        toc = [re.sub(r"^\d+\.\s*", "", t) for t in toc]
        self.cover(toc)
        self.new_page()
        fig = self.s.get("figure")
        fig_drawn = False
        for b in blocks:
            kind = b[0]
            if kind == "h2":
                self.h2(b[1])
                if fig and not fig_drawn:
                    self.figure(fig)
                    fig_drawn = True
            elif kind == "h3":
                self.h3(b[1])
            elif kind == "p":
                self.para(b[1])
            elif kind == "quote":
                self.quote(b[1])
            elif kind == "li":
                self.bullets(b[1])
            elif kind == "oli":
                m = re.match(r"^(\d+)\. (.*)$", b[1])
                self.bullets(m.group(2), ordered=True, num=m.group(1))
            elif kind == "table":
                self.table(b[1])
            elif kind == "h1":
                self.h2(b[1])
        self.footer()
        self.c.save()


def HexColorSafe(h):
    from reportlab.lib.colors import HexColor
    return HexColor(h)
