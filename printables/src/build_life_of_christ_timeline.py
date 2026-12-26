#!/usr/bin/env python3
"""Build the Life of Jesus Christ scripture timeline printable.

Stewart Homeschooling Resources. Black-and-white, ink-light, US Letter.
"""
from __future__ import annotations

import os
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import letter

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
FONT_DIR = os.path.join(ROOT, "printables", "fonts")
OUT_PDF = os.path.join(ROOT, "printables", "life-of-jesus-christ-timeline.pdf")

PAGE_W, PAGE_H = letter
MARGIN = 36

pdfmetrics.registerFont(TTFont("Nunito", os.path.join(FONT_DIR, "Nunito-Regular.ttf")))
pdfmetrics.registerFont(TTFont("Nunito-Bold", os.path.join(FONT_DIR, "Nunito-Bold.ttf")))
pdfmetrics.registerFont(TTFont("Fraunces", os.path.join(FONT_DIR, "Fraunces-Regular.ttf")))
pdfmetrics.registerFont(TTFont("Fraunces-Bold", os.path.join(FONT_DIR, "Fraunces-Bold.ttf")))
pdfmetrics.registerFont(TTFont("IMFell", os.path.join(FONT_DIR, "IMFell.ttf")))

EVENTS = [
    {
        "n": 1,
        "stage": "Birth and childhood",
        "title": "Gabriel visits Mary",
        "short": "An angel tells Mary she will be the mother of Jesus.",
        "desc": "The angel Gabriel tells Mary she will be the mother of the Son of God.",
        "ref": "Luke 1:26–38",
        "young": False,
        "luke": False,
        "draw": "gabriel",
    },
    {
        "n": 2,
        "stage": "Birth and childhood",
        "title": "A night with no darkness",
        "short": "In the Americas, the night stays as light as day.",
        "desc": "The night before Jesus is born, there is no darkness in the Americas.",
        "ref": "3 Nephi 1:13–21",
        "young": False,
        "luke": False,
        "draw": "night",
    },
    {
        "n": 3,
        "stage": "Birth and childhood",
        "title": "Jesus is born in Bethlehem",
        "short": "Baby Jesus is laid in a manger.",
        "desc": "Mary brings forth her firstborn son and lays him in a manger.",
        "ref": "Luke 2:1–7",
        "young": True,
        "luke": True,
        "draw": "manger",
    },
    {
        "n": 4,
        "stage": "Birth and childhood",
        "title": "Shepherds hear the angels",
        "short": "Angels tell shepherds that the Savior is born.",
        "desc": "Angels announce the Savior’s birth, and the shepherds go to Bethlehem.",
        "ref": "Luke 2:8–20",
        "young": True,
        "luke": False,
        "draw": "shepherds",
    },
    {
        "n": 5,
        "stage": "Birth and childhood",
        "title": "Wise men visit the young child",
        "short": "Wise men follow a star and bring gifts.",
        "desc": "Wise men find the young child with Mary and worship him with gifts.",
        "ref": "Matthew 2:1–12",
        "young": False,
        "luke": False,
        "draw": "wisemen",
    },
    {
        "n": 6,
        "stage": "Birth and childhood",
        "title": "Boy Jesus in the temple",
        "short": "At twelve, Jesus teaches in the temple.",
        "desc": "Mary and Joseph find twelve-year-old Jesus in the temple, teaching.",
        "ref": "Luke 2:41–52",
        "young": False,
        "luke": False,
        "draw": "templeboy",
    },
    {
        "n": 7,
        "stage": "Beginning of ministry",
        "title": "Jesus is baptized",
        "short": "John baptizes Jesus in the Jordan River.",
        "desc": "John baptizes Jesus, and the Father says, “This is my beloved Son.”",
        "ref": "Matthew 3:13–17",
        "young": True,
        "luke": True,
        "draw": "baptism",
    },
    {
        "n": 8,
        "stage": "Beginning of ministry",
        "title": "Jesus is tempted",
        "short": "Jesus fasts and chooses to obey Heavenly Father.",
        "desc": "After forty days of fasting, Jesus refuses Satan and chooses to worship God.",
        "ref": "Matthew 4:1–11",
        "young": False,
        "luke": False,
        "draw": "tempted",
    },
    {
        "n": 9,
        "stage": "Ministry",
        "title": "Jesus calms the storm",
        "short": "Jesus says, “Peace, be still.”",
        "desc": "Jesus rebukes the wind and the sea, and there is a great calm.",
        "ref": "Mark 4:35–41",
        "young": False,
        "luke": False,
        "draw": "storm",
    },
    {
        "n": 10,
        "stage": "Ministry",
        "title": "Jesus feeds the five thousand",
        "short": "Five loaves and two fishes feed a multitude.",
        "desc": "Jesus blesses five loaves and two fishes, and the multitude is filled.",
        "ref": "Matthew 14:13–21",
        "young": True,
        "luke": False,
        "draw": "loaves",
    },
    {
        "n": 11,
        "stage": "Ministry",
        "title": "Jesus blesses the children",
        "short": "Jesus takes the children in his arms.",
        "desc": "Jesus says, “Suffer the little children to come unto me,” and blesses them.",
        "ref": "Mark 10:13–16",
        "young": True,
        "luke": True,
        "draw": "children",
    },
    {
        "n": 12,
        "stage": "Ministry",
        "title": "Jesus raises Lazarus",
        "short": "Jesus calls Lazarus out of the grave.",
        "desc": "Jesus cries, “Lazarus, come forth,” and Lazarus comes out of the grave.",
        "ref": "John 11:38–44",
        "young": False,
        "luke": False,
        "draw": "lazarus",
    },
    {
        "n": 13,
        "stage": "Holy Week",
        "title": "Jesus rides into Jerusalem",
        "short": "People wave branches and cry, “Hosanna.”",
        "desc": "Jesus rides into Jerusalem, and the people cry, “Hosanna to the Son of David.”",
        "ref": "Matthew 21:1–11",
        "young": False,
        "luke": False,
        "draw": "jerusalem",
    },
    {
        "n": 14,
        "stage": "Holy Week",
        "title": "The Last Supper",
        "short": "Jesus blesses bread and the cup with his Apostles.",
        "desc": "Jesus institutes the sacrament: “This do in remembrance of me.”",
        "ref": "Luke 22:14–20",
        "young": False,
        "luke": False,
        "draw": "supper",
    },
    {
        "n": 15,
        "stage": "Holy Week",
        "title": "Jesus prays in Gethsemane",
        "short": "Jesus prays and suffers for our sins.",
        "desc": "In Gethsemane Jesus prays, “Not my will, but thine, be done.”",
        "ref": "Matthew 26:36–46; Luke 22:41–44",
        "young": False,
        "luke": False,
        "draw": "gethsemane",
    },
    {
        "n": 16,
        "stage": "Holy Week",
        "title": "Jesus is crucified",
        "short": "Jesus gives his life on the cross.",
        "desc": "Jesus is crucified at Calvary and says, “Father, forgive them.”",
        "ref": "Luke 23:33–46",
        "young": True,
        "luke": True,
        "draw": "cross",
    },
    {
        "n": 17,
        "stage": "Holy Week",
        "title": "Signs of his death in the Americas",
        "short": "Storms, then three days of darkness.",
        "desc": "At Jesus’ death, the Americas have great destruction, then three days of darkness.",
        "ref": "3 Nephi 8:5–23",
        "young": False,
        "luke": False,
        "draw": "darkness",
    },
    {
        "n": 18,
        "stage": "Resurrection",
        "title": "Jesus is resurrected",
        "short": "The tomb is empty. Jesus is risen.",
        "desc": "Angels say, “He is not here, but is risen.” The tomb is empty.",
        "ref": "Luke 24:1–8",
        "young": True,
        "luke": True,
        "draw": "tomb",
    },
    {
        "n": 19,
        "stage": "Later appearances",
        "title": "Jesus ascends into heaven",
        "short": "Jesus is taken up, and a cloud receives him.",
        "desc": "After ministering to his Apostles, Jesus is taken up into heaven.",
        "ref": "Acts 1:9–11",
        "young": False,
        "luke": False,
        "draw": "ascend",
    },
    {
        "n": 20,
        "stage": "Later appearances",
        "title": "Jesus visits the people at Bountiful",
        "short": "The risen Jesus comes down among the Nephites.",
        "desc": "After his Ascension, Jesus appears at the temple in Bountiful and blesses the people.",
        "ref": "3 Nephi 11:8–17; 3 Nephi 17:21",
        "young": True,
        "luke": True,
        "draw": "bountiful",
    },
]

STAGES = [
    "Birth and childhood",
    "Beginning of ministry",
    "Ministry",
    "Holy Week",
    "Resurrection",
    "Later appearances",
]


def wrap_text(c, text, font, size, max_w):
    words = text.split()
    lines, cur = [], ""
    for w in words:
        trial = w if not cur else cur + " " + w
        if c.stringWidth(trial, font, size) <= max_w:
            cur = trial
        else:
            if cur:
                lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def draw_wrapped(c, text, x, y, font, size, max_w, leading=None, align="left"):
    leading = leading or size + 3
    lines = wrap_text(c, text, font, size, max_w)
    c.setFont(font, size)
    for i, line in enumerate(lines):
        yy = y - i * leading
        if align == "center":
            c.drawCentredString(x, yy, line)
        else:
            c.drawString(x, yy, line)
    return len(lines) * leading


def footer(c, page, total, label):
    c.setStrokeColorRGB(0, 0, 0)
    c.setLineWidth(0.4)
    c.line(MARGIN, 28, PAGE_W - MARGIN, 28)
    c.setFont("Nunito", 8)
    c.drawString(MARGIN, 16, "Stewart Homeschooling Resources")
    c.drawRightString(PAGE_W - MARGIN, 16, f"{label}  ·  {page} / {total}")


def header_bar(c, kicker, title):
    c.setFillColorRGB(0, 0, 0)
    c.setFont("Nunito", 9)
    c.drawString(MARGIN, PAGE_H - 32, kicker)
    c.setFont("Fraunces-Bold", 18)
    c.drawString(MARGIN, PAGE_H - 54, title)
    c.setLineWidth(0.8)
    c.line(MARGIN, PAGE_H - 62, PAGE_W - MARGIN, PAGE_H - 62)


# ---------- simple line drawings ----------
def stroke(c, w=1.4):
    c.setStrokeColorRGB(0, 0, 0)
    c.setFillColorRGB(0, 0, 0)
    c.setLineWidth(w)
    c.setLineCap(1)
    c.setLineJoin(1)


def person(c, x, y, s=1.0, arms="down"):
    stroke(c, max(1.2, 1.35 * s))
    c.circle(x, y + 22 * s, 6.2 * s, stroke=1, fill=0)
    c.line(x, y + 15.6 * s, x, y + 3 * s)
    if arms == "up":
        c.line(x, y + 12 * s, x - 9 * s, y + 20 * s)
        c.line(x, y + 12 * s, x + 9 * s, y + 20 * s)
    elif arms == "out":
        c.line(x, y + 12 * s, x - 11 * s, y + 9 * s)
        c.line(x, y + 12 * s, x + 11 * s, y + 9 * s)
    elif arms == "pray":
        c.line(x, y + 12 * s, x - 4 * s, y + 16 * s)
        c.line(x, y + 12 * s, x + 4 * s, y + 16 * s)
    else:
        c.line(x, y + 12 * s, x - 8 * s, y + 5 * s)
        c.line(x, y + 12 * s, x + 8 * s, y + 5 * s)
    c.line(x, y + 3 * s, x - 6 * s, y - 10 * s)
    c.line(x, y + 3 * s, x + 6 * s, y - 10 * s)


def wings(c, x, y, s=1.0):
    stroke(c, 1.3 * s)
    p = c.beginPath()
    p.moveTo(x - 4 * s, y + 4 * s)
    p.lineTo(x - 22 * s, y + 12 * s)
    p.lineTo(x - 18 * s, y - 2 * s)
    p.lineTo(x - 4 * s, y - 2 * s)
    c.drawPath(p, stroke=1, fill=0)
    p = c.beginPath()
    p.moveTo(x + 4 * s, y + 4 * s)
    p.lineTo(x + 22 * s, y + 12 * s)
    p.lineTo(x + 18 * s, y - 2 * s)
    p.lineTo(x + 4 * s, y - 2 * s)
    c.drawPath(p, stroke=1, fill=0)


def sheep(c, x, y, s=1.0):
    stroke(c, 1.2 * s)
    c.ellipse(x - 8 * s, y - 4 * s, x + 8 * s, y + 5 * s, stroke=1, fill=0)
    c.circle(x + 8 * s, y + 2 * s, 3.2 * s, stroke=1, fill=0)
    c.line(x - 5 * s, y - 4 * s, x - 5 * s, y - 9 * s)
    c.line(x + 4 * s, y - 4 * s, x + 4 * s, y - 9 * s)


def star(c, x, y, r=8):
    stroke(c, 1.2)
    p = c.beginPath()
    import math
    for i in range(10):
        ang = math.radians(-90 + i * 36)
        rad = r if i % 2 == 0 else r * 0.4
        px, py = x + rad * math.cos(ang), y + rad * math.sin(ang)
        if i == 0:
            p.moveTo(px, py)
        else:
            p.lineTo(px, py)
    p.close()
    c.drawPath(p, stroke=1, fill=0)


def draw_scene(c, kind, cx, cy, scale=1.0):
    c.saveState()
    c.translate(cx, cy)
    c.scale(scale, scale)
    stroke(c, 1.4)
    if kind == "gabriel":
        person(c, -22, -12, 1.15)
        person(c, 16, -10, 1.15, "out")
        wings(c, 16, 10, 1.0)
        c.circle(16, 30, 7, stroke=1, fill=0)
    elif kind == "night":
        c.circle(0, 16, 14, stroke=1, fill=0)
        import math
        for i in range(8):
            a = math.radians(i * 45)
            c.line(18 * math.cos(a), 16 + 18 * math.sin(a), 24 * math.cos(a), 16 + 24 * math.sin(a))
        star(c, -28, 28, 4)
        star(c, 28, 26, 4)
        c.line(-36, -20, 36, -20)
        person(c, -16, -18, 0.75, "up")
        person(c, 16, -18, 0.75, "up")
    elif kind == "manger":
        star(c, 0, 32, 8)
        c.line(-32, 8, 0, 26)
        c.line(32, 8, 0, 26)
        c.line(-28, 8, -28, -18)
        c.line(28, 8, 28, -18)
        c.line(-32, -18, 32, -18)
        c.line(-16, -18, -12, -6)
        c.line(16, -18, 12, -6)
        c.line(-12, -6, 12, -6)
        c.circle(0, 0, 5, stroke=1, fill=0)
        c.line(-8, -3, 8, -3)
        person(c, -22, -16, 0.7)
        person(c, 22, -16, 0.7)
    elif kind == "shepherds":
        star(c, 22, 28, 6)
        person(c, 24, 8, 0.7, "out")
        wings(c, 24, 18, 0.55)
        person(c, -18, -8, 1.05)
        c.line(-8, 8, -4, 22)
        sheep(c, -28, -16, 0.9)
        sheep(c, 8, -18, 0.8)
        c.line(-36, -22, 36, -22)
    elif kind == "wisemen":
        star(c, 0, 30, 7)
        c.line(-30, 6, 0, 22)
        c.line(30, 6, 0, 22)
        c.line(-26, 6, -26, -18)
        c.line(26, 6, 26, -18)
        c.line(-30, -18, 30, -18)
        person(c, -16, -16, 0.75)
        person(c, 0, -16, 0.8)
        person(c, 16, -16, 0.75)
        c.rect(-20, -22, 8, 6, stroke=1, fill=0)
        c.rect(12, -22, 8, 6, stroke=1, fill=0)
    elif kind == "templeboy":
        c.line(-32, -20, 32, -20)
        c.line(-26, -20, -26, 8)
        c.line(-10, -20, -10, 8)
        c.line(10, -20, 10, 8)
        c.line(26, -20, 26, 8)
        c.line(-32, 8, 0, 26)
        c.line(32, 8, 0, 26)
        person(c, 0, -16, 0.8)
        person(c, -18, -18, 0.6)
        person(c, 18, -18, 0.6)
    elif kind == "baptism":
        p = c.beginPath()
        p.moveTo(-36, -8)
        p.curveTo(-18, -2, -8, -14, 8, -8)
        p.curveTo(20, -3, 28, -12, 36, -8)
        c.drawPath(p, stroke=1, fill=0)
        p = c.beginPath()
        p.moveTo(-36, -16)
        p.curveTo(-16, -10, -6, -22, 10, -16)
        p.curveTo(22, -11, 28, -20, 36, -16)
        c.drawPath(p, stroke=1, fill=0)
        person(c, -12, -6, 1.05)
        person(c, 12, -4, 1.05, "out")
        c.circle(0, 34, 4, stroke=1, fill=0)
        c.line(-12, 34, -4, 36)
        c.line(4, 36, 12, 34)
        c.line(-10, 32, -4, 30)
        c.line(4, 30, 10, 32)
        c.line(4, 34, 9, 33)
    elif kind == "tempted":
        c.line(-34, -20, 34, -20)
        c.line(-28, -20, -16, 6)
        c.line(-16, 6, -4, -20)
        c.line(8, -20, 20, 10)
        c.line(20, 10, 32, -20)
        person(c, -2, -16, 1.1, "up")
        c.circle(-22, -14, 4, stroke=1, fill=0)
        c.circle(-14, -16, 3.5, stroke=1, fill=0)
    elif kind == "storm":
        p = c.beginPath()
        p.moveTo(-30, -2)
        p.lineTo(-20, -16)
        p.lineTo(22, -16)
        p.lineTo(32, -2)
        p.close()
        c.drawPath(p, stroke=1, fill=0)
        c.line(-2, -2, -2, 20)
        p = c.beginPath()
        p.moveTo(-2, 20)
        p.lineTo(16, 8)
        p.lineTo(-2, 4)
        c.drawPath(p, stroke=1, fill=0)
        person(c, 8, -8, 0.7, "up")
        c.line(-34, 8, -22, 14)
        c.line(-30, 16, -18, 22)
        c.line(18, 18, 32, 12)
        c.line(-36, -22, -20, -18)
        c.line(-8, -22, 10, -18)
        c.line(18, -22, 34, -18)
    elif kind == "loaves":
        c.roundRect(-28, -6, 18, 12, 3, stroke=1, fill=0)
        c.roundRect(-8, -8, 18, 12, 3, stroke=1, fill=0)
        c.roundRect(12, -6, 16, 12, 3, stroke=1, fill=0)
        c.ellipse(-16, 12, 4, 22, stroke=1, fill=0)
        c.ellipse(6, 12, 26, 22, stroke=1, fill=0)
        c.line(4, 17, 10, 19)
        c.line(26, 17, 32, 19)
        person(c, 0, -22, 0.7, "out")
        person(c, -24, -22, 0.55)
        person(c, 24, -22, 0.55)
    elif kind == "children":
        person(c, 0, -2, 1.2, "out")
        person(c, -24, -14, 0.62)
        person(c, 24, -14, 0.62)
        person(c, -12, -18, 0.52)
        person(c, 12, -18, 0.52)
    elif kind == "lazarus":
        c.ellipse(-8, -18, 28, 16, stroke=1, fill=0)
        c.circle(28, 2, 9, stroke=1, fill=0)
        person(c, 8, -12, 0.85)
        person(c, -22, -10, 1.05, "out")
        c.line(-36, -22, 36, -22)
    elif kind == "jerusalem":
        c.ellipse(-20, -12, 16, 4, stroke=1, fill=0)
        c.circle(20, 2, 7, stroke=1, fill=0)
        c.line(16, 8, 14, 16)
        c.line(24, 8, 26, 16)
        c.line(26, 2, 32, 0)
        c.line(-16, -12, -18, -24)
        c.line(-6, -12, -6, -24)
        c.line(6, -12, 8, -24)
        c.line(14, -10, 16, -24)
        c.line(-20, -4, -28, -8)
        person(c, 0, 6, 0.8)
        c.line(-32, 14, -24, 2)
        c.line(-28, 22, -20, 8)
        c.line(30, 16, 24, 4)
        c.line(-34, -26, 34, -26)
    elif kind == "supper":
        c.ellipse(-32, -12, 32, 6, stroke=1, fill=0)
        c.roundRect(-10, -4, 14, 8, 2, stroke=1, fill=0)
        c.circle(16, 2, 5, stroke=1, fill=0)
        c.line(16, 7, 16, 12)
        person(c, -18, 6, 0.7)
        person(c, 0, 8, 0.78)
        person(c, 18, 6, 0.7)
    elif kind == "gethsemane":
        c.line(-22, -22, -22, 8)
        c.circle(-22, 16, 12, stroke=1, fill=0)
        c.line(22, -22, 22, 4)
        c.circle(22, 12, 10, stroke=1, fill=0)
        person(c, 0, -16, 1.0, "pray")
        c.line(-8, -4, 8, -4)
        c.line(-36, -24, 36, -24)
    elif kind == "cross":
        c.line(-30, -24, 30, -24)
        c.line(-18, -24, 0, -8)
        c.line(18, -24, 0, -8)
        c.line(0, -24, 0, 26)
        c.line(-16, 12, 16, 12)
    elif kind == "darkness":
        c.line(-32, 22, 32, 22)
        c.circle(18, 10, 8, stroke=1, fill=0)
        c.line(12, 10, 24, 10)
        c.line(-28, -4, -16, -18)
        c.line(-16, -18, -4, -6)
        c.line(-4, -6, 10, -20)
        c.line(10, -20, 26, -8)
        c.rect(-30, -8, 12, 10, stroke=1, fill=0)
        c.line(-30, 2, -24, 8)
        c.line(-18, 2, -24, 8)
        person(c, 8, -22, 0.6)
        c.setDash(2, 2)
        c.line(-34, 0, 34, 0)
        c.setDash()
    elif kind == "tomb":
        p = c.beginPath()
        p.moveTo(-28, -22)
        p.lineTo(-28, 4)
        p.curveTo(-28, 24, 16, 24, 16, 4)
        p.lineTo(16, -22)
        c.drawPath(p, stroke=1, fill=0)
        p = c.beginPath()
        p.moveTo(-16, -22)
        p.lineTo(-16, 2)
        p.curveTo(-16, 14, 4, 14, 4, 2)
        p.lineTo(4, -22)
        c.drawPath(p, stroke=1, fill=0)
        c.circle(24, -10, 12, stroke=1, fill=0)
        c.line(-34, -22, 36, -22)
        star(c, -6, 30, 5)
    elif kind == "ascend":
        c.circle(-12, 28, 7, stroke=1, fill=0)
        c.circle(2, 32, 9, stroke=1, fill=0)
        c.circle(16, 28, 7, stroke=1, fill=0)
        c.line(-18, 24, 22, 24)
        person(c, 0, -8, 0.9, "up")
        person(c, -22, -22, 0.55, "up")
        person(c, 22, -22, 0.55, "up")
    elif kind == "bountiful":
        c.line(-32, -20, 32, -20)
        c.line(-24, -20, -24, 6)
        c.line(24, -20, 24, 6)
        c.line(-30, 6, 0, 24)
        c.line(30, 6, 0, 24)
        person(c, 0, 2, 0.85, "out")
        person(c, -16, -16, 0.6)
        person(c, 16, -16, 0.6)
        person(c, -28, -18, 0.5)
        person(c, 28, -18, 0.5)
    c.restoreState()


def cut_rect(c, x, y, w, h):
    c.saveState()
    c.setDash(3, 2)
    c.setLineWidth(0.7)
    c.setStrokeColorRGB(0, 0, 0)
    c.rect(x, y, w, h, stroke=1, fill=0)
    c.restoreState()


# ---------- pages ----------
def page_cover(c, page, total):
    c.setFont("Nunito", 10)
    c.drawCentredString(PAGE_W / 2, PAGE_H - 56, "STEWART HOMESCHOOLING RESOURCES")
    c.setFont("Fraunces-Bold", 28)
    c.drawCentredString(PAGE_W / 2, PAGE_H - 100, "The Life of Jesus Christ")
    c.setFont("Fraunces", 16)
    c.drawCentredString(PAGE_W / 2, PAGE_H - 126, "Scripture Timeline and Matching Cards")
    c.setLineWidth(0.8)
    c.line(160, PAGE_H - 140, PAGE_W - 160, PAGE_H - 140)
    draw_scene(c, "manger", PAGE_W / 2 - 90, PAGE_H - 250, 1.5)
    draw_scene(c, "bountiful", PAGE_W / 2 + 90, PAGE_H - 250, 1.5)
    y = PAGE_H - 340
    c.setFont("Nunito", 11)
    lines = [
        "A hands-on printable for sorting, matching, and retelling.",
        "Actual events from the New Testament and the Book of Mormon.",
        "No invented dates. Broad stages only.",
        "",
        "Includes: parent guide  ·  tape-together timeline  ·  picture cards",
        "matching cards  ·  younger subsets  ·  retelling prompts  ·  answer key",
        "",
        "Eliza · Ian · Luke · Theo    Family scripture study",
    ]
    for line in lines:
        c.drawCentredString(PAGE_W / 2, y, line)
        y -= 16
    c.setFont("IMFell", 11)
    c.drawCentredString(PAGE_W / 2, 70, "“We talk of Christ, we rejoice in Christ, we preach of Christ.”")
    c.setFont("Nunito", 9)
    c.drawCentredString(PAGE_W / 2, 54, "2 Nephi 25:26")
    footer(c, page, total, "Cover")
    c.showPage()


def page_parent_1(c, page, total):
    header_bar(c, "PARENT GUIDE  ·  PAGE 1 OF 2", "How to use this packet")
    y = PAGE_H - 84
    blocks = [
        ("What this is",
         "Children cut out picture cards, put the events in order, match each picture to a short description or scripture reference, and retell what happened. This is paper work, not a screen activity."),
        ("What this is not",
         "Every card is an actual event. Parables are stories Jesus told, such as the Good Samaritan or the Lost Sheep. If a child names a parable, praise the memory and say, “That is a story Jesus told. It is not one of these timeline events.”"),
        ("Print and prepare",
         "Print on US Letter. Black and white is enough. Cut on the dashed lines. For the timeline, tape the four strip pages top to bottom so the line continues. Card numbers are on the answer key, not on the card fronts, so children have to think."),
        ("A gentle order",
         "Use broad stages: birth and childhood, beginning of ministry, ministry, Holy Week, Resurrection, and later appearances. Do not add calendar years. The Gospels do not always tell events in the same sequence. This packet uses a family study order and marks places where the order is not certain."),
    ]
    for title, body in blocks:
        c.setFont("Nunito-Bold", 12)
        c.drawString(MARGIN, y, title)
        y -= 16
        h = draw_wrapped(c, body, MARGIN, y, "Nunito", 10.5, PAGE_W - 2 * MARGIN, 14)
        y -= h + 12
    c.setFont("Nunito-Bold", 12)
    c.drawString(MARGIN, y, "Age paths")
    y -= 16
    ages = [
        "Eliza (8): Use all 20 picture cards and matching cards. She reads well. Keep writing light: she may copy one short reference or retell aloud. Ask who, what, and why it matters.",
        "Ian (6): Use the 8-card younger set first. He can match pictures to short titles, draw one scene, and retell with the cards in front of him.",
        "Luke (4): Use the 6 large play cards and the three sorting boxes. A parent reads the titles. No pencil work is required. Play, point, and say the story.",
        "Theo (2): Optional tag-along. Offer 4 big pictures. Name them together: baby, water, empty tomb, Jesus with children. Stop while it is still happy.",
    ]
    for line in ages:
        h = draw_wrapped(c, line, MARGIN, y, "Nunito", 10.5, PAGE_W - 2 * MARGIN, 14)
        y -= h + 8
    footer(c, page, total, "Parent guide")
    c.showPage()


def page_parent_2(c, page, total):
    header_bar(c, "PARENT GUIDE  ·  PAGE 2 OF 2", "Stages, order, and doctrine notes")
    y = PAGE_H - 84
    notes = [
        ("Chunk, then mix",
         "Day 1: birth and childhood only. Day 2: beginning of ministry and ministry. Day 3: Holy Week. Day 4: Resurrection and later appearances. Later, mix two stages, then the whole line. Repeat the same retelling with fewer hints."),
        ("Where order is careful",
         "Wise men came later than the shepherds: Matthew says they came into a house and saw a young child (Matthew 2:11). Luke records the temple visit when Jesus was twelve (Luke 2:42). John records the marriage in Cana near the start of the ministry (John 2:11); this packet leaves Cana out to keep the set shorter. Resurrection-day appearances are told in different orders in the Gospels, so this packet uses one empty-tomb card and one Ascension card rather than a detailed hour-by-hour sequence."),
        ("Book of Mormon events",
         "The night before Jesus was born, there was no darkness in the Americas (3 Nephi 1:13–19). At his death there was destruction and three days of darkness (3 Nephi 8:5–23). After his Ascension, the resurrected Jesus appeared at the temple in Bountiful (3 Nephi 11:8–17). He told the people they were the other sheep of whom he had spoken (3 Nephi 15:21; John 10:16)."),
        ("Latter-day Saint teaching",
         "Jesus is the Son of God and our Savior. He was baptized by immersion to fulfil all righteousness (Matthew 3:15–16). He suffered for our sins in Gethsemane and on the cross (Luke 22:41–44; D&C 19:16–19). He rose with a body of flesh and bones (Luke 24:39). Scripture study can be checked at churchofjesuschrist.org."),
        ("Retelling goal",
         "The win is not speed. The win is that a child can lay the cards down and tell the life of Jesus in his or her own words, including that he came to the people in the Americas after he rose from the dead."),
    ]
    for title, body in notes:
        c.setFont("Nunito-Bold", 12)
        c.drawString(MARGIN, y, title)
        y -= 16
        h = draw_wrapped(c, body, MARGIN, y, "Nunito", 10.5, PAGE_W - 2 * MARGIN, 14)
        y -= h + 11
    footer(c, page, total, "Parent guide")
    c.showPage()


def page_timeline_prep(c, page, total):
    header_bar(c, "TIMELINE  ·  PREPARE", "Tape-together timeline")
    y = PAGE_H - 86
    steps = [
        "1. Print the next four pages.",
        "2. Cut off the bottom tape tab on pages 1–3 of the strip, or simply overlap the dashed tape bands.",
        "3. Tape page 1 above page 2, page 2 above page 3, and page 3 above page 4.",
        "4. Lay the long strip on a table or hang it on a wall.",
        "5. Children place picture cards on the matching boxes, or point to each scene and retell.",
        "6. Stage labels on this page may be cut and set above each group.",
    ]
    for s in steps:
        c.setFont("Nunito", 11)
        c.drawString(MARGIN, y, s)
        y -= 18
    y -= 8
    c.setFont("Nunito-Bold", 12)
    c.drawString(MARGIN, y, "Cut-apart stage labels")
    y -= 10
    labels = STAGES
    box_w = (PAGE_W - 2 * MARGIN - 12) / 2
    box_h = 52
    for i, lab in enumerate(labels):
        col = i % 2
        row = i // 2
        x = MARGIN + col * (box_w + 12)
        yy = y - (row + 1) * (box_h + 10)
        cut_rect(c, x, yy, box_w, box_h)
        c.setFont("Fraunces-Bold", 13)
        c.drawCentredString(x + box_w / 2, yy + 22, lab)
    y = y - 3 * (box_h + 10) - 24
    c.setFont("Nunito", 10)
    draw_wrapped(
        c,
        "Study order used in this packet: Gabriel visits Mary; night with no darkness; birth; shepherds; wise men; boy Jesus in the temple; baptism; temptation; calming the storm; feeding the five thousand; blessing the children; raising Lazarus; entry into Jerusalem; Last Supper; Gethsemane; Crucifixion; signs in the Americas; Resurrection; Ascension; visit to Bountiful.",
        MARGIN, y, "Nunito", 10, PAGE_W - 2 * MARGIN, 13,
    )
    footer(c, page, total, "Timeline prep")
    c.showPage()


def page_timeline_strip(c, page, total, events, strip_i, strip_n):
    header_bar(c, f"TIMELINE STRIP  ·  PAGE {strip_i} OF {strip_n}", events[0]["stage"] if events[0]["stage"] == events[-1]["stage"] else "Life of Jesus Christ")
    top = PAGE_H - 78
    bottom = 48
    if strip_i > 1:
        c.setDash(2, 2)
        c.rect(MARGIN, top - 16, PAGE_W - 2 * MARGIN, 16, stroke=1, fill=0)
        c.setDash()
        c.setFont("Nunito", 8)
        c.drawCentredString(PAGE_W / 2, top - 12, "TAPE BAND  ·  overlap with the page above")
        top -= 22
    if strip_i < strip_n:
        c.setDash(2, 2)
        c.rect(MARGIN, bottom, PAGE_W - 2 * MARGIN, 16, stroke=1, fill=0)
        c.setDash()
        c.setFont("Nunito", 8)
        c.drawCentredString(PAGE_W / 2, bottom + 4, "TAPE BAND  ·  overlap with the page below")
        bottom += 22
    n = len(events)
    slot_h = (top - bottom) / n
    line_x = 78
    c.setLineWidth(1.6)
    c.line(line_x, bottom + 8, line_x, top - 8)
    for i, ev in enumerate(events):
        y_top = top - i * slot_h
        y_mid = y_top - slot_h / 2
        c.setFillColorRGB(1, 1, 1)
        c.circle(line_x, y_mid, 11, stroke=1, fill=1)
        c.setFillColorRGB(0, 0, 0)
        c.setFont("Nunito-Bold", 10)
        c.drawCentredString(line_x, y_mid - 3, str(ev["n"]))
        box_x = 100
        box_w = PAGE_W - MARGIN - box_x
        box_y = y_top - slot_h + 6
        box_h = slot_h - 12
        c.setLineWidth(0.8)
        c.roundRect(box_x, box_y, box_w, box_h, 6, stroke=1, fill=0)
        draw_scene(c, ev["draw"], box_x + 42, box_y + box_h / 2 - 2, 0.92)
        c.setFont("Nunito", 8)
        c.drawString(box_x + 108, box_y + box_h - 16, ev["stage"])
        c.setFont("Fraunces-Bold", 12)
        c.drawString(box_x + 108, box_y + box_h - 32, ev["title"])
        c.setFont("Nunito", 9)
        draw_wrapped(c, ev["short"], box_x + 108, box_y + box_h - 48, "Nunito", 9, box_w - 124, 12)
        c.setFont("IMFell", 9)
        c.drawString(box_x + 108, box_y + 10, ev["ref"])
    footer(c, page, total, f"Timeline {strip_i}")
    c.showPage()


def card_grid(c, items, page, total, kicker, title, kind):
    header_bar(c, kicker, title)
    gap = 12
    top = PAGE_H - 76
    bottom = 42
    cols, rows = 2, 2
    cw = (PAGE_W - 2 * MARGIN - gap) / cols
    ch = (top - bottom - gap) / rows
    for i, ev in enumerate(items):
        col = i % 2
        row = i // 2
        x = MARGIN + col * (cw + gap)
        y = top - (row + 1) * ch - row * gap
        cut_rect(c, x, y, cw, ch)
        if kind == "picture":
            draw_scene(c, ev["draw"], x + cw / 2, y + ch / 2 + 22, 2.15)
            c.setFont("Fraunces-Bold", 12)
            draw_wrapped(c, ev["title"], x + cw / 2, y + 36, "Fraunces-Bold", 12, cw - 20, 14, align="center")
            c.setFont("Nunito", 8)
            c.drawCentredString(x + cw / 2, y + 12, "Picture card  ·  cut on the dashed line")
        else:
            c.setFont("Nunito", 8)
            c.drawString(x + 10, y + ch - 16, "Matching card")
            c.setFont("Fraunces-Bold", 12)
            draw_wrapped(c, ev["desc"], x + 12, y + ch - 40, "Fraunces", 12, cw - 24, 15)
            c.setFont("IMFell", 11)
            c.drawString(x + 12, y + 28, ev["ref"])
            c.setFont("Nunito", 8)
            c.drawString(x + 12, y + 12, "Match to a picture, then place in order.")
    footer(c, page, total, title)
    c.showPage()


def page_young_cards(c, page, total, items, kicker, title, note):
    header_bar(c, kicker, title)
    c.setFont("Nunito", 10)
    draw_wrapped(c, note, MARGIN, PAGE_H - 80, "Nunito", 10, PAGE_W - 2 * MARGIN, 13)
    gap = 10
    top = PAGE_H - 108
    bottom = 42
    cols = 2
    rows = (len(items) + 1) // 2
    cw = (PAGE_W - 2 * MARGIN - gap) / cols
    ch = (top - bottom - gap * (rows - 1)) / rows
    for i, ev in enumerate(items):
        col = i % 2
        row = i // 2
        x = MARGIN + col * (cw + gap)
        y = top - (row + 1) * ch - row * gap
        cut_rect(c, x, y, cw, ch)
        draw_scene(c, ev["draw"], x + cw / 2, y + ch / 2 + 12, 1.7)
        c.setFont("Fraunces-Bold", 11)
        draw_wrapped(c, ev["title"], x + cw / 2, y + 28, "Fraunces-Bold", 11, cw - 16, 13, align="center")
        c.setFont("Nunito", 8)
        c.drawCentredString(x + cw / 2, y + 10, ev["short"])
    footer(c, page, total, title)
    c.showPage()


def page_luke_mat(c, page, total):
    header_bar(c, "LUKE  ·  AGE 4  ·  PLAY MAT", "Three sorting boxes")
    c.setFont("Nunito", 11)
    draw_wrapped(
        c,
        "A parent reads the card titles. Luke places each large card in a box. No writing is needed. After sorting, point to the cards and tell the story together.",
        MARGIN, PAGE_H - 84, "Nunito", 11, PAGE_W - 2 * MARGIN, 14,
    )
    boxes = [
        ("When Jesus was little", "Birth cards go here."),
        ("When Jesus taught and helped", "Baptism and blessing children go here."),
        ("Holy Week and living again", "The cross, the empty tomb, and Bountiful go here."),
    ]
    y = PAGE_H - 150
    h = 160
    for title, hint in boxes:
        cut_rect(c, MARGIN, y - h, PAGE_W - 2 * MARGIN, h)
        c.setFont("Fraunces-Bold", 16)
        c.drawCentredString(PAGE_W / 2, y - 36, title)
        c.setFont("Nunito", 11)
        c.drawCentredString(PAGE_W / 2, y - 58, hint)
        y -= h + 16
    footer(c, page, total, "Luke play mat")
    c.showPage()


def page_theo(c, page, total):
    header_bar(c, "THEO  ·  AGE 2  ·  OPTIONAL", "Four pictures to name")
    c.setFont("Nunito", 11)
    draw_wrapped(
        c,
        "Optional tag-along. Cut the four pictures. Name one at a time. Stop while it is still happy. No sorting test.",
        MARGIN, PAGE_H - 84, "Nunito", 11, PAGE_W - 2 * MARGIN, 14,
    )
    pics = [
        ("manger", "Baby Jesus"),
        ("baptism", "Jesus and the water"),
        ("tomb", "The empty tomb"),
        ("children", "Jesus with children"),
    ]
    gap = 12
    top = PAGE_H - 120
    cw = (PAGE_W - 2 * MARGIN - gap) / 2
    ch = 280
    for i, (kind, label) in enumerate(pics):
        col = i % 2
        row = i // 2
        x = MARGIN + col * (cw + gap)
        y = top - (row + 1) * ch - row * gap
        cut_rect(c, x, y, cw, ch)
        draw_scene(c, kind, x + cw / 2, y + ch / 2 + 16, 2.2)
        c.setFont("Fraunces-Bold", 14)
        c.drawCentredString(x + cw / 2, y + 24, label)
    footer(c, page, total, "Theo pictures")
    c.showPage()


def page_retell(c, page, total):
    header_bar(c, "FAMILY PRACTICE", "Retelling prompts")
    y = PAGE_H - 86
    prompts = [
        ("Chunk", "Lay out only the birth and childhood cards. Ask: How did Heavenly Father prepare the world for Jesus? What happened the night he was born?"),
        ("Repeat", "Put the same cards away. Ask the child to retell with no pictures. Then check with the cards."),
        ("Interleave", "Mix two baptism and ministry cards with two Holy Week cards. Ask which came earlier, and why."),
        ("Eliza", "Read the matching card aloud. Find the picture. Then say the event in one sentence without looking. Optional: copy one scripture reference."),
        ("Ian", "Draw one event after the cards are in order. Tell who was there and what Jesus did."),
        ("Luke", "Move a toy along the timeline. Say only the big words: born, baptized, helped, died, lived again, came to the people."),
        ("Americas", "Ask: What sign was given when Jesus was born? What happened in the Americas when he died? When did he visit the people at Bountiful?"),
        ("Witness", "End with the child’s own sentence: “I know Jesus Christ is…” Keep it short and true."),
    ]
    for title, body in prompts:
        c.setFont("Nunito-Bold", 12)
        c.drawString(MARGIN, y, title)
        y -= 15
        h = draw_wrapped(c, body, MARGIN, y, "Nunito", 10.5, PAGE_W - 2 * MARGIN, 14)
        y -= h + 10
    footer(c, page, total, "Retelling")
    c.showPage()


def page_answer(c, page, total):
    header_bar(c, "ANSWER KEY", "Study order and matches")
    y = PAGE_H - 82
    c.setFont("Nunito", 9)
    draw_wrapped(
        c,
        "This is a family study order, not a dated chronology. Picture cards match the description and reference with the same number.",
        MARGIN, y, "Nunito", 9, PAGE_W - 2 * MARGIN, 12,
    )
    y -= 28
    c.setFont("Nunito-Bold", 9)
    c.drawString(MARGIN, y, "#")
    c.drawString(MARGIN + 22, y, "Event")
    c.drawString(MARGIN + 250, y, "Stage")
    c.drawString(MARGIN + 368, y, "Reference")
    y -= 6
    c.line(MARGIN, y, PAGE_W - MARGIN, y)
    y -= 14
    for ev in EVENTS:
        c.setFont("Nunito", 9)
        c.drawString(MARGIN, y, str(ev["n"]))
        c.drawString(MARGIN + 22, y, ev["title"])
        c.drawString(MARGIN + 250, y, ev["stage"])
        c.drawString(MARGIN + 368, y, ev["ref"])
        y -= 13
    y -= 8
    c.setFont("Nunito-Bold", 11)
    c.drawString(MARGIN, y, "Younger subsets")
    y -= 14
    young = ", ".join(f"{e['n']} {e['title']}" for e in EVENTS if e["young"])
    luke = ", ".join(f"{e['n']} {e['title']}" for e in EVENTS if e["luke"])
    h = draw_wrapped(c, "Ian (8 cards): " + young, MARGIN, y, "Nunito", 9, PAGE_W - 2 * MARGIN, 12)
    y -= h + 6
    draw_wrapped(c, "Luke (6 cards): " + luke, MARGIN, y, "Nunito", 9, PAGE_W - 2 * MARGIN, 12)
    footer(c, page, total, "Answer key")
    c.showPage()


def page_sources(c, page, total):
    header_bar(c, "SCRIPTURE LIST", "References checked in the KJV and Book of Mormon")
    y = PAGE_H - 84
    c.setFont("Nunito", 10)
    intro = "Each event below was checked against the King James text and the Book of Mormon on churchofjesuschrist.org. Short phrases on the cards follow those verses."
    h = draw_wrapped(c, intro, MARGIN, y, "Nunito", 10, PAGE_W - 2 * MARGIN, 13)
    y -= h + 12
    for ev in EVENTS:
        c.setFont("Nunito-Bold", 10)
        c.drawString(MARGIN, y, f"{ev['n']}. {ev['title']}")
        c.setFont("Nunito", 10)
        c.drawRightString(PAGE_W - MARGIN, y, ev["ref"])
        y -= 16
    y -= 8
    notes = [
        "Luke 2:11 — “unto you is born this day in the city of David a Saviour, which is Christ the Lord.”",
        "Matthew 3:17 — “This is my beloved Son, in whom I am well pleased.”",
        "Luke 24:6 — “He is not here, but is risen.”",
        "3 Nephi 11:10 — “Behold, I am Jesus Christ, whom the prophets testified shall come into the world.”",
        "3 Nephi 11:12 notes that the people remembered Christ would show himself after his ascension into heaven.",
    ]
    for n in notes:
        h = draw_wrapped(c, n, MARGIN, y, "IMFell", 10, PAGE_W - 2 * MARGIN, 13)
        y -= h + 6
    footer(c, page, total, "Scripture list")
    c.showPage()


def build():
    # page count known after layout plan
    pages_plan = 1 + 2 + 1 + 4 + 5 + 5 + 2 + 1 + 1 + 1 + 1 + 1
    # cover, parent x2, prep, timeline x4, pictures x5, match x5, ian x2, luke mat, theo, retell, answer, sources
    # wait recount:
    # 1 cover
    # 2-3 parent
    # 4 prep
    # 5-8 timeline
    # 9-13 pictures (20 cards)
    # 14-18 matching
    # 19-20 ian young (8 cards, 4 per page)
    # 21 luke cards? I'll put luke 6 cards on one page
    # 22 luke mat
    # 23 theo
    # 24 retell
    # 25 answer
    # 26 sources
    total = 26
    os.makedirs(os.path.dirname(OUT_PDF), exist_ok=True)
    c = canvas.Canvas(OUT_PDF, pagesize=letter)
    c.setTitle("The Life of Jesus Christ — Scripture Timeline and Matching Cards")
    c.setAuthor("Stewart Homeschooling Resources")
    page = 1
    page_cover(c, page, total); page += 1
    page_parent_1(c, page, total); page += 1
    page_parent_2(c, page, total); page += 1
    page_timeline_prep(c, page, total); page += 1
    for i in range(4):
        chunk = EVENTS[i * 5:(i + 1) * 5]
        page_timeline_strip(c, page, total, chunk, i + 1, 4)
        page += 1
    for i in range(5):
        card_grid(c, EVENTS[i * 4:(i + 1) * 4], page, total,
                  "PICTURE CARDS  ·  CUT OUT", "Picture cards", "picture")
        page += 1
    for i in range(5):
        card_grid(c, EVENTS[i * 4:(i + 1) * 4], page, total,
                  "MATCHING CARDS  ·  CUT OUT", "Matching cards", "match")
        page += 1
    young = [e for e in EVENTS if e["young"]]
    page_young_cards(c, page, total, young[:4], "IAN  ·  AGE 6", "Younger picture cards 1",
                     "Eight cards for Ian. Match, sort, and retell. Drawing one scene is optional.")
    page += 1
    page_young_cards(c, page, total, young[4:], "IAN  ·  AGE 6", "Younger picture cards 2",
                     "Finish the younger set, then mix these cards with two cards from another stage.")
    page += 1
    luke = [e for e in EVENTS if e["luke"]]
    page_young_cards(c, page, total, luke, "LUKE  ·  AGE 4", "Large play cards",
                     "Six large cards. A parent reads. Luke sorts onto the play mat. No pencil work.")
    page += 1
    page_luke_mat(c, page, total); page += 1
    page_theo(c, page, total); page += 1
    page_retell(c, page, total); page += 1
    page_answer(c, page, total); page += 1
    page_sources(c, page, total); page += 1
    assert page - 1 == total, (page - 1, total)
    c.save()
    print(OUT_PDF, "pages", total)


if __name__ == "__main__":
    build()
