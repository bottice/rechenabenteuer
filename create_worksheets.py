from pathlib import Path
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.pdfbase.pdfmetrics import stringWidth

OUT = Path(__file__).parent / "output" / "pdf"
OUT.mkdir(parents=True, exist_ok=True)
W, H = A4

SETS = [
    {
        "file": "01_streichelzoo.pdf", "title": "Ein Tag im Streichelzoo",
        "accent": colors.HexColor("#5E9F55"), "light": colors.HexColor("#EAF4E5"),
        "sign_title": "STREICHELZOO", "info": [
            ("Öffnungszeiten", ["Montag - Freitag", "9.00 - 16.00 Uhr", "Samstag - Sonntag", "10.00 - 18.00 Uhr"]),
            ("Eintritt", ["Erwachsene   7 EUR", "Kinder       4 EUR", "Familienkarte 18 EUR"]),
        ],
        "tasks": [
            ("1", "Lies das Schild.", ["a) Wann schließt der Zoo am Samstag?", "b) Wie viel kostet der Eintritt für ein Kind?"]),
            ("2", "Mia besucht mit ihrem Vater und ihrer Oma den Zoo.", ["Wie viel kostet der Eintritt zusammen?", "Rechnung: ___________________________   Antwort: __________________"]),
            ("3", "Im Gehege sind 28 Ziegen. 9 Ziegen gehen in den Stall.", ["Wie viele Ziegen bleiben draußen?", "Rechnung: ___________________________   Antwort: __________________"]),
            ("4", "6 Kinder füttern je 4 Möhren. Wie viele Möhren brauchen sie?", ["Rechnung: ___________________________   Antwort: __________________"]),
            ("5", "24 Apfelstücke werden gerecht auf 6 Schalen verteilt.", ["Wie viele Stücke liegen auf jeder Schale?  Rechnung: ______________"]),
        ], "art": "goat",
    },
    {
        "file": "02_baeckerei.pdf", "title": "Einkaufen in der Bäckerei",
        "accent": colors.HexColor("#D58A3A"), "light": colors.HexColor("#FFF0D9"),
        "sign_title": "BÄCKEREI SONNENKORN", "info": [
            ("Preisliste", ["Brezel       2 EUR", "Brötchen     1 EUR", "Kuchenstück  3 EUR"]),
            ("Angebot", ["6 Brötchen", "nur 5 EUR", "Geöffnet:", "7.00 - 17.00 Uhr"]),
        ],
        "tasks": [
            ("1", "Lies die Preisliste.", ["a) Was kostet ein Kuchenstück?", "b) Wann schließt die Bäckerei?"]),
            ("2", "Lina kauft 3 Brezeln und 2 Kuchenstücke.", ["Wie viel muss sie bezahlen?", "Rechnung: ___________________________   Antwort: __________________"]),
            ("3", "Am Morgen liegen 76 Brötchen im Korb. 28 werden verkauft.", ["Wie viele Brötchen sind noch da?", "Rechnung: ___________________________   Antwort: __________________"]),
            ("4", "5 Bleche tragen je 8 Brezeln. Wie viele Brezeln sind das?", ["Rechnung: ___________________________   Antwort: __________________"]),
            ("5", "32 Kekse werden gleichmäßig in 8 Tüten gepackt.", ["Wie viele Kekse kommen in jede Tüte?  Rechnung: __________________"]),
        ], "art": "bread",
    },
    {
        "file": "03_schwimmbad.pdf", "title": "Ferientag im Schwimmbad",
        "accent": colors.HexColor("#258DB5"), "light": colors.HexColor("#DDF4FA"),
        "sign_title": "WELLENBAD", "info": [
            ("Öffnungszeiten", ["Dienstag - Freitag", "10.00 - 18.00 Uhr", "Samstag - Sonntag", "9.00 - 19.00 Uhr"]),
            ("Eintritt", ["Erwachsene   6 EUR", "Kinder       3 EUR", "Zehnerkarte 25 EUR"]),
        ],
        "tasks": [
            ("1", "Lies das Schild.", ["a) Wann öffnet das Bad am Sonntag?", "b) Was kostet der Eintritt für ein Kind?"]),
            ("2", "Noah geht mit seiner Mutter und 2 Freunden schwimmen.", ["Wie viel kostet der Eintritt zusammen?", "Rechnung: ___________________________   Antwort: __________________"]),
            ("3", "Im Becken sind 43 Kinder. 17 Kinder gehen heraus.", ["Wie viele Kinder bleiben im Becken?", "Rechnung: ___________________________   Antwort: __________________"]),
            ("4", "7 Reihen haben je 5 Liegestühle. Wie viele sind es?", ["Rechnung: ___________________________   Antwort: __________________"]),
            ("5", "40 Schwimmringe werden auf 8 Gruppen verteilt.", ["Wie viele Ringe bekommt jede Gruppe?  Rechnung: __________________"]),
        ], "art": "fish",
    },
    {
        "file": "04_bauernhof.pdf", "title": "Besuch auf dem Bauernhof",
        "accent": colors.HexColor("#7E9A3D"), "light": colors.HexColor("#F0F5D9"),
        "sign_title": "HOF AM WALDRAND", "info": [
            ("Hofladen", ["Eier (6 Stück)  3 EUR", "Apfelsaft      2 EUR", "Honig           5 EUR"]),
            ("Tierfütterung", ["Beginn: 14.00 Uhr", "Ende:   15.00 Uhr", "Treffpunkt:", "vor dem Stall"]),
        ],
        "tasks": [
            ("1", "Lies die Tafeln.", ["a) Was kostet ein Glas Honig?", "b) Wann beginnt die Tierfütterung?"]),
            ("2", "Eine Familie kauft 2 Packungen Eier und 3 Flaschen Saft.", ["Wie viel bezahlt sie?", "Rechnung: ___________________________   Antwort: __________________"]),
            ("3", "Auf der Wiese stehen 67 Schafe. 29 gehen in den Stall.", ["Wie viele Schafe bleiben auf der Wiese?", "Rechnung: ___________________________   Antwort: __________________"]),
            ("4", "9 Hühner legen je 3 Eier. Wie viele Eier sind das?", ["Rechnung: ___________________________   Antwort: __________________"]),
            ("5", "36 Möhren werden gerecht an 9 Kaninchen verteilt.", ["Wie viele Möhren bekommt jedes Tier?  Rechnung: __________________"]),
        ], "art": "chicken",
    },
    {
        "file": "05_weltraummuseum.pdf", "title": "Forschen im Weltraummuseum",
        "accent": colors.HexColor("#6657A6"), "light": colors.HexColor("#ECE8FA"),
        "sign_title": "STERNENHAUS", "info": [
            ("Vorführungen", ["Raketenfilm  10.30 Uhr", "Sternenshow  13.00 Uhr", "Mondfilm     15.30 Uhr"]),
            ("Eintritt", ["Erwachsene   8 EUR", "Kinder       5 EUR", "Schulgruppe  4 EUR", "pro Kind"]),
        ],
        "tasks": [
            ("1", "Lies den Plan.", ["a) Wann beginnt die Sternenshow?", "b) Was kostet der Eintritt für ein Kind?"]),
            ("2", "Ben besucht mit seinem Vater und seiner Schwester das Museum.", ["Wie viel kostet der Eintritt zusammen?", "Rechnung: ___________________________   Antwort: __________________"]),
            ("3", "Im Saal sind 35 Plätze frei. 48 Plätze sind besetzt.", ["Wie viele Plätze hat der Saal insgesamt?", "Rechnung: ___________________________   Antwort: __________________"]),
            ("4", "8 Regale tragen je 6 Modellraketen. Wie viele sind es?", ["Rechnung: ___________________________   Antwort: __________________"]),
            ("5", "45 Sternkarten werden auf 5 Tische verteilt.", ["Wie viele Karten liegen auf jedem Tisch?  Rechnung: ______________"]),
        ], "art": "rocket",
    },
]

def rounded(c, x, y, w, h, fill, stroke=colors.white, r=8):
    c.setFillColor(fill); c.setStrokeColor(stroke); c.roundRect(x, y, w, h, r, fill=1, stroke=1)

def draw_art(c, kind, x, y, accent):
    c.saveState(); c.setLineWidth(2); c.setStrokeColor(colors.HexColor("#31424A"))
    if kind == "goat":
        c.setFillColor(colors.white); c.circle(x, y, 25, fill=1)
        c.circle(x-17, y+21, 8, fill=1); c.circle(x+17, y+21, 8, fill=1)
        c.line(x-18,y+18,x-28,y+33); c.line(x+18,y+18,x+28,y+33)
        c.setFillColor(colors.HexColor("#31424A")); c.circle(x-9,y+5,2,fill=1); c.circle(x+9,y+5,2,fill=1)
        c.line(x-5,y-9,x+5,y-9)
    elif kind == "bread":
        c.setFillColor(colors.HexColor("#E9B864")); c.ellipse(x-34,y-19,x+34,y+20,fill=1)
        for d in (-18,0,18): c.line(x+d-5,y+5,x+d+3,y+14)
    elif kind == "fish":
        c.setFillColor(colors.HexColor("#64C4DC")); c.ellipse(x-30,y-17,x+25,y+18,fill=1)
        c.wedge(x+13,y-24,x+54,y+24,120,120,fill=1); c.setFillColor(colors.white); c.circle(x-16,y+5,4,fill=1)
        c.setFillColor(colors.HexColor("#31424A")); c.circle(x-16,y+5,1.7,fill=1)
    elif kind == "chicken":
        c.setFillColor(colors.white); c.circle(x,y,25,fill=1); c.setFillColor(colors.HexColor("#E4B83F"))
        c.wedge(x+13,y-7,x+40,y+10,145,70,fill=1); c.setFillColor(colors.HexColor("#D95645"))
        c.circle(x-10,y+25,6,fill=1); c.circle(x,y+29,6,fill=1); c.circle(x+10,y+25,6,fill=1)
        c.setFillColor(colors.HexColor("#31424A")); c.circle(x-8,y+7,2,fill=1)
    else:
        c.translate(x, y); c.rotate(20)
        c.setFillColor(colors.white); c.roundRect(-16,-28,32,58,14,fill=1)
        c.setFillColor(accent); c.circle(0,11,8,fill=1); c.setFillColor(colors.HexColor("#E85D4A"))
        c.wedge(-18,-44,4,-18,245,50,fill=1); c.wedge(-4,-44,18,-18,245,50,fill=1)
    c.restoreState()

def fit_text(c, text, x, y, maxw, size=10, font="Helvetica"):
    while size > 7 and stringWidth(text, font, size) > maxw: size -= .25
    c.setFont(font, size); c.drawString(x, y, text)

def make_sheet(data, number):
    path = OUT / data["file"]; c = canvas.Canvas(str(path), pagesize=A4)
    c.setTitle(data["title"]); c.setAuthor("Übungsblätter Mathematik - Klasse 2")
    accent, light = data["accent"], data["light"]
    c.setFillColor(colors.HexColor("#FAFAF6")); c.rect(0,0,W,H,fill=1,stroke=0)
    c.setFillColor(accent); c.rect(0,H-62,W,62,fill=1,stroke=0)
    c.setFillColor(colors.white); c.setFont("Helvetica-Bold",20); c.drawString(36,H-39,data["title"])
    c.setFont("Helvetica",9); c.drawRightString(W-34,H-24,f"Mathematik 2. Klasse  |  Blatt {number}")
    c.drawRightString(W-34,H-42,"Name: ____________________   Datum: __________")

    rounded(c,34,H-220,W-68,140,light,accent,12)
    c.setFillColor(accent); c.setFont("Helvetica-Bold",16); c.drawString(52,H-105,data["sign_title"])
    draw_art(c,data["art"],W-88,H-125,accent)
    boxw=190
    for i,(head,lines) in enumerate(data["info"]):
        bx=52+i*(boxw+18); by=H-203
        rounded(c,bx,by,boxw,82,colors.white,accent,6)
        c.setFillColor(accent); c.setFont("Helvetica-Bold",10); c.drawString(bx+10,by+66,head)
        c.setFillColor(colors.HexColor("#263238")); c.setFont("Helvetica",9)
        for j,line in enumerate(lines): c.drawString(bx+10,by+50-j*13,line)

    y=H-252
    heights=[71,91,91,74,74]
    for (num,title,lines),hh in zip(data["tasks"],heights):
        c.setFillColor(light); c.roundRect(34,y-hh+8,W-68,hh,7,fill=1,stroke=0)
        c.setFillColor(accent); c.circle(52,y-7,11,fill=1,stroke=0)
        c.setFillColor(colors.white); c.setFont("Helvetica-Bold",10); c.drawCentredString(52,y-10,num)
        c.setFillColor(colors.HexColor("#1F2D33")); fit_text(c,title,72,y-11,W-118,10.2,"Helvetica-Bold")
        ty=y-30
        for line in lines:
            fit_text(c,line,72,ty,W-122,9.4,"Helvetica"); ty-=18
        y-=hh+5

    c.setFillColor(colors.HexColor("#647279")); c.setFont("Helvetica",7.5)
    c.drawString(35,18,"Rechne sorgfältig. Schreibe zu jeder Sachaufgabe einen Antwortsatz.")
    c.drawRightString(W-35,18,f"Übungsblatt {number} von 5")
    c.showPage(); c.save()
    return path

if __name__ == "__main__":
    for i, data in enumerate(SETS, 1):
        print(make_sheet(data, i))
