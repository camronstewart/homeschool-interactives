#!/usr/bin/env python3
"""Build the Life of Jesus Christ scripture timeline printable.

Stewart Homeschooling Resources. Black-and-white, ink-light, US Letter.
"""
from __future__ import annotations

import os

from reportlab.lib.pagesizes import letter
from reportlab.lib.utils import ImageReader
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
FONT_DIR = os.path.join(ROOT, "printables", "fonts")
ART_DIR = os.path.join(ROOT, "printables", "art", "life-of-christ")
OUT_PDF = os.path.join(ROOT, "printables", "life-of-jesus-christ-timeline.pdf")

PAGE_W, PAGE_H = letter
MARGIN = 32

pdfmetrics.registerFont(TTFont("Nunito", os.path.join(FONT_DIR, "Nunito-Regular.ttf")))
pdfmetrics.registerFont(TTFont("Nunito-Bold", os.path.join(FONT_DIR, "Nunito-Bold.ttf")))
pdfmetrics.registerFont(TTFont("Fraunces", os.path.join(FONT_DIR, "Fraunces-Regular.ttf")))
pdfmetrics.registerFont(TTFont("Fraunces-Bold", os.path.join(FONT_DIR, "Fraunces-Bold.ttf")))
pdfmetrics.registerFont(TTFont("IMFell", os.path.join(FONT_DIR, "IMFell.ttf")))

EVENTS = [
    {
        "n": 1,
        "art": "01-gabriel.jpg",
        "stage": "Birth and childhood",
        "title": "Gabriel visits Mary",
        "clue": "The angel Gabriel tells Mary she will be the mother of the Son of God.",
        "ref": "Luke 1:26–38",
    },
    {
        "n": 2,
        "art": "02-night.jpg",
        "stage": "Birth and childhood",
        "title": "A night with no darkness",
        "clue": "In the Americas, the night stays as light as the day, and a new star appears.",
        "ref": "3 Nephi 1:13–21",
    },
    {
        "n": 3,
        "art": "03-manger.jpg",
        "stage": "Birth and childhood",
        "title": "Jesus is born in Bethlehem",
        "clue": "Mary brings forth her firstborn son and lays him in a manger.",
        "ref": "Luke 2:1–7",
    },
    {
        "n": 4,
        "art": "04-shepherds.jpg",
        "stage": "Birth and childhood",
        "title": "Shepherds hear the angels",
        "clue": "Angels tell shepherds that a Saviour is born, and the shepherds go to see him.",
        "ref": "Luke 2:8–20",
    },
    {
        "n": 5,
        "art": "05-wisemen.jpg",
        "stage": "Birth and childhood",
        "title": "Wise men visit the young child",
        "clue": "Wise men follow a star, find the young child with Mary, and offer gifts.",
        "ref": "Matthew 2:1–12",
    },
    {
        "n": 6,
        "art": "06-temple.jpg",
        "stage": "Birth and childhood",
        "title": "Boy Jesus in the temple",
        "clue": "When he is twelve, Mary and Joseph find him in the temple, listening and asking questions.",
        "ref": "Luke 2:41–52",
    },
    {
        "n": 7,
        "art": "07-baptism.jpg",
        "stage": "Beginning of ministry",
        "title": "Jesus is baptized",
        "clue": "John baptizes him in the Jordan, and the Father says, “This is my beloved Son.”",
        "ref": "Matthew 3:13–17",
    },
    {
        "n": 8,
        "art": "08-tempted.jpg",
        "stage": "Beginning of ministry",
        "title": "Jesus is tempted",
        "clue": "After forty days of fasting, he refuses Satan and chooses to worship God.",
        "ref": "Matthew 4:1–11",
    },
    {
        "n": 9,
        "art": "09-storm.jpg",
        "stage": "Ministry",
        "title": "Jesus calms the storm",
        "clue": "He rebukes the wind and the sea, and there is a great calm.",
        "ref": "Mark 4:35–41",
    },
    {
        "n": 10,
        "art": "10-loaves.jpg",
        "stage": "Ministry",
        "title": "Jesus feeds the five thousand",
        "clue": "He blesses five loaves and two fishes, and the multitude is filled.",
        "ref": "Matthew 14:13–21",
    },
    {
        "n": 11,
        "art": "11-children.jpg",
        "stage": "Ministry",
        "title": "Jesus blesses the children",
        "clue": "He says, “Suffer the little children to come unto me,” and blesses them.",
        "ref": "Mark 10:13–16",
    },
    {
        "n": 12,
        "art": "12-lazarus.jpg",
        "stage": "Ministry",
        "title": "Jesus raises Lazarus",
        "clue": "He cries, “Lazarus, come forth,” and Lazarus comes out of the grave.",
        "ref": "John 11:38–44",
    },
    {
        "n": 13,
        "art": "13-jerusalem.jpg",
        "stage": "Holy Week",
        "title": "Jesus rides into Jerusalem",
        "clue": "He rides into the city, and the people cry, “Hosanna to the Son of David.”",
        "ref": "Matthew 21:1–11",
    },
    {
        "n": 14,
        "art": "14-supper.jpg",
        "stage": "Holy Week",
        "title": "The Last Supper",
        "clue": "He blesses bread and the cup and says, “This do in remembrance of me.”",
        "ref": "Luke 22:14–20",
    },
    {
        "n": 15,
        "art": "15-gethsemane.jpg",
        "stage": "Holy Week",
        "title": "Jesus prays in Gethsemane",
        "clue": "In the garden he prays, “Not my will, but thine, be done.”",
        "ref": "Matthew 26:36–46; Luke 22:41–44",
    },
    {
        "n": 16,
        "art": "16-cross.jpg",
        "stage": "Holy Week",
        "title": "Jesus is crucified",
        "clue": "He is crucified at Calvary and prays, “Father, forgive them.”",
        "ref": "Luke 23:33–46",
    },
    {
        "n": 17,
        "art": "17-darkness.jpg",
        "stage": "Holy Week",
        "title": "Signs of his death in the Americas",
        "clue": "At his death the land is shaken, and then darkness covers the land.",
        "ref": "3 Nephi 8:5–23",
    },
    {
        "n": 18,
        "art": "18-tomb.jpg",
        "stage": "Resurrection",
        "title": "Jesus is resurrected",
        "clue": "Angels say, “He is not here, but is risen.” The tomb is empty.",
        "ref": "Luke 24:1–8",
    },
    {
        "n": 19,
        "art": "19-ascend.jpg",
        "stage": "Later appearances",
        "title": "Jesus ascends into heaven",
        "clue": "After speaking with his Apostles, he is taken up, and a cloud receives him.",
        "ref": "Acts 1:9–11",
    },
    {
        "n": 20,
        "art": "20-bountiful.jpg",
        "stage": "Later appearances",
        "title": "Jesus visits the people at Bountiful",
        "clue": "The risen Lord comes down among the people at the temple and blesses their children.",
        "ref": "3 Nephi 11:8–17; 3 Nephi 17:21",
    },
]

BY_N = {ev["n"]: ev for ev in EVENTS}

# Mixed so the printed order does not give the sequence away.
PICTURE_ORDER = [3, 11, 18, 7, 1, 16, 20, 4, 9, 14, 2, 12, 6, 19, 10, 15, 5, 17, 8, 13]
MATCH_ORDER = [14, 2, 18, 6, 11, 20, 4, 9, 1, 16, 7, 13, 3, 19, 8, 12, 5, 17, 10, 15]

STAGES = [
    ("Birth and childhood", [1, 2, 3, 4, 5, 6]),
    ("Beginning of ministry", [7, 8]),
    ("Ministry", [9, 10, 11, 12]),
    ("Holy Week", [13, 14, 15, 16, 17]),
    ("Resurrection", [18]),
    ("Later appearances", [19, 20]),
]

IAN = [3, 4, 7, 10, 11, 16, 18, 20]
LUKE = [3, 7, 11, 16, 18, 20]
THEO = [3, 11, 18, 20]

TOTAL = 11


def art_path(ev):
    return os.path.join(ART_DIR, ev["art"])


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
    return lines


def draw_wrapped(c, text, x, y, font, size, max_w, leading, color=None):
    if color:
        c.setFillColor(color)
    c.setFont(font, size)
    lines = wrap_text(c, text, font, size, max_w)
    for i, line in enumerate(lines):
        c.drawString(x, y - i * leading, line)
    c.setFillColorRGB(0, 0, 0)
    return len(lines) * leading


def footer(c, page, label):
    c.setStrokeColorRGB(0.55, 0.55, 0.55)
    c.setLineWidth(0.4)
    c.line(MARGIN, 28, PAGE_W - MARGIN, 28)
    c.setFillColorRGB(0.25, 0.25, 0.25)
    c.setFont("Nunito", 8)
    c.drawString(MARGIN, 16, "Stewart Homeschooling Resources")
    c.drawRightString(PAGE_W - MARGIN, 16, f"{label}   {page} / {TOTAL}")
    c.setFillColorRGB(0, 0, 0)


def header(c, kicker, title):
    c.setFillColorRGB(0.2, 0.2, 0.2)
    c.setFont("Nunito", 8)
    c.drawString(MARGIN, PAGE_H - 28, "STEWART HOMESCHOOLING RESOURCES")
    c.setFillColorRGB(0, 0, 0)
    c.setFont("Fraunces-Bold", 16)
    c.drawString(MARGIN, PAGE_H - 48, title)
    c.setFont("Nunito", 9)
    c.setFillColorRGB(0.25, 0.25, 0.25)
    c.drawString(MARGIN, PAGE_H - 62, kicker)
    c.setFillColorRGB(0, 0, 0)


def dashed_rect(c, x, y, w, h):
    c.setStrokeColorRGB(0.35, 0.35, 0.35)
    c.setDash(3, 2)
    c.setLineWidth(0.8)
    c.rect(x, y, w, h, stroke=1, fill=0)
    c.setDash()
    c.setStrokeColorRGB(0, 0, 0)


def draw_image_fit(c, path, x, y, w, h):
    c.drawImage(
        ImageReader(path),
        x,
        y,
        width=w,
        height=h,
        preserveAspectRatio=True,
        anchor="c",
        mask="auto",
    )


def page_parent(c):
    header(
        c,
        "A family printable for sorting, matching, and retelling",
        "The Life of Jesus Christ",
    )
    y = PAGE_H - 82
    intro = (
        "Sit together with these cards and tell the story of Jesus Christ. "
        "Each picture is something that really happened, from the New Testament "
        "and from the Book of Mormon. The children place the cards from memory, "
        "then check the answer key together."
    )
    y -= draw_wrapped(c, intro, MARGIN, y, "Nunito", 10, PAGE_W - 2 * MARGIN, 13)
    y -= 8

    # A small picture row so the first page shows the kind of cards inside.
    thumbs = [3, 7, 18, 20]
    tw = 78
    gap = 10
    row_w = 4 * tw + 3 * gap
    x0 = (PAGE_W - row_w) / 2
    for i, n in enumerate(thumbs):
        x = x0 + i * (tw + gap)
        c.setStrokeColorRGB(0.7, 0.7, 0.7)
        c.setLineWidth(0.5)
        c.rect(x, y - tw, tw, tw, stroke=1, fill=0)
        draw_image_fit(c, art_path(BY_N[n]), x + 3, y - tw + 3, tw - 6, tw - 6)
    y -= tw + 16

    c.setFont("Fraunces-Bold", 12)
    c.drawString(MARGIN, y, "How to use the packet")
    y -= 16
    steps = [
        "Print the pages. Tape the two sorting-board pages side by side.",
        "Cut out the picture cards and the matching cards. The picture cards have no titles, so younger children can use the pictures.",
        "Older children match each picture to its clue, then lay the cards on the board in order, from memory. The cards are larger than the spaces, so it is fine if a card covers the lines.",
        "Tell the story together. Look at the answer key after the cards are placed.",
    ]
    for i, step in enumerate(steps, 1):
        c.setFont("Nunito-Bold", 10)
        c.drawString(MARGIN, y, f"{i}.")
        used = draw_wrapped(c, step, MARGIN + 16, y, "Nunito", 10, PAGE_W - 2 * MARGIN - 16, 13)
        y -= used + 4

    y -= 6
    c.setFont("Fraunces-Bold", 12)
    c.drawString(MARGIN, y, "A path for each child")
    y -= 15
    paths = [
        ("Eliza, 8", "Use all 20 cards. Match the clues, sort the board, and retell each stage in her own words. She may copy one scripture phrase if she wants to."),
        ("Ian, 6", "Use these 8 picture cards: birth, shepherds, baptism, the loaves and fishes, the children, the cross, the empty tomb, and Bountiful. He can draw one scene afterward."),
        ("Luke, 4", "Use these 6 picture cards: birth, baptism, the children, the cross, the empty tomb, and Bountiful. He sorts by looking. A parent reads any words. No pencil work."),
        ("Theo, 2", "If he wants to join, offer 4 pictures: the baby in the manger, Jesus with the children, the empty tomb, and Jesus coming to the people. Hold them, name them, and stop while it is still happy."),
    ]
    for name, text in paths:
        c.setFont("Nunito-Bold", 10)
        c.drawString(MARGIN, y, name)
        used = draw_wrapped(c, text, MARGIN + 62, y, "Nunito", 9.5, PAGE_W - 2 * MARGIN - 62, 12)
        y -= max(used, 12) + 5

    y -= 4
    c.setFont("Fraunces-Bold", 12)
    c.drawString(MARGIN, y, "A few notes for the grown-up")
    y -= 15
    notes = [
        "Every card is an actual event. Stories Jesus told, such as the Good Samaritan, are parables. They are not in this set.",
        "The cards follow the seasons of his life: birth and childhood, the beginning of his ministry, his ministry, Holy Week, the Resurrection, and later appearances. The wise men came when Jesus was a young child, so their card follows the shepherds.",
        "The Book of Mormon says the people at Bountiful remembered that Jesus would show himself after he had ascended into heaven. His visit there comes after the Ascension in this set.",
        "Where the Gospel writers tell some events in a different order, this set uses one simple family order for sorting and retelling.",
        "You can read the verses in your scriptures, or on churchofjesuschrist.org.",
    ]
    for note in notes:
        used = draw_wrapped(c, note, MARGIN, y, "Nunito", 9, PAGE_W - 2 * MARGIN, 11.5)
        y -= used + 4

    y -= 2
    c.setFont("IMFell", 10)
    prompt = "Retelling: “What happened first? What happened next? How do you think the people felt?”"
    c.drawString(MARGIN, y, prompt)
    footer(c, 1, "Parent guide")
    c.showPage()


def draw_slots(c, x, y_top, count, cols, slot_w, slot_h, gap):
    rows = (count + cols - 1) // cols
    for i in range(count):
        col = i % cols
        row = i // cols
        sx = x + col * (slot_w + gap)
        sy = y_top - (row + 1) * slot_h - row * gap
        dashed_rect(c, sx, sy, slot_w, slot_h)
        c.setFillColorRGB(0.72, 0.72, 0.72)
        c.setFont("Nunito", 8)
        c.drawCentredString(sx + slot_w / 2, sy + slot_h / 2 - 3, "place a card")
        c.setFillColorRGB(0, 0, 0)
    return rows * slot_h + (rows - 1) * gap


def page_board(c, page, which):
    if which == 1:
        header(c, "Sorting board, page 1 of 2  ·  tape the right edge to the next page", "Place the cards from memory")
        stages = STAGES[:3]
    else:
        header(c, "Sorting board, page 2 of 2  ·  tape the left edge to the page before", "Place the cards from memory")
        stages = STAGES[3:]

    y = PAGE_H - 80
    intro = "The spaces are empty on purpose. Lay the cards from memory, left to right. It is fine if a card covers the lines."
    y -= draw_wrapped(c, intro, MARGIN, y, "Nunito", 9.5, PAGE_W - 2 * MARGIN, 12)
    y -= 10

    usable = PAGE_W - 2 * MARGIN
    # Page 1 of the board has four rows of spaces. Stretch them so the page is filled
    # without crowding the footer. Page 2 keeps shorter spaces so the retelling note fits.
    if which == 1:
        rows_total = 0
        for _name, nums in stages:
            cols_guess = 3 if len(nums) >= 5 else (4 if len(nums) == 4 else (2 if len(nums) == 2 else 1))
            rows_total += (len(nums) + cols_guess - 1) // cols_guess
        header_block = len(stages) * 22
        gaps = rows_total * 8
        available = y - 52 - header_block - gaps
        page1_slot_h = max(78, available / rows_total)
    for name, nums in stages:
        c.setFont("Fraunces-Bold", 12)
        c.drawString(MARGIN, y, name)
        c.setFont("Nunito", 9)
        c.setFillColorRGB(0.3, 0.3, 0.3)
        label = "1 card" if len(nums) == 1 else f"{len(nums)} cards"
        c.drawRightString(PAGE_W - MARGIN, y, label)
        c.setFillColorRGB(0, 0, 0)
        y -= 8
        count = len(nums)
        if count >= 5:
            cols = 3
        elif count == 4:
            cols = 4
        elif count == 2:
            cols = 2
        else:
            cols = 1
        gap = 8
        slot_w = (usable - gap * (cols - 1)) / cols
        if count == 1:
            slot_w = 180
        slot_h = page1_slot_h if which == 1 else 100
        if count == 1:
            slot_h = 112
        used = draw_slots(c, MARGIN, y, count, cols, slot_w, slot_h, gap)
        y -= used + 14
        if y < 46:
            raise RuntimeError(f"Sorting board overflow on page {page}: y={y}")

    if which == 2:
        y -= 4
        c.setStrokeColorRGB(0.6, 0.6, 0.6)
        c.setLineWidth(0.6)
        c.roundRect(MARGIN, 48, PAGE_W - 2 * MARGIN, y - 52, 6, stroke=1, fill=0)
        c.setFont("Fraunces-Bold", 11)
        c.drawString(MARGIN + 12, y - 18, "After the cards are placed")
        draw_wrapped(
            c,
            "Take turns telling one stage. Younger children can point to a picture and say what they see. Then open the answer key and see how the story goes.",
            MARGIN + 12,
            y - 36,
            "Nunito",
            9.5,
            PAGE_W - 2 * MARGIN - 24,
            12,
        )

    # tape guides
    c.setFillColorRGB(0.35, 0.35, 0.35)
    c.setFont("Nunito", 7)
    if which == 1:
        c.saveState()
        c.translate(PAGE_W - 14, PAGE_H / 2)
        c.rotate(90)
        c.drawCentredString(0, 0, "tape this edge")
        c.restoreState()
    else:
        c.saveState()
        c.translate(14, PAGE_H / 2)
        c.rotate(90)
        c.drawCentredString(0, 0, "tape this edge")
        c.restoreState()
    c.setFillColorRGB(0, 0, 0)
    footer(c, page, "Sorting board")
    c.showPage()


def page_pictures(c, page, nums):
    header(c, "Picture cards  ·  cut on the dashed lines  ·  no titles, so the pictures can do the telling", "Picture cards")
    gap = 10
    top = PAGE_H - 76
    bottom = 42
    card_w = (PAGE_W - 2 * MARGIN - gap) / 2
    card_h = (top - bottom - gap) / 2
    for i, n in enumerate(nums):
        col = i % 2
        row = i // 2
        x = MARGIN + col * (card_w + gap)
        y = top - (row + 1) * card_h - row * gap
        dashed_rect(c, x, y, card_w, card_h)
        draw_image_fit(c, art_path(BY_N[n]), x + 8, y + 8, card_w - 16, card_h - 16)
    footer(c, page, "Picture cards")
    c.showPage()


def page_matches(c, page, nums):
    header(c, "Matching cards  ·  cut on the dashed lines  ·  find the picture that belongs with each clue", "Matching cards")
    gap_x = 10
    gap_y = 8
    top = PAGE_H - 76
    bottom = 42
    cols, rows = 2, 5
    card_w = (PAGE_W - 2 * MARGIN - gap_x) / cols
    card_h = (top - bottom - gap_y * (rows - 1)) / rows
    for i, n in enumerate(nums):
        ev = BY_N[n]
        col = i % cols
        row = i // cols
        x = MARGIN + col * (card_w + gap_x)
        y = top - (row + 1) * card_h - row * gap_y
        dashed_rect(c, x, y, card_w, card_h)
        clue_lines = wrap_text(c, ev["clue"], "Nunito", 9.5, card_w - 22)
        block_h = len(clue_lines) * 12 + 16
        text_top = y + (card_h + block_h) / 2 - 10
        c.setFont("Nunito", 9.5)
        for i, line in enumerate(clue_lines):
            c.drawString(x + 11, text_top - i * 12, line)
        c.setFont("Nunito-Bold", 8.5)
        c.drawString(x + 11, text_top - len(clue_lines) * 12 - 4, ev["ref"])
    footer(c, page, "Matching cards")
    c.showPage()


def page_answer(c):
    header(c, "Check the cards after they are placed  ·  pictures, titles, and scriptures", "Answer key")
    y = PAGE_H - 80
    note = "This is the family order for the sorting board. The wise men visited the young child, after the shepherds had come."
    y -= draw_wrapped(c, note, MARGIN, y, "Nunito", 9, PAGE_W - 2 * MARGIN, 11.5)
    y -= 8

    col_w = (PAGE_W - 2 * MARGIN - 12) / 2
    row_h = 60
    start_y = y
    for i, ev in enumerate(EVENTS):
        col = 0 if i < 10 else 1
        row = i if i < 10 else i - 10
        x = MARGIN + col * (col_w + 12)
        top = start_y - row * row_h
        draw_image_fit(c, art_path(ev), x, top - 54, 52, 52)
        c.setFont("Nunito-Bold", 8.5)
        title = f"{ev['n']}. {ev['title']}"
        c.drawString(x + 58, top - 16, title)
        c.setFont("Nunito", 8)
        c.setFillColorRGB(0.25, 0.25, 0.25)
        c.drawString(x + 58, top - 28, ev["stage"])
        c.setFillColorRGB(0, 0, 0)
        c.setFont("Nunito", 8)
        c.drawString(x + 58, top - 40, ev["ref"])

    footer(c, 11, "Answer key")
    c.showPage()


def build():
    missing = [ev["art"] for ev in EVENTS if not os.path.exists(art_path(ev))]
    if missing:
        raise SystemExit(f"Missing art: {missing}")
    if sorted(PICTURE_ORDER) != list(range(1, 21)) or sorted(MATCH_ORDER) != list(range(1, 21)):
        raise SystemExit("Card orders must include each event once")

    os.makedirs(os.path.dirname(OUT_PDF), exist_ok=True)
    c = canvas.Canvas(OUT_PDF, pagesize=letter)
    c.setTitle("The Life of Jesus Christ — Scripture Timeline and Matching Cards")
    c.setAuthor("Stewart Homeschooling Resources")

    page_parent(c)
    page_board(c, 2, 1)
    page_board(c, 3, 2)
    for i in range(5):
        page_pictures(c, 4 + i, PICTURE_ORDER[i * 4:(i + 1) * 4])
    for i in range(2):
        page_matches(c, 9 + i, MATCH_ORDER[i * 10:(i + 1) * 10])
    page_answer(c)
    c.save()
    print(OUT_PDF, "pages", TOTAL)


if __name__ == "__main__":
    build()
