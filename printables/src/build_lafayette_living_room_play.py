#!/usr/bin/env python3
"""Build the living-room play: The Boy Who Sailed for Liberty.

Stewart Homeschooling Resources. Original script. Black-and-white, ink-light, US Letter.
"""
from __future__ import annotations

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
)

OUT_PDF = os.path.join(ROOT, "printables", "lafayette-living-room-play.pdf")
TOTAL = 9


def start_page(c, kicker, title, subtitle=None):
    header_bar(c, kicker)
    y = PAGE_H - 58
    c.setFont("Fraunces-Bold", 18)
    c.drawString(MARGIN, y, title)
    y -= 16
    if subtitle:
        c.setFillColorRGB(0.25, 0.25, 0.25)
        used = draw_wrapped(c, subtitle, MARGIN, y, "Nunito", 10, PAGE_W - 2 * MARGIN, 13)
        c.setFillColorRGB(0, 0, 0)
        y -= used + 8
    else:
        y -= 8
    return y


def section(c, y, title):
    c.setFont("Fraunces-Bold", 12)
    c.drawString(MARGIN, y, title)
    return y - 15


def body(c, y, text, size=10, leading=13, indent=0):
    return y - draw_wrapped(c, text, MARGIN + indent, y, "Nunito", size, PAGE_W - 2 * MARGIN - indent, leading) - 6


def bullet(c, y, text, size=10, leading=13):
    c.setFont("Nunito-Bold", size)
    c.drawString(MARGIN, y, "•")
    used = draw_wrapped(c, text, MARGIN + 12, y, "Nunito", size, PAGE_W - 2 * MARGIN - 12, leading)
    return y - used - 4


def speaker(c, y, who, line, note=None):
    c.setFont("Nunito-Bold", 10)
    c.drawString(MARGIN, y, who)
    y -= 12
    y = body(c, y, line, size=10, leading=12.5, indent=12)
    if note:
        c.setFillColorRGB(0.3, 0.3, 0.3)
        y = body(c, y, note, size=8.5, leading=11, indent=12)
        c.setFillColorRGB(0, 0, 0)
    return y


def stage(c, y, text):
    c.setFillColorRGB(0.28, 0.28, 0.28)
    y = body(c, y, "〔 " + text + " 〕", size=9, leading=12)
    c.setFillColorRGB(0, 0, 0)
    return y


def page_cover(c):
    y = start_page(
        c,
        "January  ·  Month 5  ·  Living-room play",
        "The Boy Who Sailed for Liberty",
        "An original ten-minute play about young Lafayette, the ship Victoire, and a friendship with George Washington. Eliza can direct and read a main part. Ian and Luke have actions and short repeat-after-me lines. Theo has a non-speaking job.",
    )
    y = section(c, y, "Who does what")
    roles = [
        "Eliza, age 8 — Director, and Lafayette. She reads the longer lines, cues the others, and keeps the ship moving.",
        "Ian, age 6 — George Washington. He stands tall, listens, and repeats short lines after Eliza.",
        "Luke, age 4 — Captain of the Victoire. He marches, points, and repeats very short lines.",
        "Theo, age 2 — Bell ringer and flag waver. He does not need to speak. He rings when Eliza points, and waves at the end.",
        "A grown-up — Stage helper. Hold the script if needed, keep couch cushions safe, and cheer.",
    ]
    for r in roles:
        y = bullet(c, y, r)

    y -= 4
    y = section(c, y, "How to play")
    tips = [
        "Read the play once at breakfast or snack. Then act it. The whole play takes about ten minutes.",
        "Eliza may hold this packet. She can say, “Repeat after me,” whenever Ian or Luke has a short line.",
        "If a line is skipped, keep going. The actions tell the story too.",
        "No costumes are required. A paper hat, a scarf, or a wooden spoon can stand in for a sword that stays pretend and gentle.",
        "Stop while it is still fun. You may play only the voyage scene on a short day.",
    ]
    for t in tips:
        y = bullet(c, y, t)

    y -= 8
    box_h = 92
    rounded_box(c, MARGIN, y - box_h, PAGE_W - 2 * MARGIN, box_h, 6)
    c.setFont("Fraunces-Bold", 12)
    c.drawString(MARGIN + 12, y - 20, "The true thread")
    draw_wrapped(
        c,
        "In 1777 a nineteen-year-old French nobleman, the Marquis de Lafayette, crossed the Atlantic to help the American cause. He offered to serve without pay. He met George Washington, and the older general treated him like a trusted young friend. After the play, a short page tells what really happened, in plain words.",
        MARGIN + 12,
        y - 38,
        "Nunito",
        10,
        PAGE_W - 2 * MARGIN - 24,
        13,
    )
    footer(c, 1, TOTAL, "Living-room play")
    c.showPage()


def page_props(c):
    y = start_page(
        c,
        "January  ·  Props and stage",
        "Household props and a simple stage",
        "Use what you already have. Nothing needs to be bought.",
    )
    y = section(c, y, "Props list")
    props = [
        "Couch-cushion ship: two or three sofa cushions in a row on the rug. A broom or wrapping-paper tube can be the mast. A pillowcase or dish towel is the sail.",
        "Paper flag: a sheet of paper colored or marked with stripes, taped to a ruler, straw, or wooden spoon. Theo waves this.",
        "Bell: a real small bell, a metal spoon tapped on a cup, or a toy bell. Theo rings this.",
        "Spyglass: a paper-towel tube, or two cupped hands.",
        "Letter or “orders”: any envelope or folded paper for the king’s no, and later for Congress.",
        "Philadelphia chairs: two chairs side by side become the meeting room.",
        "Optional plastic animals: ship’s mice, or a harbor dog. They do not need lines.",
    ]
    for p in props:
        y = bullet(c, y, p)

    y -= 4
    y = section(c, y, "Stage map")
    # simple floor plan
    plan_y = y - 150
    rounded_box(c, MARGIN, plan_y, PAGE_W - 2 * MARGIN, 150, 6)
    c.setFont("Nunito-Bold", 8)
    c.drawString(MARGIN + 10, plan_y + 136, "LIVING ROOM, looking from the audience sofa")
    # France
    c.rect(MARGIN + 16, plan_y + 28, 140, 96, stroke=1, fill=0)
    c.setFont("Nunito-Bold", 9)
    c.drawCentredString(MARGIN + 86, plan_y + 108, "FRANCE")
    c.setFont("Nunito", 8)
    c.drawCentredString(MARGIN + 86, plan_y + 94, "a chair or the hearth")
    c.drawCentredString(MARGIN + 86, plan_y + 82, "Lafayette starts here")
    # ocean
    c.rect(MARGIN + 176, plan_y + 28, 180, 96, stroke=1, fill=0)
    c.setFont("Nunito-Bold", 9)
    c.drawCentredString(MARGIN + 266, plan_y + 108, "OCEAN")
    c.setFont("Nunito", 8)
    c.drawCentredString(MARGIN + 266, plan_y + 94, "couch-cushion ship")
    c.drawCentredString(MARGIN + 266, plan_y + 82, "Theo’s bell beside it")
    # America
    c.rect(MARGIN + 376, plan_y + 28, 140, 96, stroke=1, fill=0)
    c.setFont("Nunito-Bold", 9)
    c.drawCentredString(MARGIN + 446, plan_y + 108, "AMERICA")
    c.setFont("Nunito", 8)
    c.drawCentredString(MARGIN + 446, plan_y + 94, "two chairs = Philadelphia")
    c.drawCentredString(MARGIN + 446, plan_y + 82, "Washington waits here")
    c.setFont("Nunito", 8)
    c.drawString(MARGIN + 16, plan_y + 12, "Audience sits on the sofa with no cushions, or on the floor. Walk left to right: France → ocean → America.")
    y = plan_y - 16

    y = section(c, y, "Safety and kindness")
    for t in [
        "Cushions stay on the floor. No jumping from furniture.",
        "The spyglass is for looking, never for poking.",
        "Theo may wander. If he rings the bell early, smile and use it: “The ship’s bell says we are ready.”",
    ]:
        y = bullet(c, y, t)

    footer(c, 2, TOTAL, "Props and stage")
    c.showPage()


def page_script_1(c):
    y = start_page(c, "January  ·  Script  ·  pages 3–6", "Scene 1  ·  A young man in France")
    y = stage(c, y, "Eliza stands in France. She holds the folded paper. Ian and Luke wait off to the America side. Theo sits by the bell.")
    y = speaker(c, y, "ELIZA (as Director)", "Welcome to our living room. Today we sail with Lafayette. Repeat after me when I point to you.")
    y = speaker(c, y, "ELIZA (as Lafayette)", "My name is Lafayette. I am nineteen. I live in France. Across the ocean, Americans are trying to govern themselves. I want to help.")
    y = speaker(c, y, "ELIZA (as Director)", "Luke, you are the captain. March in place and say: Ahoy!")
    y = speaker(c, y, "LUKE (Captain)", "Ahoy!", "Eliza may say the word first. Luke repeats it.")
    y = speaker(c, y, "ELIZA (as Lafayette)", "Captain, I need a ship. A fast one. Can you find me a ship?")
    y = speaker(c, y, "LUKE (Captain)", "I find a ship!", "He points to the couch cushions.")
    y = speaker(c, y, "ELIZA (as Director)", "Theo, ring the bell once. That means the ship is ready.")
    y = stage(c, y, "Theo rings. Everyone claps once.")
    y = speaker(c, y, "ELIZA (as Lafayette)", "The king says I must stay home. He sent this paper: NO. But I believe this cause is just. I will go quietly, and I will pay for the voyage myself.")
    y = speaker(c, y, "ELIZA (as Director)", "Ian, practice standing tall. You will be Washington soon. For now, wave from America and say: We need friends.")
    y = speaker(c, y, "IAN (Washington)", "We need friends.")
    y = speaker(c, y, "ELIZA (as Lafayette)", "Then I will come as a friend. Not for gold. For liberty.")

    y -= 4
    y = section(c, y, "Scene 2  ·  The ship Victoire")
    y = stage(c, y, "Lafayette and the Captain step onto the cushions. If a cushion slides, that is part of the joke.")
    y = speaker(c, y, "LUKE (Captain)", "All aboard!")
    y = speaker(c, y, "ELIZA (as Lafayette)", "What is our ship’s name?")
    y = speaker(c, y, "ELIZA (as Director)", "Everyone say: Victoire! It means Victory.")
    y = speaker(c, y, "ALL who can", "Victoire!")
    y = speaker(c, y, "LUKE (Captain)", "Cushions are wiggly!")
    y = speaker(c, y, "ELIZA (as Lafayette)", "Then we shall be brave sailors on a wiggly sea. Captain, which way is America?")
    footer(c, 3, TOTAL, "Script")
    c.showPage()


def page_script_2(c):
    y = start_page(c, "January  ·  Script", "Scene 2, continued  ·  Leaving harbor")
    y = speaker(c, y, "LUKE (Captain)", "That way!", "He points toward the two chairs.")
    y = speaker(c, y, "ELIZA (as Director)", "Theo, ring the bell two times. Dong. Dong. We are leaving harbor.")
    y = stage(c, y, "Theo rings twice. The Captain holds up the towel sail.")
    y -= 2
    y = section(c, y, "Scene 3  ·  Across the Atlantic")
    y = stage(c, y, "The ship rocks. Eliza and Luke sway. Ian stays in America, watching with the spyglass if he likes.")
    y = speaker(c, y, "ELIZA (as Lafayette)", "Day after day, only water. I practice English so I can greet General Washington. Good morning. I am Lafayette.")
    y = speaker(c, y, "LUKE (Captain)", "Good morning, fish!")
    y = speaker(c, y, "ELIZA (as Lafayette)", "Not the fish, Captain. The general. Still, the fish are good listeners.")
    y = speaker(c, y, "ELIZA (as Director)", "Ian, look through the spyglass from America. Do you see a ship? Say: I see a sail.")
    y = speaker(c, y, "IAN (Washington)", "I see a sail.")
    y = speaker(c, y, "LUKE (Captain)", "Land ho? Is that a plant?")
    y = speaker(c, y, "ELIZA (as Lafayette)", "If it is a houseplant, it is a very small America. Look again, Captain.")
    y = speaker(c, y, "LUKE (Captain)", "Land ho! Real land!")
    y = speaker(c, y, "ELIZA (as Director)", "Theo, ring the bell three times. We have arrived.")
    y = stage(c, y, "Theo rings. Lafayette and the Captain step off the cushions onto the America side. They wobble on purpose, then stand straight.")
    y = speaker(c, y, "ELIZA (as Lafayette)", "We left France in the spring of 1777. After many weeks at sea, we landed in South Carolina. My legs feel like jelly, but my promise is firm.")
    footer(c, 4, TOTAL, "Script")
    c.showPage()


def page_script_3(c):
    y = start_page(c, "January  ·  Script", "Scene 4  ·  Philadelphia")
    y = stage(c, y, "Lafayette walks to the two chairs. Ian sits or stands as Washington. Luke may be a busy street helper, carrying the flag to Theo.")
    y = speaker(c, y, "ELIZA (as Lafayette)", "I have come to Congress. I will serve without pay. I ask only to help.")
    y = speaker(c, y, "ELIZA (as Director)", "Ian, you may nod like a serious Congress, then become Washington. Put on your tallest posture.")
    y = speaker(c, y, "IAN (Washington)", "Welcome, friend.")
    y = speaker(c, y, "ELIZA (as Lafayette)", "General Washington, I have wanted to meet you. I am young. I will learn. I will stay.")
    y = speaker(c, y, "IAN (Washington)", "Stay with us.")
    y = speaker(c, y, "ELIZA (as Lafayette)", "You are very tall, General.")
    y = speaker(c, y, "IAN (Washington)", "You are very brave.")
    y = speaker(c, y, "ELIZA (as Director)", "Luke, march once around the chairs and say: Hip hip!")
    y = speaker(c, y, "LUKE (Captain)", "Hip hip!")
    y = speaker(c, y, "ELIZA (as Director)", "Everyone answer: Hooray!")
    y = speaker(c, y, "ALL who can", "Hooray!")
    y -= 2
    y = section(c, y, "Scene 5  ·  Friends in a hard year")
    y = stage(c, y, "Keep this scene gentle. No battle noises are required. The friends share a plan and a cloak or blanket if you have one.")
    y = speaker(c, y, "ELIZA (as Lafayette)", "The work is hard. Some days are cold. Some days are long. I will not run back to the ship.")
    y = speaker(c, y, "IAN (Washington)", "We stay together.")
    y = speaker(c, y, "ELIZA (as Lafayette)", "When I did not yet know all the English words, you were patient. When I made a mistake, you taught me.")
    y = speaker(c, y, "IAN (Washington)", "Friends teach friends.")
    y = speaker(c, y, "ELIZA (as Director)", "Luke, bring the paper flag to Theo. Theo may wave it slowly.")
    y = stage(c, y, "Luke carries the flag. Theo waves. If Theo keeps the flag, that is allowed.")
    y = speaker(c, y, "LUKE (Captain)", "Flag up!")
    y = speaker(c, y, "ELIZA (as Lafayette)", "Later I will sail home and ask France to send ships and soldiers. Help across the ocean matters. Washington cannot do every task alone.")
    y = speaker(c, y, "IAN (Washington)", "Thank you, Lafayette.")
    y = speaker(c, y, "ELIZA (as Lafayette)", "Thank you, General. You treated me like family.")
    footer(c, 5, TOTAL, "Script")
    c.showPage()


def page_script_4(c):
    y = start_page(c, "January  ·  Script", "Scene 6  ·  Curtain")
    y = speaker(c, y, "ELIZA (as Director)", "Our play is almost done. Let us remember three true things.")
    y = speaker(c, y, "ELIZA (as Director)", "One: Lafayette sailed in 1777, when he was nineteen.")
    y = speaker(c, y, "IAN and LUKE", "Nineteen!", "Repeat after Eliza.")
    y = speaker(c, y, "ELIZA (as Director)", "Two: the ship was called Victoire.")
    y = speaker(c, y, "IAN and LUKE", "Victoire!")
    y = speaker(c, y, "ELIZA (as Director)", "Three: Washington and Lafayette became friends.")
    y = speaker(c, y, "IAN and LUKE", "Friends!")
    y = speaker(c, y, "ELIZA (as Director)", "Theo, ring the bell. Wave the flag. Company, bow.")
    y = stage(c, y, "Theo rings and waves. Everyone bows. Grown-ups applaud. Offer water and a stretch.")
    y -= 8
    rounded_box(c, MARGIN, y - 88, PAGE_W - 2 * MARGIN, 88, 6)
    c.setFont("Fraunces-Bold", 12)
    c.drawString(MARGIN + 12, y - 20, "After the bow")
    draw_wrapped(
        c,
        "Put the cushions back on the sofa. If the children want one more minute, Luke can sail the ship from France to America again while Theo rings the bell. Then turn to the true-story page.",
        MARGIN + 12,
        y - 38,
        "Nunito",
        10,
        PAGE_W - 2 * MARGIN - 24,
        13,
    )
    footer(c, 6, TOTAL, "Script")
    c.showPage()


def page_cues(c):
    y = start_page(
        c,
        "January  ·  Cue card",
        "Eliza’s one-page cue card",
        "If the full script feels long, direct from this page. The story stays the same.",
    )
    cues = [
        ("1. France", "Lafayette wants to help. King says no. Luke: “Ahoy!” Theo rings once."),
        ("2. Ship", "Cushions become Victoire. All say “Victoire!” Luke: “That way!” Theo rings twice."),
        ("3. Ocean", "Lafayette practices English. Ian: “I see a sail.” Luke: “Land ho!” Theo rings three times."),
        ("4. America", "Lafayette will serve without pay. Ian: “Welcome, friend.” / “Stay with us.” Luke: “Hip hip!” All: “Hooray!”"),
        ("5. Friends", "Ian: “We stay together.” / “Friends teach friends.” Luke brings the flag. Theo waves."),
        ("6. Curtain", "Remember: nineteen, Victoire, friends. Theo rings and waves. Bow."),
    ]
    for title, text in cues:
        rounded_box(c, MARGIN, y - 52, PAGE_W - 2 * MARGIN, 52, 5)
        c.setFont("Nunito-Bold", 10)
        c.drawString(MARGIN + 10, y - 16, title)
        draw_wrapped(c, text, MARGIN + 10, y - 32, "Nunito", 10, PAGE_W - 2 * MARGIN - 20, 12)
        y -= 60

    y -= 4
    y = section(c, y, "Repeat-after-me bank")
    y = body(c, y, "Luke: Ahoy!  ·  All aboard!  ·  That way!  ·  Land ho!  ·  Hip hip!  ·  Flag up!")
    y = body(c, y, "Ian: We need friends.  ·  I see a sail.  ·  Welcome, friend.  ·  Stay with us.  ·  You are very brave.  ·  We stay together.  ·  Friends teach friends.  ·  Thank you, Lafayette.")
    y = body(c, y, "Theo: ring when pointed to; wave the paper flag. No words required.")
    y -= 8
    rounded_box(c, MARGIN, y - 78, PAGE_W - 2 * MARGIN, 78, 6)
    c.setFont("Fraunces-Bold", 11)
    c.drawString(MARGIN + 12, y - 18, "If you have two extra minutes")
    draw_wrapped(
        c,
        "Eliza asks: Why did Lafayette go if the king said no? Ian answers in his own words. Luke shows how the cushions made a ship. Theo rings once more if he wants to. Then put the cushions back on the sofa.",
        MARGIN + 12,
        y - 36,
        "Nunito",
        9.5,
        PAGE_W - 2 * MARGIN - 24,
        12,
    )
    footer(c, 7, TOTAL, "Cue card")
    c.showPage()


def page_history(c):
    y = start_page(
        c,
        "January  ·  After the play",
        "What really happened",
        "A short, true telling for the family. The play is make-believe theater. These facts are not.",
    )
    paragraphs = [
        "Marie-Joseph Paul Yves Roch Gilbert du Motier was born on September 6, 1757, in France. He became the Marquis de Lafayette. People often simply call him Lafayette.",
        "In 1775 he heard that the American colonies were resisting British rule. He believed their cause was liberty under law. King Louis XVI did not want a French officer rushing off to that war, and Lafayette was told not to go.",
        "Lafayette was nineteen in 1777. He bought and fitted out a ship, which he named La Victoire, meaning Victory. He sailed from Spain in April 1777, because leaving from a French port would have been harder after the king’s refusal. After a long Atlantic crossing he landed near Georgetown, South Carolina, in June 1777.",
        "He traveled north to Philadelphia, where Congress was meeting. At first Congress was tired of foreign officers asking for high rank. Lafayette offered to serve as a volunteer, without pay. Congress made him a major general. The rank was real; at first he had no troops of his own to command.",
        "In the summer of 1777 Lafayette met General George Washington. Washington was forty-five. Lafayette was nineteen. They came to trust each other. Washington had no son of his own, and he treated Lafayette with a fatherly care. Lafayette respected Washington’s steadiness.",
        "Lafayette was wounded in the leg at the Battle of Brandywine in September 1777, while helping rally American troops. He stayed with the army through the hard winter at Valley Forge. Later he returned to France and urged King Louis XVI to send more help. French ships and soldiers did come, and that help mattered at Yorktown in 1781.",
        "The friendship lasted. Years later Lafayette visited the United States again and stood at Washington’s tomb. Americans remembered him as a friend who crossed an ocean when the cause looked uncertain.",
    ]
    for p in paragraphs:
        y = body(c, y, p, size=10, leading=13)
        if y < 70:
            break

    footer(c, 8, TOTAL, "What really happened")
    c.showPage()


def page_history_2(c):
    y = start_page(
        c,
        "January  ·  After the play",
        "Talk, draw, or retell",
        "Choose one. Stop while it is still pleasant. Pencil work is optional.",
    )
    y = section(c, y, "Questions")
    for q in [
        "Why did Lafayette sail even after the king said no?",
        "What did he offer Congress besides his sword arm? (He offered to serve without pay.)",
        "How old was Lafayette when he met Washington? How old was Washington?",
        "Who in our play had a job with no words? Why can a bell or a flag still tell part of a story?",
        "What is one way a friend can help without being the tallest or the oldest person in the room?",
    ]:
        y = bullet(c, y, q)

    y -= 4
    y = section(c, y, "Gentle follow-ups")
    for t in [
        "Luke: rebuild the cushion ship and sail it from France to America on the rug.",
        "Ian: draw the Victoire, the bell, or Washington’s tall hat. Label with help if he wants.",
        "Eliza: retell the voyage in six sentences, then let Ian and Luke act the landing again.",
        "Theo: wave the paper flag while someone says, “Friends.”",
        "Family: find France, Spain, the Atlantic Ocean, South Carolina, and Philadelphia on a map or globe.",
    ]:
        y = bullet(c, y, t)

    y -= 8
    box_h = 96
    rounded_box(c, MARGIN, y - box_h, PAGE_W - 2 * MARGIN, box_h, 6)
    c.setFont("Fraunces-Bold", 12)
    c.drawString(MARGIN + 12, y - 20, "A note on the jokes")
    draw_wrapped(
        c,
        "The wiggly cushions, the houseplant “land,” and the fish who listen to English practice are play-jokes we invented for the living room. Lafayette’s age, the ship’s name, the 1777 voyage, the landing in South Carolina, the offer to serve without pay, and the friendship with Washington are historical.",
        MARGIN + 12,
        y - 38,
        "Nunito",
        10,
        PAGE_W - 2 * MARGIN - 24,
        13,
    )
    footer(c, 9, TOTAL, "Talk and retell")
    c.showPage()


def build():
    os.makedirs(os.path.dirname(OUT_PDF), exist_ok=True)
    c = canvas.Canvas(OUT_PDF, pagesize=(PAGE_W, PAGE_H))
    c.setTitle("Living-Room Play: The Boy Who Sailed for Liberty")
    c.setAuthor("Stewart Homeschooling Resources")
    page_cover(c)
    page_props(c)
    page_script_1(c)
    page_script_2(c)
    page_script_3(c)
    page_script_4(c)
    page_cues(c)
    page_history(c)
    page_history_2(c)
    c.save()
    print(OUT_PDF, "pages", TOTAL)


if __name__ == "__main__":
    build()
