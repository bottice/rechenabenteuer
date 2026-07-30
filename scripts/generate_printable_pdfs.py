from pathlib import Path

from reportlab.lib.colors import HexColor, black, white
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas

from generate_txt_practice import SHEETS


ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "output" / "pdf"
FONT_DIR = Path("/System/Library/Fonts/Supplemental")
PAGE_W, PAGE_H = A4
MARGIN = 36

PALETTES = [
    ("#4F7D49", "#EAF3E7"), ("#A86525", "#FAEEDC"),
    ("#267798", "#E2F2F7"), ("#6E7F35", "#EEF2DF"),
    ("#66528E", "#EEEAF6"), ("#397071", "#E5F1F0"),
    ("#A24E3A", "#F8E9E4"), ("#426F9C", "#E8F0F7"),
    ("#4D6286", "#E9EDF4"), ("#A05872", "#F6E8EE"),
]


def register_fonts():
    pdfmetrics.registerFont(TTFont("Worksheet", str(FONT_DIR / "Arial.ttf")))
    pdfmetrics.registerFont(TTFont("Worksheet-Bold", str(FONT_DIR / "Arial Bold.ttf")))


def wrap_text(text, font, size, width):
    words = text.split()
    lines, current = [], ""
    for word in words:
        candidate = word if not current else current + " " + word
        if pdfmetrics.stringWidth(candidate, font, size) <= width:
            current = candidate
        else:
            if current:
                lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


def rounded_box(c, x, y, w, h, fill, stroke, radius=7, line=0.8):
    c.setFillColor(fill)
    c.setStrokeColor(stroke)
    c.setLineWidth(line)
    c.roundRect(x, y, w, h, radius, fill=1, stroke=1)


def draw_header(c, number, title, accent):
    c.setFillColor(accent)
    c.rect(0, PAGE_H - 57, PAGE_W, 57, fill=1, stroke=0)
    c.setFillColor(white)
    c.setFont("Worksheet-Bold", 19)
    c.drawString(MARGIN, PAGE_H - 35, title)
    c.setFont("Worksheet", 8.5)
    c.drawRightString(PAGE_W - MARGIN, PAGE_H - 22, "Mathematik - 2. Klasse")
    c.drawRightString(PAGE_W - MARGIN, PAGE_H - 38, f"Übungsblatt {number} von 10")
    c.setFillColor(black)
    c.setFont("Worksheet", 9)
    c.drawString(MARGIN, PAGE_H - 72, "Name: ______________________________")
    c.drawRightString(PAGE_W - MARGIN, PAGE_H - 72, "Datum: __________________")


def draw_information(c, sheet, accent, pale):
    x, y, w, h = MARGIN, PAGE_H - 188, PAGE_W - 2 * MARGIN, 101
    rounded_box(c, x, y, w, h, pale, accent, radius=10, line=1)
    gap = 12
    box_w = (w - 3 * gap) / 2
    for index, (heading, lines) in enumerate(sheet["boards"]):
        bx = x + gap + index * (box_w + gap)
        by = y + 10
        rounded_box(c, bx, by, box_w, h - 20, white, accent, radius=6)
        c.setFillColor(accent)
        c.setFont("Worksheet-Bold", 10)
        c.drawString(bx + 10, by + h - 38, heading)
        c.setStrokeColor(accent)
        c.setLineWidth(0.5)
        c.line(bx + 10, by + h - 44, bx + box_w - 10, by + h - 44)
        c.setFillColor(black)
        c.setFont("Worksheet", 8.8)
        text_y = by + h - 59
        for line in lines:
            c.drawString(bx + 10, text_y, line.replace("–", "-"))
            text_y -= 13


def draw_task_number(c, number, cx, cy, accent):
    c.setFillColor(accent)
    c.circle(cx, cy, 10, fill=1, stroke=0)
    c.setFillColor(white)
    c.setFont("Worksheet-Bold", 9.5)
    c.drawCentredString(cx, cy - 3.2, str(number))


def draw_answer_line(c, x, y, width):
    c.setStrokeColor(HexColor("#6C7378"))
    c.setLineWidth(0.55)
    c.line(x, y, x + width, y)


def draw_calculation_grid(c, x, y, count=16):
    size = 14
    c.setStrokeColor(HexColor("#7B858B"))
    c.setLineWidth(0.55)
    for index in range(count):
        c.rect(x + index * size, y, size, size, fill=0, stroke=1)


def draw_student_task(c, number, text, x, y_top, w, h, accent, pale):
    rounded_box(c, x, y_top - h, w, h, pale, HexColor("#BCC4C8"), radius=7, line=0.55)
    draw_task_number(c, number, x + 17, y_top - 18, accent)
    text_x = x + 37
    usable_w = w - 49
    c.setFillColor(black)

    if number == 1:
        lines = text.splitlines()
        c.setFont("Worksheet-Bold", 9.6)
        c.drawString(text_x, y_top - 21, lines[0])
        row_y = y_top - 40
        c.setFont("Worksheet", 8.7)
        for question in lines[1:]:
            question = question.strip()
            c.drawString(text_x, row_y, question)
            start = max(text_x + 260, text_x + pdfmetrics.stringWidth(question, "Worksheet", 8.7) + 10)
            draw_answer_line(c, start, row_y - 2, x + w - 12 - start)
            row_y -= 15
        return

    c.setFont("Worksheet-Bold", 9.3)
    lines = wrap_text(text, "Worksheet-Bold", 9.3, usable_w)
    line_y = y_top - 20
    for line in lines:
        c.drawString(text_x, line_y, line)
        line_y -= 12

    if number in (2, 3, 4):
        grid_y = y_top - h + 31
        c.setFont("Worksheet", 8.5)
        c.drawString(text_x, grid_y + 3, "Rechnung:")
        draw_calculation_grid(c, text_x + 52, grid_y)
        c.drawString(text_x, y_top - h + 15, "Antwort:")
        draw_answer_line(c, text_x + 43, y_top - h + 13, usable_w - 43)
    else:
        c.setFont("Worksheet", 8.5)
        base = y_top - h + 31
        c.drawString(text_x, base + 2, "Begründung:")
        draw_answer_line(c, text_x + 59, base, usable_w - 59)
        draw_answer_line(c, text_x, base - 16, usable_w)


def make_student_pdf(path):
    c = Canvas(str(path), pagesize=A4)
    c.setTitle("10 Mathematik-Übungsblätter - Schülerfassung")
    c.setAuthor("Mathematik-Übungen, 2. Klasse")
    heights = [88, 100, 100, 88, 88]
    for number, sheet in enumerate(SHEETS, 1):
        accent, pale = map(HexColor, PALETTES[number - 1])
        draw_header(c, number, sheet["title"], accent)
        draw_information(c, sheet, accent, pale)
        top = PAGE_H - 202
        for task_number, (task, height) in enumerate(zip(sheet["tasks"], heights), 1):
            draw_student_task(c, task_number, task, MARGIN, top, PAGE_W - 2 * MARGIN, height, accent, pale)
            top -= height + 7
        c.setFillColor(HexColor("#596267"))
        c.setFont("Worksheet", 7.5)
        c.drawString(MARGIN, 17, "Rechne sorgfältig und schreibe zu jeder Sachaufgabe einen Antwortsatz.")
        c.drawRightString(PAGE_W - MARGIN, 17, f"Seite {number}")
        c.showPage()
    c.save()


def make_solution_pdf(path):
    c = Canvas(str(path), pagesize=A4)
    c.setTitle("Lösungen zu 10 Mathematik-Übungsblättern")
    c.setAuthor("Mathematik-Übungen, 2. Klasse")
    for number, sheet in enumerate(SHEETS, 1):
        accent, pale = map(HexColor, PALETTES[number - 1])
        draw_header(c, number, f"Lösungen: {sheet['title']}", accent)
        y = PAGE_H - 105
        for task_number, answer in enumerate(sheet["answers"], 1):
            height = 82 if task_number == 1 else 72
            rounded_box(c, MARGIN, y - height, PAGE_W - 2 * MARGIN, height, pale, HexColor("#BCC4C8"))
            draw_task_number(c, task_number, MARGIN + 18, y - 20, accent)
            c.setFillColor(black)
            c.setFont("Worksheet", 10)
            answer_lines = wrap_text(answer, "Worksheet", 10, PAGE_W - 2 * MARGIN - 55)
            line_y = y - 23
            for line in answer_lines:
                c.drawString(MARGIN + 39, line_y, line)
                line_y -= 15
            y -= height + 13
        c.setFillColor(HexColor("#596267"))
        c.setFont("Worksheet", 7.5)
        c.drawString(MARGIN, 17, "Lösungsfassung - nicht an die Schülerinnen und Schüler austeilen.")
        c.drawRightString(PAGE_W - MARGIN, 17, f"Seite {number}")
        c.showPage()
    c.save()


if __name__ == "__main__":
    register_fonts()
    OUT.mkdir(parents=True, exist_ok=True)
    student = OUT / "10_mathe_uebungsblaetter_schueler.pdf"
    solutions = OUT / "10_mathe_uebungsblaetter_loesungen.pdf"
    make_student_pdf(student)
    make_solution_pdf(solutions)
    print(student)
    print(solutions)
