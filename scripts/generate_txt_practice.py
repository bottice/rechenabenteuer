from pathlib import Path
from textwrap import wrap


OUT = Path(__file__).resolve().parents[1] / "output" / "txt"

SHEETS = [
    {
        "title": "Im Tierpark",
        "boards": [
            ("Öffnungszeiten", ["Winter: 10–16 Uhr", "Sommer: 9–18 Uhr"]),
            ("Eintritt pro Person", ["Erwachsene: 6 €", "Kinder: 4 €", "Gruppe ab 5 Personen: 3 € pro Person"]),
        ],
        "tasks": [
            "Beantworte die Fragen.\n   a) Wann schließt der Tierpark im Winter?\n   b) Wann öffnet er im Sommer?\n   c) Was kostet der Eintritt für ein Kind?\n   d) Ab wie vielen Personen gilt der Gruppenpreis?",
            "Emil geht mit seiner Mutter und seiner Schwester in den Tierpark. Sie kaufen normale Eintrittskarten. Wie viel kostet der Eintritt zusammen?",
            "Im Gehege sind 46 Ziegen. 18 gehen in den Stall. Danach kommen 7 Ziegen wieder heraus. Wie viele Ziegen sind nun draußen?",
            "6 Kinder geben den Kaninchen je 4 Möhren. Wie viele Möhren sind das zusammen?",
            "Kann das stimmen? Eine Gruppe mit 5 Personen bezahlt zusammen 18 €. Begründe.",
        ],
        "answers": ["a) 16 Uhr; b) 9 Uhr; c) 4 €; d) ab 5 Personen", "6 + 4 + 4 = 14 €", "46 − 18 + 7 = 35 Ziegen", "6 · 4 = 24 Möhren", "Nein. 5 · 3 € = 15 €, nicht 18 €."],
        "checks": [(6 + 4 + 4, 14), (46 - 18 + 7, 35), (6 * 4, 24), (5 * 3, 15)],
    },
    {
        "title": "In der Bäckerei",
        "boards": [
            ("Preisliste", ["Brezel: 2 €", "Brötchen: 1 €", "Kuchenstück: 3 €"]),
            ("Öffnungszeiten", ["Montag–Freitag: 7–17 Uhr", "Samstag: 7–13 Uhr"]),
        ],
        "tasks": [
            "Beantworte die Fragen.\n   a) Was kostet eine Brezel?\n   b) Was kostet ein Kuchenstück?\n   c) Wann schließt die Bäckerei am Samstag?\n   d) An welchen Tagen ist sie bis 17 Uhr geöffnet?",
            "Lina kauft 3 Brezeln und 2 Kuchenstücke. Wie viel bezahlt sie?",
            "Am Morgen liegen 72 Brötchen im Korb. 26 werden verkauft. Dann kommen 15 frische Brötchen dazu. Wie viele liegen jetzt im Korb?",
            "Auf 7 Blechen liegen je 8 Brezeln. Wie viele Brezeln sind es?",
            "Kann das stimmen? Tom kauft 4 Brötchen und eine Brezel. Er bezahlt 7 €. Begründe.",
        ],
        "answers": ["a) 2 €; b) 3 €; c) 13 Uhr; d) Montag bis Freitag", "3 · 2 + 2 · 3 = 12 €", "72 − 26 + 15 = 61 Brötchen", "7 · 8 = 56 Brezeln", "Nein. 4 · 1 € + 2 € = 6 €."],
        "checks": [(3 * 2 + 2 * 3, 12), (72 - 26 + 15, 61), (7 * 8, 56), (4 * 1 + 2, 6)],
    },
    {
        "title": "Im Schwimmbad",
        "boards": [
            ("Öffnungszeiten", ["Dienstag–Freitag: 10–18 Uhr", "Samstag–Sonntag: 9–19 Uhr"]),
            ("Eintritt pro Person", ["Erwachsene: 7 €", "Kinder: 3 €", "Familienkarte: 18 €"]),
        ],
        "tasks": [
            "Beantworte die Fragen.\n   a) Wann öffnet das Bad am Sonntag?\n   b) Wann schließt es am Mittwoch?\n   c) Was kostet der Eintritt für ein Kind?\n   d) Was kostet eine Familienkarte?",
            "Noah geht mit seinem Vater und 2 Freunden schwimmen. Sie kaufen einzelne Karten. Wie viel kostet der Eintritt zusammen?",
            "Im Becken sind 38 Kinder. 14 gehen heraus. Später kommen 9 Kinder hinein. Wie viele Kinder sind jetzt im Becken?",
            "5 Reihen haben je 9 Liegestühle. Wie viele Liegestühle sind das?",
            "Kann das stimmen? Zwei Erwachsene und ein Kind bezahlen mit Einzelkarten 16 €. Begründe.",
        ],
        "answers": ["a) 9 Uhr; b) 18 Uhr; c) 3 €; d) 18 €", "7 + 3 + 3 = 13 €", "38 − 14 + 9 = 33 Kinder", "5 · 9 = 45 Liegestühle", "Nein. 2 · 7 € + 3 € = 17 €."],
        "checks": [(7 + 3 + 3, 13), (38 - 14 + 9, 33), (5 * 9, 45), (2 * 7 + 3, 17)],
    },
    {
        "title": "Auf dem Bauernhof",
        "boards": [
            ("Hofladen", ["6 Eier: 3 €", "Apfelsaft: 2 €", "Honig: 5 €"]),
            ("Tierfütterung", ["Beginn: 14 Uhr", "Ende: 15 Uhr", "Treffpunkt: vor dem Stall"]),
        ],
        "tasks": [
            "Beantworte die Fragen.\n   a) Was kostet ein Glas Honig?\n   b) Was kostet eine Flasche Apfelsaft?\n   c) Wann beginnt die Tierfütterung?\n   d) Wo ist der Treffpunkt?",
            "Eine Familie kauft 2 Packungen Eier und 3 Flaschen Apfelsaft. Wie viel bezahlt sie?",
            "Auf der Wiese stehen 67 Schafe. 29 gehen in den Stall. Danach kommen 8 Schafe zurück. Wie viele Schafe stehen nun auf der Wiese?",
            "9 Hühner legen je 3 Eier. Wie viele Eier sind das?",
            "Kann das stimmen? 4 Flaschen Apfelsaft und ein Glas Honig kosten zusammen 12 €. Begründe.",
        ],
        "answers": ["a) 5 €; b) 2 €; c) 14 Uhr; d) vor dem Stall", "2 · 3 + 3 · 2 = 12 €", "67 − 29 + 8 = 46 Schafe", "9 · 3 = 27 Eier", "Nein. 4 · 2 € + 5 € = 13 €."],
        "checks": [(2 * 3 + 3 * 2, 12), (67 - 29 + 8, 46), (9 * 3, 27), (4 * 2 + 5, 13)],
    },
    {
        "title": "Im Kino",
        "boards": [
            ("Filmzeiten", ["Waldabenteuer: 14 Uhr", "Roboterfreunde: 16 Uhr", "Sternenreise: 18 Uhr"]),
            ("Preise", ["Kinderkarte: 5 €", "Erwachsenenkarte: 8 €", "Kleine Tüte Popcorn: 3 €"]),
        ],
        "tasks": [
            "Beantworte die Fragen.\n   a) Wann beginnt „Roboterfreunde“?\n   b) Welcher Film beginnt um 18 Uhr?\n   c) Was kostet eine Kinderkarte?\n   d) Was kostet eine kleine Tüte Popcorn?",
            "Mara geht mit ihrem Vater und ihrem Bruder ins Kino. Wie viel kosten die Eintrittskarten zusammen?",
            "Im Kinosaal gibt es 80 Plätze. 54 sind besetzt. Kurz vor dem Film kommen noch 9 Personen. Wie viele Plätze bleiben frei?",
            "8 Reihen haben je 7 Sitze. Wie viele Sitze sind das?",
            "Kann das stimmen? Zwei Kinderkarten und 2 kleine Tüten Popcorn kosten 15 €. Begründe.",
        ],
        "answers": ["a) 16 Uhr; b) Sternenreise; c) 5 €; d) 3 €", "5 + 8 + 5 = 18 €", "80 − 54 − 9 = 17 Plätze", "8 · 7 = 56 Sitze", "Nein. 2 · 5 € + 2 · 3 € = 16 €."],
        "checks": [(5 + 8 + 5, 18), (80 - 54 - 9, 17), (8 * 7, 56), (2 * 5 + 2 * 3, 16)],
    },
    {
        "title": "In der Bücherei",
        "boards": [
            ("Öffnungszeiten", ["Montag: 12–17 Uhr", "Mittwoch: 10–18 Uhr", "Freitag: 12–16 Uhr"]),
            ("Ausleihe", ["Bücher: kostenlos", "Spiel: 2 €", "Hörbuch: 1 €"]),
        ],
        "tasks": [
            "Beantworte die Fragen.\n   a) Wann öffnet die Bücherei am Mittwoch?\n   b) Wann schließt sie am Freitag?\n   c) Was kostet ein Hörbuch?\n   d) Was kann man kostenlos ausleihen?",
            "Lea leiht 3 Spiele und 4 Hörbücher aus. Wie viel bezahlt sie?",
            "Im Regal stehen 63 Bücher. 21 werden ausgeliehen. Am Nachmittag werden 17 zurückgebracht. Wie viele Bücher stehen nun im Regal?",
            "6 Kisten enthalten je 9 Bilderbücher. Wie viele Bilderbücher sind das?",
            "Kann das stimmen? 5 Hörbücher und 2 Spiele kosten zusammen 8 €. Begründe.",
        ],
        "answers": ["a) 10 Uhr; b) 16 Uhr; c) 1 €; d) Bücher", "3 · 2 + 4 · 1 = 10 €", "63 − 21 + 17 = 59 Bücher", "6 · 9 = 54 Bilderbücher", "Nein. 5 · 1 € + 2 · 2 € = 9 €."],
        "checks": [(3 * 2 + 4, 10), (63 - 21 + 17, 59), (6 * 9, 54), (5 + 2 * 2, 9)],
    },
    {
        "title": "Auf dem Wochenmarkt",
        "boards": [
            ("Obststand", ["Korb Äpfel: 6 €", "Korb Birnen: 5 €", "Schale Erdbeeren: 4 €"]),
            ("Marktzeiten", ["Mittwoch: 8–13 Uhr", "Samstag: 8–14 Uhr"]),
        ],
        "tasks": [
            "Beantworte die Fragen.\n   a) Was kostet ein Korb Birnen?\n   b) Was kostet eine Schale Erdbeeren?\n   c) Wann schließt der Markt am Mittwoch?\n   d) An welchem Tag ist er bis 14 Uhr geöffnet?",
            "Frau Klein kauft 2 Körbe Äpfel und eine Schale Erdbeeren. Wie viel bezahlt sie?",
            "Der Händler hat 75 Äpfel. Er verkauft 28 und legt später 12 neue Äpfel hin. Wie viele Äpfel hat er nun?",
            "7 Kisten enthalten je 6 Melonen. Wie viele Melonen sind das?",
            "Kann das stimmen? Ein Korb Äpfel und 2 Körbe Birnen kosten zusammen 15 €. Begründe.",
        ],
        "answers": ["a) 5 €; b) 4 €; c) 13 Uhr; d) Samstag", "2 · 6 + 4 = 16 €", "75 − 28 + 12 = 59 Äpfel", "7 · 6 = 42 Melonen", "Nein. 6 € + 2 · 5 € = 16 €."],
        "checks": [(2 * 6 + 4, 16), (75 - 28 + 12, 59), (7 * 6, 42), (6 + 2 * 5, 16)],
    },
    {
        "title": "Im Spielzeugladen",
        "boards": [
            ("Preisliste", ["Ball: 7 €", "Puzzle: 9 €", "Auto: 6 €"]),
            ("Angebote", ["3 Murmeln: 2 €", "5 Sticker: 3 €", "Geschenkpapier: 1 €"]),
        ],
        "tasks": [
            "Beantworte die Fragen.\n   a) Was kostet ein Puzzle?\n   b) Was kostet ein Auto?\n   c) Wie viele Sticker enthält ein Angebot?\n   d) Was kostet Geschenkpapier?",
            "Paul kauft 2 Autos und einen Ball. Wie viel bezahlt er?",
            "Im Korb liegen 58 Bälle. 23 werden verkauft. Danach werden 14 neue Bälle geliefert. Wie viele Bälle liegen nun im Korb?",
            "10 Kinder bekommen je 5 Sticker. Wie viele Sticker werden gebraucht?",
            "Kann das stimmen? Ein Puzzle, ein Auto und Geschenkpapier kosten zusammen 15 €. Begründe.",
        ],
        "answers": ["a) 9 €; b) 6 €; c) 5 Sticker; d) 1 €", "2 · 6 + 7 = 19 €", "58 − 23 + 14 = 49 Bälle", "10 · 5 = 50 Sticker", "Nein. 9 € + 6 € + 1 € = 16 €."],
        "checks": [(2 * 6 + 7, 19), (58 - 23 + 14, 49), (10 * 5, 50), (9 + 6 + 1, 16)],
    },
    {
        "title": "Am Bahnhof",
        "boards": [
            ("Abfahrten", ["Zug nach Rosenheim: 9 Uhr", "Zug nach Augsburg: 11 Uhr", "Zug nach Nürnberg: 14 Uhr"]),
            ("Fahrkarten", ["Erwachsene: 9 €", "Kinder: 4 €", "Fahrradkarte: 3 €"]),
        ],
        "tasks": [
            "Beantworte die Fragen.\n   a) Wann fährt der Zug nach Augsburg?\n   b) Wohin fährt der Zug um 14 Uhr?\n   c) Was kostet eine Kinderfahrkarte?\n   d) Was kostet eine Fahrradkarte?",
            "Sofia fährt mit ihrer Mutter und ihrem Bruder. Wie viel kosten die Fahrkarten zusammen?",
            "Im Zug sitzen 44 Personen. 16 steigen aus. Danach steigen 23 Personen ein. Wie viele Personen sitzen nun im Zug?",
            "9 Wagen haben je 8 Fenster auf einer Seite. Wie viele Fenster sind das?",
            "Kann das stimmen? Ein Erwachsener und 2 Kinder bezahlen zusammen 18 €. Begründe.",
        ],
        "answers": ["a) 11 Uhr; b) nach Nürnberg; c) 4 €; d) 3 €", "4 + 9 + 4 = 17 €", "44 − 16 + 23 = 51 Personen", "9 · 8 = 72 Fenster", "Nein. 9 € + 2 · 4 € = 17 €."],
        "checks": [(4 + 9 + 4, 17), (44 - 16 + 23, 51), (9 * 8, 72), (9 + 2 * 4, 17)],
    },
    {
        "title": "Beim Schulfest",
        "boards": [
            ("Programm", ["Dosenwerfen: 10 Uhr", "Kinderchor: 12 Uhr", "Zaubershow: 15 Uhr"]),
            ("Essensstand", ["Saft: 2 €", "Brezel: 2 €", "Kuchenstück: 3 €"]),
        ],
        "tasks": [
            "Beantworte die Fragen.\n   a) Wann singt der Kinderchor?\n   b) Was beginnt um 15 Uhr?\n   c) Was kostet ein Saft?\n   d) Was kostet ein Kuchenstück?",
            "Ben kauft 3 Säfte und 2 Kuchenstücke. Wie viel bezahlt er?",
            "Für das Fest sind 90 Brezeln da. 37 werden verkauft. Später bringt der Bäcker noch 20. Wie viele Brezeln sind nun da?",
            "8 Tische haben je 6 Stühle. Wie viele Stühle sind das?",
            "Kann das stimmen? 2 Brezeln, 2 Säfte und ein Kuchenstück kosten zusammen 10 €. Begründe.",
        ],
        "answers": ["a) 12 Uhr; b) die Zaubershow; c) 2 €; d) 3 €", "3 · 2 + 2 · 3 = 12 €", "90 − 37 + 20 = 73 Brezeln", "8 · 6 = 48 Stühle", "Nein. 2 · 2 € + 2 · 2 € + 3 € = 11 €."],
        "checks": [(3 * 2 + 2 * 3, 12), (90 - 37 + 20, 73), (8 * 6, 48), (2 * 2 + 2 * 2 + 3, 11)],
    },
]


def validate():
    assert len(SHEETS) == 10
    for sheet in SHEETS:
        assert len(sheet["boards"]) == 2
        assert len(sheet["tasks"]) == len(sheet["answers"]) == 5
        for actual, expected in sheet["checks"]:
            assert actual == expected
            assert 0 <= actual <= 100


WIDTH = 91
ICONS = ["🐐", "🥨", "🏊", "🚜", "🎬", "📚", "🍎", "🧸", "🚆", "🎈"]


def centered(text):
    return text.center(WIDTH)


def info_box(boards):
    left_title, left_lines = boards[0]
    right_title, right_lines = boards[1]
    left_width, right_width = 42, 45
    rows = max(len(left_lines), len(right_lines))
    result = [
        f" ┌{'─' * left_width}┬{'─' * right_width}┐",
        f" │ {left_title:<{left_width - 1}}│ {right_title:<{right_width - 1}}│",
        f" ├{'─' * left_width}┼{'─' * right_width}┤",
    ]
    for row in range(rows):
        left = left_lines[row] if row < len(left_lines) else ""
        right = right_lines[row] if row < len(right_lines) else ""
        result.append(f" │ {left:<{left_width - 1}}│ {right:<{right_width - 1}}│")
    result.append(f" └{'─' * left_width}┴{'─' * right_width}┘")
    return result


def format_task(number, task):
    lines = task.splitlines()
    result = []
    if number == 1:
        result.append(f"1. {lines[0]}")
        result.append("")
        for question in lines[1:]:
            question = question.strip()
            if len(question) <= 58:
                result.append(f"   {question:<58} _________________________")
            else:
                result.append(f"   {question}")
                result.append("   " + " " * 58 + "_________________________")
            result.append("")
        return result

    first_prefix = f"{number}. "
    following_prefix = "   "
    paragraphs = task.splitlines()
    for paragraph_number, paragraph in enumerate(paragraphs):
        prefix = first_prefix if paragraph_number == 0 else following_prefix
        available = WIDTH - len(prefix) - 1
        wrapped = wrap(paragraph.strip(), width=available) or [""]
        for line_number, line in enumerate(wrapped):
            result.append((prefix if line_number == 0 else following_prefix) + line)
    result.append("")
    if number in (2, 3, 4):
        result.append("   Rechnung:  " + "[   ]" * 14)
        result.append("")
        result.append("   Antwort:   " + "_" * 68)
    else:
        result.append("   Begründung: " + "_" * 67)
        result.append("")
        result.append("               " + "_" * 67)
    return result


def student_text():
    parts = []
    for number, sheet in enumerate(SHEETS, 1):
        if number > 1:
            parts.append("\f")
        parts.extend([
            "=" * WIDTH,
            centered("Mathematik 2. Klasse"),
            "=" * WIDTH,
            "",
            centered(f"{ICONS[number - 1]}   {sheet['title']}   {ICONS[number - 1]}"),
            centered(f"Übungsblatt {number} von 10"),
            "",
            " Name: ________________________________    Datum: __________________",
            "",
        ])
        parts.extend(info_box(sheet["boards"]))
        parts.extend(["", "-" * WIDTH, ""])
        for task_number, task in enumerate(sheet["tasks"], 1):
            parts.extend(format_task(task_number, task))
            parts.append("")
        parts.append("=" * WIDTH)
    return "\n".join(parts) + "\n"


def solution_text():
    parts = []
    for number, sheet in enumerate(SHEETS, 1):
        if number > 1:
            parts.append("\f")
        parts.extend([
            "=" * WIDTH,
            centered("Lösungen – Mathematik 2. Klasse"),
            "=" * WIDTH,
            "",
            centered(f"Übungsblatt {number}: {sheet['title']}"),
            "",
        ])
        for task_number, answer in enumerate(sheet["answers"], 1):
            answer_lines = wrap(f"{task_number}. {answer}", width=WIDTH - 3)
            parts.extend(answer_lines)
            parts.append("")
        parts.append("=" * WIDTH)
    return "\n".join(parts) + "\n"


if __name__ == "__main__":
    validate()
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / "10_mathe_uebungsblaetter_schueler.txt").write_text(student_text(), encoding="utf-8")
    (OUT / "10_mathe_uebungsblaetter_loesungen.txt").write_text(solution_text(), encoding="utf-8")
    print("10 Übungsblätter und getrennte Lösungen erstellt.")
