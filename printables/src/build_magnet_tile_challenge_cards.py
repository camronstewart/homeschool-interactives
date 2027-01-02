#!/usr/bin/env python3
"""Build Magnet-Tile Architecture Challenge Cards.

Stewart Homeschooling Resources. Black-and-white, ink-light, US Letter.
Original line art and original build sequences.
"""
from __future__ import annotations

import math
import os
import sys

from reportlab.pdfgen import canvas

sys.path.insert(0, os.path.dirname(__file__))
from pdf_helpers import (  # noqa: E402
    MARGIN,
    PAGE_H,
    PAGE_W,
    ROOT,
    draw_wrapped,
    footer,
    header_bar,
    rounded_box,
    wrap_text,
)

OUT_PDF = os.path.join(ROOT, "printables", "magnet-tile-challenge-cards.pdf")
TOTAL = 17
TRI_H = math.sqrt(3) / 2


def tile_counts(tiles):
    squares = sum(1 for t in tiles if t[0] == "sq")
    triangles = sum(1 for t in tiles if t[0] == "tri")
    return squares, triangles, squares + triangles


def draw_square(c, x, y, s, lw=1.1):
    c.setLineWidth(lw)
    c.setStrokeColorRGB(0.08, 0.08, 0.08)
    c.setFillColorRGB(1, 1, 1)
    c.rect(x, y, s, s, stroke=1, fill=1)
    # magnet nubs, ink-light
    c.setLineWidth(0.5)
    nub = s * 0.12
    for px, py in (
        (x + s * 0.5, y),
        (x + s * 0.5, y + s),
        (x, y + s * 0.5),
        (x + s, y + s * 0.5),
    ):
        c.circle(px, py, nub * 0.35, stroke=1, fill=0)


def draw_triangle(c, x, y, s, pointing="up", lw=1.1):
    h = s * TRI_H
    c.setLineWidth(lw)
    c.setStrokeColorRGB(0.08, 0.08, 0.08)
    c.setFillColorRGB(1, 1, 1)
    p = c.beginPath()
    if pointing == "up":
        p.moveTo(x, y)
        p.lineTo(x + s, y)
        p.lineTo(x + s / 2, y + h)
    elif pointing == "down":
        p.moveTo(x, y + h)
        p.lineTo(x + s, y + h)
        p.lineTo(x + s / 2, y)
    elif pointing == "right":
        p.moveTo(x, y)
        p.lineTo(x, y + s)
        p.lineTo(x + h, y + s / 2)
    else:  # left
        p.moveTo(x + h, y)
        p.lineTo(x + h, y + s)
        p.lineTo(x, y + s / 2)
    p.close()
    c.drawPath(p, stroke=1, fill=1)


def tile_extent(tiles, s):
    xs, ys = [], []
    for tile in tiles:
        kind = tile[0]
        x, y = tile[1] * s, tile[2] * s
        if kind == "sq":
            xs.extend([x, x + s])
            ys.extend([y, y + s])
        else:
            pointing = tile[3]
            h = s * TRI_H
            if pointing in ("up", "down"):
                xs.extend([x, x + s])
                ys.extend([y, y + h])
            else:
                xs.extend([x, x + h])
                ys.extend([y, y + s])
    if not xs:
        return 0, 0, 0, 0
    return min(xs), min(ys), max(xs), max(ys)


def draw_build(c, tiles, ox, oy, s, highlight_from=None, numbers=None):
    """Draw tiles. highlight_from marks tiles added on the current step."""
    for i, tile in enumerate(tiles):
        kind, gx, gy = tile[0], tile[1], tile[2]
        x, y = ox + gx * s, oy + gy * s
        new = highlight_from is not None and i >= highlight_from
        lw = 1.6 if new else 0.9
        if kind == "sq":
            draw_square(c, x, y, s, lw=lw)
            cx, cy = x + s / 2, y + s / 2
        else:
            pointing = tile[3]
            draw_triangle(c, x, y, s, pointing=pointing, lw=lw)
            h = s * TRI_H
            if pointing == "up":
                cx, cy = x + s / 2, y + h * 0.38
            elif pointing == "down":
                cx, cy = x + s / 2, y + h * 0.62
            elif pointing == "right":
                cx, cy = x + h * 0.38, y + s / 2
            else:
                cx, cy = x + h * 0.62, y + s / 2
        if numbers and i in numbers:
            c.setFillColorRGB(0.1, 0.1, 0.1)
            c.setFont("Nunito-Bold", max(6, s * 0.38))
            label = str(numbers[i])
            c.drawCentredString(cx, cy - s * 0.12, label)
    c.setFillColorRGB(0, 0, 0)
    c.setStrokeColorRGB(0, 0, 0)


def draw_landmark_eiffel(c, x, y, w, h):
    """Original line-art of the Eiffel Tower, based on the real silhouette."""
    c.saveState()
    c.setStrokeColorRGB(0.1, 0.1, 0.1)
    c.setFillColorRGB(1, 1, 1)
    c.setLineWidth(1.15)
    cx = x + w / 2
    base_y = y + 6
    top = y + h - 8
    # four slightly curved legs
    def leg(sign):
        p = c.beginPath()
        p.moveTo(cx + sign * w * 0.42, base_y)
        p.curveTo(
            cx + sign * w * 0.28,
            y + h * 0.28,
            cx + sign * w * 0.12,
            y + h * 0.55,
            cx + sign * w * 0.045,
            y + h * 0.78,
        )
        c.drawPath(p, stroke=1, fill=0)

    leg(-1)
    leg(1)
    # inner lattice legs
    c.setLineWidth(0.7)
    p = c.beginPath()
    p.moveTo(cx - w * 0.22, base_y)
    p.curveTo(cx - w * 0.14, y + h * 0.3, cx - w * 0.06, y + h * 0.55, cx - w * 0.03, y + h * 0.78)
    c.drawPath(p, stroke=1, fill=0)
    p = c.beginPath()
    p.moveTo(cx + w * 0.22, base_y)
    p.curveTo(cx + w * 0.14, y + h * 0.3, cx + w * 0.06, y + h * 0.55, cx + w * 0.03, y + h * 0.78)
    c.drawPath(p, stroke=1, fill=0)
    # platforms
    c.setLineWidth(1.05)
    platforms = [
        (0.18, 0.62),
        (0.38, 0.40),
        (0.58, 0.26),
        (0.74, 0.16),
    ]
    for frac, half in platforms:
        yy = y + h * frac
        hw = w * half / 2
        c.line(cx - hw, yy, cx + hw, yy)
        c.line(cx - hw, yy + 3.2, cx + hw, yy + 3.2)
    # first-platform arch
    c.setLineWidth(1.0)
    arch = c.beginPath()
    arch.moveTo(cx - w * 0.20, base_y)
    arch.curveTo(cx - w * 0.20, y + h * 0.16, cx + w * 0.20, y + h * 0.16, cx + w * 0.20, base_y)
    c.drawPath(arch, stroke=1, fill=0)
    # lattice X marks
    c.setLineWidth(0.45)
    for i, (y0, y1, half0, half1) in enumerate(
        (
            (0.20, 0.36, 0.28, 0.18),
            (0.40, 0.56, 0.18, 0.12),
            (0.60, 0.72, 0.12, 0.07),
        )
    ):
        c.line(cx - w * half0, y + h * y0, cx + w * half1, y + h * y1)
        c.line(cx + w * half0, y + h * y0, cx - w * half1, y + h * y1)
    # shaft and antenna
    c.setLineWidth(1.1)
    c.rect(cx - w * 0.035, y + h * 0.78, w * 0.07, h * 0.12, stroke=1, fill=0)
    c.line(cx, y + h * 0.90, cx, top)
    c.line(cx - 4, top - 6, cx + 4, top - 6)
    # ground
    c.setLineWidth(0.8)
    c.line(x + 4, base_y, x + w - 4, base_y)
    c.restoreState()


def draw_landmark_arc(c, x, y, w, h):
    c.saveState()
    c.setStrokeColorRGB(0.1, 0.1, 0.1)
    c.setLineWidth(1.15)
    left, right = x + 10, x + w - 10
    bottom, top = y + 8, y + h - 10
    # main block
    c.rect(left, bottom, right - left, top - bottom, stroke=1, fill=0)
    # attic
    attic_h = h * 0.16
    c.rect(left + 8, top - attic_h - 2, right - left - 16, attic_h, stroke=1, fill=0)
    # great arch
    arch_w = w * 0.28
    arch_h = h * 0.48
    ax = x + w / 2
    p = c.beginPath()
    p.moveTo(ax - arch_w / 2, bottom)
    p.lineTo(ax - arch_w / 2, bottom + arch_h * 0.55)
    p.curveTo(
        ax - arch_w / 2,
        bottom + arch_h,
        ax + arch_w / 2,
        bottom + arch_h,
        ax + arch_w / 2,
        bottom + arch_h * 0.55,
    )
    p.lineTo(ax + arch_w / 2, bottom)
    c.drawPath(p, stroke=1, fill=0)
    # side arches
    for sx in (left + w * 0.14, right - w * 0.14):
        sw, sh = w * 0.10, h * 0.22
        q = c.beginPath()
        q.moveTo(sx - sw / 2, bottom)
        q.lineTo(sx - sw / 2, bottom + sh * 0.55)
        q.curveTo(sx - sw / 2, bottom + sh, sx + sw / 2, bottom + sh, sx + sw / 2, bottom + sh * 0.55)
        q.lineTo(sx + sw / 2, bottom)
        c.drawPath(q, stroke=1, fill=0)
    # columns
    c.setLineWidth(0.7)
    for colx in (left + 16, left + 28, right - 28, right - 16):
        c.line(colx, bottom + 4, colx, bottom + h * 0.42)
    # sculpted frieze hint
    c.setLineWidth(0.6)
    fy = top - attic_h - 10
    c.line(left + 6, fy, right - 6, fy)
    for i in range(7):
        fx = left + 14 + i * ((right - left - 28) / 6)
        c.circle(fx, fy + 6, 2.2, stroke=1, fill=0)
    c.line(x + 6, bottom, x + w - 6, bottom)
    c.restoreState()


def draw_landmark_chalet(c, x, y, w, h):
    c.saveState()
    c.setStrokeColorRGB(0.1, 0.1, 0.1)
    c.setLineWidth(1.15)
    ground = y + 10
    # mountains behind
    c.setLineWidth(0.7)
    m = c.beginPath()
    m.moveTo(x + 4, ground + h * 0.28)
    m.lineTo(x + w * 0.22, ground + h * 0.72)
    m.lineTo(x + w * 0.38, ground + h * 0.40)
    m.lineTo(x + w * 0.58, ground + h * 0.80)
    m.lineTo(x + w * 0.78, ground + h * 0.36)
    m.lineTo(x + w - 4, ground + h * 0.55)
    c.drawPath(m, stroke=1, fill=0)
    # house body
    c.setLineWidth(1.15)
    hx, hw = x + w * 0.22, w * 0.56
    body_h = h * 0.38
    c.rect(hx, ground, hw, body_h, stroke=1, fill=0)
    # wide overhanging roof
    roof = c.beginPath()
    roof.moveTo(hx - w * 0.10, ground + body_h)
    roof.lineTo(hx + hw / 2, ground + body_h + h * 0.32)
    roof.lineTo(hx + hw + w * 0.10, ground + body_h)
    roof.close()
    c.drawPath(roof, stroke=1, fill=0)
    # balcony
    c.setLineWidth(0.8)
    by = ground + body_h * 0.52
    c.rect(hx + 6, by, hw - 12, body_h * 0.28, stroke=1, fill=0)
    for i in range(6):
        bx = hx + 10 + i * ((hw - 20) / 5)
        c.line(bx, by, bx, by + body_h * 0.28)
    # windows and door
    c.rect(hx + hw * 0.12, ground + 8, hw * 0.18, body_h * 0.28, stroke=1, fill=0)
    c.rect(hx + hw * 0.70, ground + 8, hw * 0.18, body_h * 0.28, stroke=1, fill=0)
    c.rect(hx + hw * 0.42, ground, hw * 0.16, body_h * 0.38, stroke=1, fill=0)
    # wood courses
    c.setLineWidth(0.45)
    for i in range(1, 4):
        yy = ground + i * (body_h / 4)
        c.line(hx, yy, hx + hw, yy)
    c.setLineWidth(0.8)
    c.line(x + 4, ground, x + w - 4, ground)
    c.restoreState()


def draw_landmark_canada(c, x, y, w, h):
    c.saveState()
    c.setStrokeColorRGB(0.1, 0.1, 0.1)
    ground = y + h * 0.38
    # pine trees
    c.setLineWidth(0.8)
    for tx, th in ((x + 12, h * 0.42), (x + w - 22, h * 0.50), (x + w * 0.78, h * 0.34)):
        c.line(tx, ground, tx, ground + th * 0.25)
        for k, frac in enumerate((0.25, 0.48, 0.70)):
            yy = ground + th * frac
            half = 10 - k * 2
            p = c.beginPath()
            p.moveTo(tx - half, yy)
            p.lineTo(tx, yy + th * 0.28)
            p.lineTo(tx + half, yy)
            c.drawPath(p, stroke=1, fill=0)
    # log cabin
    c.setLineWidth(1.15)
    cx0, cw, ch = x + w * 0.10, w * 0.42, h * 0.28
    c.rect(cx0, ground, cw, ch, stroke=1, fill=0)
    roof = c.beginPath()
    roof.moveTo(cx0 - 6, ground + ch)
    roof.lineTo(cx0 + cw / 2, ground + ch + h * 0.16)
    roof.lineTo(cx0 + cw + 6, ground + ch)
    roof.close()
    c.drawPath(roof, stroke=1, fill=0)
    c.setLineWidth(0.5)
    for i in range(1, 5):
        yy = ground + i * (ch / 5)
        c.line(cx0, yy, cx0 + cw, yy)
        c.circle(cx0, yy, 1.6, stroke=1, fill=0)
        c.circle(cx0 + cw, yy, 1.6, stroke=1, fill=0)
    c.setLineWidth(0.9)
    c.rect(cx0 + cw * 0.40, ground, cw * 0.18, ch * 0.55, stroke=1, fill=0)
    c.rect(cx0 + cw * 0.12, ground + ch * 0.42, cw * 0.18, ch * 0.28, stroke=1, fill=0)
    # chimney
    c.rect(cx0 + cw * 0.72, ground + ch + 4, 8, 14, stroke=1, fill=0)
    # water
    water_y = y + 12
    c.setLineWidth(0.7)
    c.line(x + 6, ground, x + w - 6, ground)
    wave = c.beginPath()
    wave.moveTo(x + 8, water_y + 10)
    for i in range(8):
        wave.curveTo(
            x + 8 + i * (w - 16) / 8 + 6,
            water_y + 14,
            x + 8 + i * (w - 16) / 8 + 10,
            water_y + 6,
            x + 8 + (i + 1) * (w - 16) / 8,
            water_y + 10,
        )
    c.drawPath(wave, stroke=1, fill=0)
    # voyageur canoe
    c.setLineWidth(1.15)
    canoe = c.beginPath()
    bx, by, bw = x + w * 0.48, water_y + 12, w * 0.44
    canoe.moveTo(bx, by + 8)
    canoe.curveTo(bx + 8, by - 2, bx + bw - 8, by - 2, bx + bw, by + 8)
    canoe.curveTo(bx + bw - 10, by + 16, bx + 10, by + 16, bx, by + 8)
    c.drawPath(canoe, stroke=1, fill=0)
    # paddlers as simple figures
    c.setLineWidth(0.8)
    for px in (bx + bw * 0.32, bx + bw * 0.62):
        c.circle(px, by + 22, 3.2, stroke=1, fill=0)
        c.line(px, by + 19, px, by + 12)
        c.line(px - 6, by + 16, px + 8, by + 10)
    c.restoreState()


def draw_landmark_greenhouse(c, x, y, w, h):
    c.saveState()
    c.setStrokeColorRGB(0.1, 0.1, 0.1)
    c.setLineWidth(1.15)
    ground = y + 10
    gx, gw, gh = x + w * 0.12, w * 0.76, h * 0.42
    # base walls
    c.rect(gx, ground, gw, gh, stroke=1, fill=0)
    # glass roof
    roof = c.beginPath()
    roof.moveTo(gx, ground + gh)
    roof.lineTo(gx + gw / 2, ground + gh + h * 0.28)
    roof.lineTo(gx + gw, ground + gh)
    roof.close()
    c.drawPath(roof, stroke=1, fill=0)
    # panes
    c.setLineWidth(0.55)
    cols, rows = 6, 3
    for i in range(1, cols):
        xx = gx + i * gw / cols
        c.line(xx, ground, xx, ground + gh)
    for j in range(1, rows):
        yy = ground + j * gh / rows
        c.line(gx, yy, gx + gw, yy)
    # roof panes
    peak_y = ground + gh + h * 0.28
    c.line(gx + gw / 2, ground + gh, gx + gw / 2, peak_y)
    c.line(gx + gw * 0.25, ground + gh + h * 0.14, gx + gw * 0.50, ground + gh)
    c.line(gx + gw * 0.75, ground + gh + h * 0.14, gx + gw * 0.50, ground + gh)
    # door
    c.setLineWidth(1.0)
    dw = gw * 0.16
    c.rect(gx + gw / 2 - dw / 2, ground, dw, gh * 0.62, stroke=1, fill=0)
    c.circle(gx + gw / 2 + dw * 0.28, ground + gh * 0.30, 1.4, stroke=1, fill=0)
    # plants inside
    c.setLineWidth(0.7)
    for px in (gx + gw * 0.18, gx + gw * 0.32, gx + gw * 0.68, gx + gw * 0.82):
        c.line(px, ground + 4, px, ground + gh * 0.28)
        c.ellipse(px - 6, ground + gh * 0.22, px + 6, ground + gh * 0.38, stroke=1, fill=0)
    # ridge vent
    c.rect(gx + gw / 2 - 8, peak_y - 4, 16, 6, stroke=1, fill=0)
    c.setLineWidth(0.8)
    c.line(x + 4, ground, x + w - 4, ground)
    c.restoreState()


LANDMARKS = {
    "eiffel": draw_landmark_eiffel,
    "arc": draw_landmark_arc,
    "chalet": draw_landmark_chalet,
    "canada": draw_landmark_canada,
    "greenhouse": draw_landmark_greenhouse,
}


def sq(x, y):
    return ("sq", x, y)


def tri(x, y, pointing="up"):
    return ("tri", x, y, pointing)


# Builds use edge-length units. Each step is a caption plus the full tile list so far.
BUILDS = [
    {
        "id": "eiffel",
        "name": "Eiffel Tower",
        "place": "Paris, France",
        "easy": {
            "level": "Easy",
            "age": "Age 4",
            "kid": "Luke",
            "goal": "Make a tall tower that grows narrower toward the sky.",
            "fact": "The Eiffel Tower was built for the 1889 World's Fair in Paris. Gustave Eiffel's iron tower was the tallest building in the world for 41 years.",
            "steps": [
                ("Lay three squares in a row. This is the wide foot of the tower.", [sq(0, 0), sq(1, 0), sq(2, 0)]),
                ("Stand one square on the middle square.", [sq(0, 0), sq(1, 0), sq(2, 0), sq(1, 1)]),
                ("Add one more square on top.", [sq(0, 0), sq(1, 0), sq(2, 0), sq(1, 1), sq(1, 2)]),
                ("Cap the tower with a triangle pointing up.", [sq(0, 0), sq(1, 0), sq(2, 0), sq(1, 1), sq(1, 2), tri(1, 3, "up")]),
            ],
        },
        "medium": {
            "level": "Medium",
            "age": "Age 6",
            "kid": "Ian",
            "goal": "Build two legs, an open arch, and a narrower top.",
            "fact": "Visitors can climb stairs to the first two floors, or ride elevators. On a clear day you can see far across Paris from the top.",
            "steps": [
                ("Make two feet: two squares on the left, two on the right, with a gap in the middle.", [sq(0, 0), sq(1, 0), sq(3, 0), sq(4, 0)]),
                ("Raise the outer legs by one square.", [sq(0, 0), sq(1, 0), sq(3, 0), sq(4, 0), sq(0, 1), sq(4, 1)]),
                ("Bridge the gap with three squares. Leave the arch open underneath.", [sq(0, 0), sq(1, 0), sq(3, 0), sq(4, 0), sq(0, 1), sq(4, 1), sq(1, 1), sq(2, 1), sq(3, 1)]),
                ("Stack two squares on the middle of the bridge for the upper tower.", [sq(0, 0), sq(1, 0), sq(3, 0), sq(4, 0), sq(0, 1), sq(4, 1), sq(1, 1), sq(2, 1), sq(3, 1), sq(1.5, 2), sq(1.5, 3)]),
                ("Finish with a triangle antenna.", [sq(0, 0), sq(1, 0), sq(3, 0), sq(4, 0), sq(0, 1), sq(4, 1), sq(1, 1), sq(2, 1), sq(3, 1), sq(1.5, 2), sq(1.5, 3), tri(1.5, 4, "up")]),
            ],
        },
        "challenge": {
            "level": "Challenge",
            "age": "Age 8",
            "kid": "Eliza",
            "goal": "Show four-leg width, two platforms, a taper, and a high antenna.",
            "fact": "The tower is made of about 18,000 iron pieces held by rivets. Engineers designed the open lattice so wind can pass through.",
            "steps": [
                ("Set four base squares with two gaps, like the tower's feet.", [sq(0, 0), sq(1.2, 0), sq(3.2, 0), sq(4.4, 0)]),
                ("Add the first platform: three squares across the legs.", [sq(0, 0), sq(1.2, 0), sq(3.2, 0), sq(4.4, 0), sq(0.6, 1), sq(2.2, 1), sq(3.8, 1)]),
                ("Place two triangles under the platform to hint at the great arches.", [sq(0, 0), sq(1.2, 0), sq(3.2, 0), sq(4.4, 0), sq(0.6, 1), sq(2.2, 1), sq(3.8, 1), tri(1.5, 0, "up"), tri(3.1, 0, "up")]),
                ("Build the second platform with two squares.", [sq(0, 0), sq(1.2, 0), sq(3.2, 0), sq(4.4, 0), sq(0.6, 1), sq(2.2, 1), sq(3.8, 1), tri(1.5, 0, "up"), tri(3.1, 0, "up"), sq(1.7, 2), sq(2.7, 2)]),
                ("Taper with two stacked squares.", [sq(0, 0), sq(1.2, 0), sq(3.2, 0), sq(4.4, 0), sq(0.6, 1), sq(2.2, 1), sq(3.8, 1), tri(1.5, 0, "up"), tri(3.1, 0, "up"), sq(1.7, 2), sq(2.7, 2), sq(2.2, 3), sq(2.2, 4)]),
                ("Add a triangle and one last square for the lantern.", [sq(0, 0), sq(1.2, 0), sq(3.2, 0), sq(4.4, 0), sq(0.6, 1), sq(2.2, 1), sq(3.8, 1), tri(1.5, 0, "up"), tri(3.1, 0, "up"), sq(1.7, 2), sq(2.7, 2), sq(2.2, 3), sq(2.2, 4), tri(2.2, 5, "up"), sq(2.2, 5 + TRI_H)]),
            ],
        },
    },
    {
        "id": "arc",
        "name": "Arc de Triomphe",
        "place": "Paris, France",
        "easy": {
            "level": "Easy",
            "age": "Age 4",
            "kid": "Luke",
            "goal": "Make two tall posts and a square in the gap, with a doorway in the middle.",
            "fact": "The Arc de Triomphe stands at the top of the Champs-Élysées. Napoleon ordered it in 1806, and it was finished in 1836.",
            "steps": [
                ("Stand two squares apart. These are the pillars.", [sq(0, 0), sq(2, 0)]),
                ("Raise each pillar by one more square.", [sq(0, 0), sq(0, 1), sq(2, 0), sq(2, 1)]),
                ("Slide one square into the gap at the top. Now the doorway can hold.", [sq(0, 0), sq(0, 1), sq(2, 0), sq(2, 1), sq(1, 1)]),
            ],
        },
        "medium": {
            "level": "Medium",
            "age": "Age 6",
            "kid": "Ian",
            "goal": "Build taller pillars, a strong lintel, and a small attic on top.",
            "fact": "Under the arch is the Tomb of the Unknown Soldier from the First World War. An eternal flame is rekindled there each evening.",
            "steps": [
                ("Build two pillars, each two squares tall.", [sq(0, 0), sq(0, 1), sq(2, 0), sq(2, 1)]),
                ("Bridge them with one square.", [sq(0, 0), sq(0, 1), sq(2, 0), sq(2, 1), sq(1, 2)]),
                ("Add a square attic centered on the lintel.", [sq(0, 0), sq(0, 1), sq(2, 0), sq(2, 1), sq(1, 2), sq(1, 3)]),
                ("Set a triangle on the attic like a quiet crown.", [sq(0, 0), sq(0, 1), sq(2, 0), sq(2, 1), sq(1, 2), sq(1, 3), tri(1, 4, "up")]),
            ],
        },
        "challenge": {
            "level": "Challenge",
            "age": "Age 8",
            "kid": "Eliza",
            "goal": "Make a wide monument with side openings, a thick top, and roof triangles.",
            "fact": "The great arch is about 50 meters tall. From the roof you can see twelve avenues spreading out like spokes of a wheel.",
            "steps": [
                ("Place four base squares in a row, leaving two door gaps.", [sq(0, 0), sq(1.15, 0), sq(3.15, 0), sq(4.3, 0)]),
                ("Raise the two outer pillars by one square.", [sq(0, 0), sq(1.15, 0), sq(3.15, 0), sq(4.3, 0), sq(0, 1), sq(4.3, 1)]),
                ("Raise the inner pillars too.", [sq(0, 0), sq(1.15, 0), sq(3.15, 0), sq(4.3, 0), sq(0, 1), sq(4.3, 1), sq(1.15, 1), sq(3.15, 1)]),
                ("Lay three squares as the heavy top.", [sq(0, 0), sq(1.15, 0), sq(3.15, 0), sq(4.3, 0), sq(0, 1), sq(4.3, 1), sq(1.15, 1), sq(3.15, 1), sq(0.7, 2), sq(2.15, 2), sq(3.6, 2)]),
                ("Add two attic squares.", [sq(0, 0), sq(1.15, 0), sq(3.15, 0), sq(4.3, 0), sq(0, 1), sq(4.3, 1), sq(1.15, 1), sq(3.15, 1), sq(0.7, 2), sq(2.15, 2), sq(3.6, 2), sq(1.4, 3), sq(2.9, 3)]),
                ("Finish the roofline with two triangles.", [sq(0, 0), sq(1.15, 0), sq(3.15, 0), sq(4.3, 0), sq(0, 1), sq(4.3, 1), sq(1.15, 1), sq(3.15, 1), sq(0.7, 2), sq(2.15, 2), sq(3.6, 2), sq(1.4, 3), sq(2.9, 3), tri(1.4, 4, "up"), tri(2.9, 4, "up")]),
            ],
        },
    },
    {
        "id": "chalet",
        "name": "Swiss Chalet",
        "place": "The Alps, Switzerland",
        "easy": {
            "level": "Easy",
            "age": "Age 4",
            "kid": "Luke",
            "goal": "Make a square house with a triangle roof.",
            "fact": "A Swiss chalet is a wooden mountain house. The roof hangs out wide so snow can slide off and not crush the walls.",
            "steps": [
                ("Stand one square. This is the house.", [sq(0, 0)]),
                ("Put a triangle on top, pointing up. This is the roof.", [sq(0, 0), tri(0, 1, "up")]),
                ("Optional: a plastic cow can stand beside the chalet.", [sq(0, 0), tri(0, 1, "up")]),
            ],
        },
        "medium": {
            "level": "Medium",
            "age": "Age 6",
            "kid": "Ian",
            "goal": "Build a wider chalet with two rooms and a two-triangle roof.",
            "fact": "Many chalets have balconies with carved railings. Families stack firewood under the eaves before winter.",
            "steps": [
                ("Set two squares side by side for the rooms.", [sq(0, 0), sq(1, 0)]),
                ("Add a triangle roof on the left square.", [sq(0, 0), sq(1, 0), tri(0, 1, "up")]),
                ("Add a matching triangle roof on the right square.", [sq(0, 0), sq(1, 0), tri(0, 1, "up"), tri(1, 1, "up")]),
                ("Set one square beside the house. This is the winter woodpile.", [sq(0, 0), sq(1, 0), tri(0, 1, "up"), tri(1, 1, "up"), sq(2, 0)]),
            ],
        },
        "challenge": {
            "level": "Challenge",
            "age": "Age 8",
            "kid": "Eliza",
            "goal": "Build two stories, a balcony rail of triangles, and a wide roof.",
            "fact": "Alpine chalets often have thick stone lower walls and timber upper floors. Deep eaves shade the balcony in summer.",
            "steps": [
                ("Lay three squares as the ground floor.", [sq(0, 0), sq(1, 0), sq(2, 0)]),
                ("Add three squares for the upper floor.", [sq(0, 0), sq(1, 0), sq(2, 0), sq(0, 1), sq(1, 1), sq(2, 1)]),
                ("Stand two triangles on the ground beside the house as porch posts.", [sq(0, 0), sq(1, 0), sq(2, 0), sq(0, 1), sq(1, 1), sq(2, 1), tri(-1.05, 0, "up"), tri(3.05, 0, "up")]),
                ("Roof the left and right rooms with triangles.", [sq(0, 0), sq(1, 0), sq(2, 0), sq(0, 1), sq(1, 1), sq(2, 1), tri(-1.05, 0, "up"), tri(3.05, 0, "up"), tri(0, 2, "up"), tri(2, 2, "up")]),
                ("Raise the center roof higher with one more square and a triangle peak.", [sq(0, 0), sq(1, 0), sq(2, 0), sq(0, 1), sq(1, 1), sq(2, 1), tri(-1.05, 0, "up"), tri(3.05, 0, "up"), tri(0, 2, "up"), tri(2, 2, "up"), sq(1, 2), tri(1, 3, "up")]),
            ],
        },
    },
    {
        "id": "canada",
        "name": "Log Cabin and Voyageur Canoe",
        "place": "Canada",
        "easy": {
            "level": "Easy",
            "age": "Age 4",
            "kid": "Luke",
            "goal": "Build a little cabin, then a canoe from a square and two triangles.",
            "fact": "Voyageurs paddled long canoes on Canadian rivers to carry furs. A cabin of logs kept families warm through the northern winter.",
            "steps": [
                ("Make the cabin: one square with a triangle roof.", [sq(0, 0), tri(0, 1, "up")]),
                ("Start the canoe: lay one triangle pointing right, then a square for the middle.", [sq(0, 0), tri(0, 1, "up"), tri(2.2, 0, "right"), sq(2.2 + TRI_H, 0)]),
                ("Add a triangle pointing left so the canoe has two ends.", [sq(0, 0), tri(0, 1, "up"), tri(2.2, 0, "right"), sq(2.2 + TRI_H, 0), tri(3.2 + TRI_H, 0, "left")]),
            ],
        },
        "medium": {
            "level": "Medium",
            "age": "Age 6",
            "kid": "Ian",
            "goal": "Build a two-room cabin and a longer canoe that can hold animal passengers.",
            "fact": "Birchbark canoes were light enough to carry around waterfalls. Voyageurs called that a portage.",
            "steps": [
                ("Set two squares for the cabin walls.", [sq(0, 0), sq(1, 0)]),
                ("Roof both rooms with triangles.", [sq(0, 0), sq(1, 0), tri(0, 1, "up"), tri(1, 1, "up")]),
                ("Begin the canoe with a square in the middle.", [sq(0, 0), sq(1, 0), tri(0, 1, "up"), tri(1, 1, "up"), sq(3, 0)]),
                ("Add a triangle bow and a triangle stern.", [sq(0, 0), sq(1, 0), tri(0, 1, "up"), tri(1, 1, "up"), sq(3, 0), tri(3 - TRI_H, 0, "right"), tri(4, 0, "left")]),
                ("Optional: sit a plastic animal in the canoe.", [sq(0, 0), sq(1, 0), tri(0, 1, "up"), tri(1, 1, "up"), sq(3, 0), tri(3 - TRI_H, 0, "right"), tri(4, 0, "left")]),
            ],
        },
        "challenge": {
            "level": "Challenge",
            "age": "Age 8",
            "kid": "Eliza",
            "goal": "Raise a loft cabin with a chimney, and build a four-part canoe.",
            "fact": "French-Canadian voyageurs sang paddling songs to keep time. A north canoe could carry a heavy load of fur packs and still ride low in the water.",
            "steps": [
                ("Build a cabin two squares wide and two squares tall.", [sq(0, 0), sq(1, 0), sq(0, 1), sq(1, 1)]),
                ("Add two roof triangles.", [sq(0, 0), sq(1, 0), sq(0, 1), sq(1, 1), tri(0, 2, "up"), tri(1, 2, "up")]),
                ("Stand one square beside the cabin as a chimney stack.", [sq(0, 0), sq(1, 0), sq(0, 1), sq(1, 1), tri(0, 2, "up"), tri(1, 2, "up"), sq(2, 0)]),
                ("Lay two squares for the canoe hull.", [sq(0, 0), sq(1, 0), sq(0, 1), sq(1, 1), tri(0, 2, "up"), tri(1, 2, "up"), sq(2, 0), sq(3.4, 0), sq(4.4, 0)]),
                ("Point a triangle at each end of the canoe.", [sq(0, 0), sq(1, 0), sq(0, 1), sq(1, 1), tri(0, 2, "up"), tri(1, 2, "up"), sq(2, 0), sq(3.4, 0), sq(4.4, 0), tri(3.4 - TRI_H, 0, "right"), tri(5.4, 0, "left")]),
                ("Add two triangles as paddles or seats inside the hull line.", [sq(0, 0), sq(1, 0), sq(0, 1), sq(1, 1), tri(0, 2, "up"), tri(1, 2, "up"), sq(2, 0), sq(3.4, 0), sq(4.4, 0), tri(3.4 - TRI_H, 0, "right"), tri(5.4, 0, "left"), tri(3.4, 1, "down"), tri(4.4, 1, "down")]),
            ],
        },
    },
    {
        "id": "greenhouse",
        "name": "Greenhouse",
        "place": "A garden anywhere",
        "easy": {
            "level": "Easy",
            "age": "Age 4",
            "kid": "Luke",
            "goal": "Make a little glass house with a triangle roof.",
            "fact": "A greenhouse has clear walls and a roof. Sunlight comes in, and the house holds the warmth so plants can grow even when the air outside is cool.",
            "steps": [
                ("Stand one square. This is the plant room.", [sq(0, 0)]),
                ("Put a triangle roof on top.", [sq(0, 0), tri(0, 1, "up")]),
                ("Optional: tuck a plastic animal or a drawn seed pot inside.", [sq(0, 0), tri(0, 1, "up")]),
            ],
        },
        "medium": {
            "level": "Medium",
            "age": "Age 6",
            "kid": "Ian",
            "goal": "Build a longer greenhouse with two rooms and two roof panes.",
            "fact": "Gardeners open vents on warm days so plants do not get too hot. In January a greenhouse can still shelter seedlings.",
            "steps": [
                ("Set two squares side by side.", [sq(0, 0), sq(1, 0)]),
                ("Roof the left room with a triangle.", [sq(0, 0), sq(1, 0), tri(0, 1, "up")]),
                ("Roof the right room with a triangle.", [sq(0, 0), sq(1, 0), tri(0, 1, "up"), tri(1, 1, "up")]),
                ("Add a square doorstep in front.", [sq(0, 0), sq(1, 0), tri(0, 1, "up"), tri(1, 1, "up"), sq(0.5, -1)]),
            ],
        },
        "challenge": {
            "level": "Challenge",
            "age": "Age 8",
            "kid": "Eliza",
            "goal": "Build a three-bay greenhouse with a door gap, roof peaks, and a vent triangle.",
            "fact": "Some greenhouses use a peaked roof so rain runs off and light reaches the plants from both sides. Seed trays sit on benches inside.",
            "steps": [
                ("Place two wall squares with a door gap between them.", [sq(0, 0), sq(2, 0)]),
                ("Add a second story on each wall.", [sq(0, 0), sq(2, 0), sq(0, 1), sq(2, 1)]),
                ("Slide one square into the top of the door gap as a lintel.", [sq(0, 0), sq(2, 0), sq(0, 1), sq(2, 1), sq(1, 1)]),
                ("Roof each side with a triangle.", [sq(0, 0), sq(2, 0), sq(0, 1), sq(2, 1), sq(1, 1), tri(0, 2, "up"), tri(2, 2, "up")]),
                ("Set a square and a triangle on the lintel as a roof vent.", [sq(0, 0), sq(2, 0), sq(0, 1), sq(2, 1), sq(1, 1), tri(0, 2, "up"), tri(2, 2, "up"), sq(1, 2), tri(1, 3, "up")]),
                ("Add two squares beside the greenhouse as potting benches.", [sq(0, 0), sq(2, 0), sq(0, 1), sq(2, 1), sq(1, 1), tri(0, 2, "up"), tri(2, 2, "up"), sq(1, 2), tri(1, 3, "up"), sq(-1.1, 0), sq(3.1, 0)]),
            ],
        },
    },
]


def page_cover(c):
    header_bar(c, "January  ·  Month 5")
    y = PAGE_H - 64
    c.setFont("Fraunces-Bold", 22)
    c.drawString(MARGIN, y, "Magnet-Tile Architecture")
    y -= 26
    c.drawString(MARGIN, y, "Challenge Cards")
    y -= 20
    c.setFont("Nunito", 11)
    y -= draw_wrapped(
        c,
        "Build five landmarks with ordinary square and triangle magnet tiles. Each card shows the real building, a numbered tile sequence, a tile count, and one true fact.",
        MARGIN,
        y,
        "Nunito",
        11,
        PAGE_W - 2 * MARGIN,
        14,
    )
    y -= 16

    # five tiny landmarks
    box_w = (PAGE_W - 2 * MARGIN - 16) / 5
    labels = [
        ("eiffel", "Eiffel Tower"),
        ("arc", "Arc de Triomphe"),
        ("chalet", "Swiss chalet"),
        ("canada", "Cabin & canoe"),
        ("greenhouse", "Greenhouse"),
    ]
    for i, (key, label) in enumerate(labels):
        x = MARGIN + i * (box_w + 4)
        rounded_box(c, x, y - 92, box_w, 92, 5)
        LANDMARKS[key](c, x + 4, y - 78, box_w - 8, 68)
        c.setFont("Nunito", 7)
        c.drawCentredString(x + box_w / 2, y - 88, label)
    y -= 112

    c.setFont("Fraunces-Bold", 13)
    c.drawString(MARGIN, y, "How to use the cards")
    y -= 16
    bullets = [
        "Print the pages. Cut is not required: each card is one full page, easy to hold while building.",
        "Choose Easy (about age 4), Medium (about age 6), or Challenge (about age 8). Younger builders may watch and hand tiles.",
        "Use only square and triangle magnet tiles. Plastic animals are optional visitors, cows, paddlers, or greenhouse helpers.",
        "Follow the numbered pictures. Darker, thicker outlines mark the tiles added on that step.",
        "Count the tiles when the build is done. The card lists squares, triangles, and the total.",
        "Read the fun fact aloud. Then try the next level, or invent a garden, a flag, or a second tower.",
        "Adult note: magnet tiles are small. Keep loose tiles away from children who still mouth toys.",
    ]
    for b in bullets:
        c.setFont("Nunito-Bold", 10)
        c.drawString(MARGIN, y, "•")
        used = draw_wrapped(c, b, MARGIN + 12, y, "Nunito", 10, PAGE_W - 2 * MARGIN - 12, 13)
        y -= used + 5

    y -= 10
    box_h = 88
    rounded_box(c, MARGIN, y - box_h, PAGE_W - 2 * MARGIN, box_h, 6)
    c.setFont("Fraunces-Bold", 12)
    c.drawString(MARGIN + 12, y - 20, "What you need")
    draw_wrapped(
        c,
        "Square magnet tiles, triangle magnet tiles, a clear floor or table, and the cards. No scissors, glue, or pencil work is required. Luke can build from the pictures. Ian can read the short step lines with a helper. Eliza can read the cards and coach.",
        MARGIN + 12,
        y - 38,
        "Nunito",
        10,
        PAGE_W - 2 * MARGIN - 24,
        13,
    )
    footer(c, 1, TOTAL, "Challenge cards")
    c.showPage()


def fit_build(c, tiles, x, y, w, h, highlight_from=None, numbers=None):
    minx, miny, maxx, maxy = tile_extent(tiles, 1)
    bw, bh = max(maxx - minx, 0.8), max(maxy - miny, 0.8)
    s = min((w - 8) / bw, (h - 8) / bh, 28)
    ox = x + (w - bw * s) / 2 - minx * s
    oy = y + (h - bh * s) / 2 - miny * s
    draw_build(c, tiles, ox, oy, s, highlight_from=highlight_from, numbers=numbers)
    return s


def page_card(c, page, landmark, level_key):
    level = landmark[level_key]
    header_bar(c, f"January  ·  {level['level']}  ·  {level['age']}")
    y = PAGE_H - 56
    c.setFont("Fraunces-Bold", 18)
    c.drawString(MARGIN, y, landmark["name"])
    c.setFont("Nunito", 10)
    c.setFillColorRGB(0.25, 0.25, 0.25)
    c.drawRightString(PAGE_W - MARGIN, y + 2, landmark["place"])
    c.setFillColorRGB(0, 0, 0)
    y -= 16
    c.setFont("Nunito", 10)
    y -= draw_wrapped(c, level["goal"], MARGIN, y, "Nunito", 10, PAGE_W - 2 * MARGIN, 13)
    y -= 8

    # landmark + finished build
    left_w = 250
    box_h = 168
    rounded_box(c, MARGIN, y - box_h, left_w, box_h, 6)
    c.setFont("Nunito-Bold", 8)
    c.drawString(MARGIN + 8, y - 12, "THE REAL LANDMARK")
    LANDMARKS[landmark["id"]](c, MARGIN + 8, y - box_h + 8, left_w - 16, box_h - 28)

    right_x = MARGIN + left_w + 10
    right_w = PAGE_W - MARGIN - right_x
    rounded_box(c, right_x, y - box_h, right_w, box_h, 6)
    c.setFont("Nunito-Bold", 8)
    c.drawString(right_x + 8, y - 12, "FINISHED TILE BUILD")
    final_tiles = level["steps"][-1][1]
    fit_build(c, final_tiles, right_x + 6, y - box_h + 22, right_w - 12, box_h - 40)
    squares, triangles, total = tile_counts(final_tiles)
    c.setFont("Nunito", 8)
    c.drawCentredString(
        right_x + right_w / 2,
        y - box_h + 8,
        f"{squares} squares  ·  {triangles} triangles  ·  {total} tiles",
    )
    y -= box_h + 14

    c.setFont("Fraunces-Bold", 12)
    c.drawString(MARGIN, y, "Build it, step by step")
    y -= 8

    steps = level["steps"]
    n = len(steps)
    cols = 3 if n > 4 else n
    rows = math.ceil(n / cols)
    gap = 8
    grid_top = y
    grid_bottom = 118
    grid_h = grid_top - grid_bottom
    cell_w = (PAGE_W - 2 * MARGIN - gap * (cols - 1)) / cols
    cell_h = (grid_h - gap * (rows - 1)) / rows

    prev_len = 0
    for i, (caption, tiles) in enumerate(steps):
        col = i % cols
        row = i // cols
        x = MARGIN + col * (cell_w + gap)
        top = grid_top - row * (cell_h + gap)
        rounded_box(c, x, top - cell_h, cell_w, cell_h, 5)
        c.setFillColorRGB(0.1, 0.1, 0.1)
        c.circle(x + 12, top - 12, 8, stroke=0, fill=1)
        c.setFillColorRGB(1, 1, 1)
        c.setFont("Nunito-Bold", 9)
        c.drawCentredString(x + 12, top - 15, str(i + 1))
        c.setFillColorRGB(0, 0, 0)
        caption_h = 28
        fit_build(
            c,
            tiles,
            x + 4,
            top - cell_h + caption_h,
            cell_w - 8,
            cell_h - caption_h - 18,
            highlight_from=prev_len,
        )
        draw_wrapped(c, caption, x + 6, top - cell_h + caption_h - 10, "Nunito", 7.2, cell_w - 12, 9)
        prev_len = len(tiles)

    # fun fact
    rounded_box(c, MARGIN, 40, PAGE_W - 2 * MARGIN, 70, 6)
    c.setFont("Fraunces-Bold", 10)
    c.drawString(MARGIN + 10, 94, "Fun fact")
    draw_wrapped(c, level["fact"], MARGIN + 10, 80, "Nunito", 9, PAGE_W - 2 * MARGIN - 20, 11.5)
    footer(c, page, TOTAL, f"{landmark['name']} · {level['level']}")
    c.showPage()


def page_inventory(c):
    header_bar(c, "January  ·  Family")
    y = PAGE_H - 60
    c.setFont("Fraunces-Bold", 18)
    c.drawString(MARGIN, y, "Tile count and try-again sheet")
    y -= 18
    y -= draw_wrapped(
        c,
        "After each build, count the tiles. Then try one change: taller, wider, a door, or a plastic-animal visitor. No writing is required for Luke; a helper can tally.",
        MARGIN,
        y,
        "Nunito",
        10,
        PAGE_W - 2 * MARGIN,
        13,
    )
    y -= 16

    headers = ["Build", "Level", "Squares", "Triangles", "Total", "We built it"]
    rows = []
    for landmark in BUILDS:
        for key in ("easy", "medium", "challenge"):
            tiles = landmark[key]["steps"][-1][1]
            sq_n, tri_n, tot = tile_counts(tiles)
            rows.append(
                [
                    landmark["name"].replace(" and Voyageur Canoe", " & canoe"),
                    landmark[key]["level"],
                    str(sq_n),
                    str(tri_n),
                    str(tot),
                    "☐",
                ]
            )

    col_w = [168, 70, 62, 70, 50, 70]
    row_h = 22
    x0 = MARGIN
    c.setFont("Nunito-Bold", 8)
    x = x0
    for i, htxt in enumerate(headers):
        c.drawString(x + 4, y, htxt)
        x += col_w[i]
    y -= 6
    c.setStrokeColorRGB(0.4, 0.4, 0.4)
    c.line(MARGIN, y, PAGE_W - MARGIN, y)
    y -= 16
    c.setFont("Nunito", 8.5)
    for r_i, row in enumerate(rows):
        x = x0
        if r_i % 2 == 0:
            c.setFillColorRGB(0.96, 0.96, 0.96)
            c.rect(MARGIN, y - 6, PAGE_W - 2 * MARGIN, row_h, stroke=0, fill=1)
            c.setFillColorRGB(0, 0, 0)
        for i, cell in enumerate(row):
            c.drawString(x + 4, y, cell)
            x += col_w[i]
        y -= row_h

    y -= 10
    c.setFont("Fraunces-Bold", 12)
    c.drawString(MARGIN, y, "Talk about the buildings")
    y -= 16
    prompts = [
        "Which landmark is the tallest in real life? Which tile build felt tallest?",
        "Where did you need a triangle instead of a square? Why?",
        "The Eiffel Tower and the Arc de Triomphe are both in Paris. How are their shapes different?",
        "A chalet roof and a greenhouse roof both shed weather. What is each roof for?",
        "If you added a plastic animal, what job did it have: visitor, cow, paddler, or gardener?",
    ]
    for p in prompts:
        c.setFont("Nunito-Bold", 10)
        c.drawString(MARGIN, y, "•")
        used = draw_wrapped(c, p, MARGIN + 12, y, "Nunito", 10, PAGE_W - 2 * MARGIN - 12, 13)
        y -= used + 6

    footer(c, TOTAL, TOTAL, "Tile count")
    c.showPage()


def build():
    os.makedirs(os.path.dirname(OUT_PDF), exist_ok=True)
    c = canvas.Canvas(OUT_PDF, pagesize=(PAGE_W, PAGE_H))
    c.setTitle("Magnet-Tile Architecture Challenge Cards")
    c.setAuthor("Stewart Homeschooling Resources")
    page_cover(c)
    page = 2
    for landmark in BUILDS:
        for key in ("easy", "medium", "challenge"):
            page_card(c, page, landmark, key)
            page += 1
    page_inventory(c)
    c.save()
    print(OUT_PDF, "pages", TOTAL)


if __name__ == "__main__":
    build()
