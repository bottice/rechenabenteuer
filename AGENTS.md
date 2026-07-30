# Mathematik-Arbeitsblätter für die 2. Klasse

## Zielgruppe und Sprache

- Zielgruppe: 2. Klasse einer Grundschule in Bayern.
- Alle Aufgabenstellungen werden in kurzem, natürlichem Deutsch geschrieben.
- Verwende vertraute Alltagssituationen und erkläre unbekannte Begriffe.
- Lass ausreichend Platz für handschriftliche Rechnungen und Antwortsätze.

## Mathematischer Rahmen

- Addition und Subtraktion im Zahlenraum bis 100.
- Multiplikation mit Faktoren von 1 bis 10.
- Keine negativen Ergebnisse.
- Keine Division, sofern sie nicht ausdrücklich angefordert wird.
- Mehrschrittige Aufgaben haben höchstens drei Rechenschritte.
- Jede Sachaufgabe muss eindeutig lösbar sein.
- Geldbeträge werden standardmäßig in ganzen Euro angegeben.

## Aufbau einer Seite

- A4-Hochformat mit 12 bis 15 mm Sicherheitsrand.
- Oben steht eine Alltagsszene mit zwei Informationstafeln.
- Darunter folgen fünf nummerierte Aufgaben.
- Mischung aus Ablesen, Sachrechnen, Rechnen mit mehreren Schritten,
  Multiplikation und einer offenen Aufgabe „Kann das stimmen?“.
- Helle Akzentfarben; alle Inhalte müssen auch in Graustufen lesbar bleiben.
- Verwende ausschließlich originale Illustrationen und Texte.
- Kopiere keine Logos, Figuren, Formulierungen oder Seitenlayouts aus Schulbüchern.

## Qualitätssicherung

- Prüfe jede Rechnung programmgesteuert.
- Prüfe, dass alle Angaben, die zur Lösung benötigt werden, auf der Seite stehen.
- Erzeuge immer eine Schülerfassung und eine getrennte Lösungsfassung.
- Rendere die fertigen PDFs als PNG und kontrolliere Überlappungen, abgeschnittene
  Texte, zu kleine Schrift und unzureichenden Schreibraum.
- Lege endgültige PDFs in `output/pdf/` und Prüfbilder in `tmp/pdfs/` ab.

## Befehle

```bash
python3 scripts/generate.py --theme baeckerei
```

Danach beide Dateien aus `build/` mit dem LaTeX-Compile-Skill und XeLaTeX
kompilieren. PDFs kommen nach `output/pdf/latex/`. Abschließend mit Poppler nach
`tmp/pdfs/latex/` rendern und visuell prüfen.
