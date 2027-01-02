"""Shared drawing helpers for Stewart Homeschooling Resources printables.

Black-and-white, ink-light, US Letter.
"""
from __future__ import annotations

import os

from reportlab.lib.pagesizes import letter
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
FONT_DIR = os.path.join(ROOT, "printables", "fonts")

PAGE_W, PAGE_H = letter
MARGIN = 36

pdfmetrics.registerFont(TTFont("Nunito", os.path.join(FONT_DIR, "Nunito-Regular.ttf")))
pdfmetrics.registerFont(TTFont("Nunito-Bold", os.path.join(FONT_DIR, "Nunito-Bold.ttf")))
pdfmetrics.registerFont(TTFont("Fraunces", os.path.join(FONT_DIR, "Fraunces-Regular.ttf")))
pdfmetrics.registerFont(TTFont("Fraunces-Bold", os.path.join(FONT_DIR, "Fraunces-Bold.ttf")))
pdfmetrics.registerFont(TTFont("IMFell", os.path.join(FONT_DIR, "IMFell.ttf")))


def wrap_text(c, text, font, size, max_w):
    words = text.split()
    lines, cur = [], ""
    for word in words:
        trial = word if not cur else cur + " " + word
        if c.stringWidth(trial, font, size) <= max_w:
            cur = trial
        else:
            if cur:
                lines.append(cur)
            cur = word
    if cur:
        lines.append(cur)
    return lines or [""]


def draw_wrapped(c, text, x, y, font, size, max_w, leading, color=None):
    if color:
        c.setFillColor(color)
    c.setFont(font, size)
    lines = wrap_text(c, text, font, size, max_w)
    for i, line in enumerate(lines):
        c.drawString(x, y - i * leading, line)
    c.setFillColorRGB(0, 0, 0)
    return len(lines) * leading


def footer(c, page, total, label):
    c.setStrokeColorRGB(0.55, 0.55, 0.55)
    c.setLineWidth(0.4)
    c.line(MARGIN, 28, PAGE_W - MARGIN, 28)
    c.setFillColorRGB(0.25, 0.25, 0.25)
    c.setFont("Nunito", 8)
    c.drawString(MARGIN, 16, "Stewart Homeschooling Resources")
    c.drawRightString(PAGE_W - MARGIN, 16, f"{label}   {page} / {total}")
    c.setFillColorRGB(0, 0, 0)
    c.setStrokeColorRGB(0, 0, 0)


def header_bar(c, kicker):
    c.setFillColorRGB(0.2, 0.2, 0.2)
    c.setFont("Nunito", 8)
    c.drawString(MARGIN, PAGE_H - 28, "STEWART HOMESCHOOLING RESOURCES")
    c.drawRightString(PAGE_W - MARGIN, PAGE_H - 28, kicker)
    c.setStrokeColorRGB(0.55, 0.55, 0.55)
    c.setLineWidth(0.4)
    c.line(MARGIN, PAGE_H - 34, PAGE_W - MARGIN, PAGE_H - 34)
    c.setFillColorRGB(0, 0, 0)
    c.setStrokeColorRGB(0, 0, 0)


def rounded_box(c, x, y, w, h, radius=6):
    c.setStrokeColorRGB(0.35, 0.35, 0.35)
    c.setLineWidth(0.8)
    c.roundRect(x, y, w, h, radius, stroke=1, fill=0)
    c.setStrokeColorRGB(0, 0, 0)
