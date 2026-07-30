const rounds = [
  {
    title: "Besuch im Tierpark",
    sceneAlt: "Illustrierter Eingang eines Tierparks",
    sceneImage: "/assets/tierpark-scene.png",
    boards: [
      { title: "Öffnungszeiten", rows: [{ label: "Winter", value: "10–16 Uhr" }, { label: "Sommer", value: "10–18 Uhr" }] },
      { title: "Eintritt", rows: [{ label: "Erwachsene", value: "6 €" }, { label: "Kinder", value: "4 €" }, { label: "Gruppe ab 5", value: "3 €" }] },
    ],
    tasks: [
      { type: "read", prompt: "Wann schließt der Tierpark im Winter?", answer: "16", suffix: "Uhr", hint: "Schau auf die Tafel „Öffnungszeiten“.", equationTokens: [], validation: { numbers: [16], operators: [], claim: 16 } },
      { type: "money", prompt: "Mia besucht mit ihrer Mutter und zwei Geschwistern den Tierpark. Wie viel kostet der Eintritt zusammen?", answer: "18", suffix: "€", hint: "Rechne zuerst den Eintritt für die drei Kinder aus.", equationTokens: ["1", "×", "6 €", "+", "3", "×", "4 €", "="], validation: { numbers: [1, 6, 3, 4], operators: ["*", "+", "*"], claim: 18 } },
      { type: "steps", prompt: "Im Gehege sind 6 Ziegen. 8 Schafe kommen dazu. Später gehen 3 Tiere in den Stall. Wie viele bleiben draußen?", answer: "11", suffix: "Tiere", hint: "Rechne 6 + 8 und ziehe danach 3 ab.", equationTokens: [], validation: { numbers: [6, 8, 3], operators: ["+", "-"], claim: 11 } },
      { type: "multiply", prompt: "Jede der 6 Ziegen bekommt 3 Möhren. Wie viele Möhren werden gebraucht?", answer: "18", suffix: "Möhren", hint: "Rechne 6 · 3.", equationTokens: ["6", "×", "3", "="], validation: { numbers: [6, 3], operators: ["*"], claim: 18 } },
      { type: "check", responseType: "binary", options: [], prompt: "Kann das stimmen? Eine Mutter mit drei Kindern bezahlt zusammen 20 €.", answer: "nein", suffix: "", hint: "Berechne den Preis und vergleiche ihn mit 20 €.", equationTokens: [], validation: { numbers: [1, 6, 3, 4], operators: ["*", "+", "*"], claim: 20, correctOption: 0 } },
    ],
  },
  {
    title: "Ein Morgen in der Bäckerei",
    sceneAlt: "Illustrierte freundliche Bäckerei mit Brot und Brezeln",
    sceneImage: "/assets/baeckerei-scene.png",
    boards: [
      { title: "Öffnungszeiten", rows: [{ label: "Mo–Fr", value: "7–18 Uhr" }, { label: "Samstag", value: "7–14 Uhr" }] },
      { title: "Preise", rows: [{ label: "Brezel", value: "2 €" }, { label: "Brötchen", value: "1 €" }, { label: "Apfelsaft", value: "3 €" }] },
    ],
    tasks: [
      { type: "read", prompt: "Wann schließt die Bäckerei am Samstag?", answer: "14", suffix: "Uhr", hint: "Schau auf die Tafel „Öffnungszeiten“.", equationTokens: [], validation: { numbers: [14], operators: [], claim: 14 } },
      { type: "money", prompt: "Lina kauft 3 Brezeln und 2 Apfelsäfte. Wie viel bezahlt sie?", answer: "12", suffix: "€", hint: "Berechne beide Preise und addiere sie.", equationTokens: ["3", "×", "2 €", "+", "2", "×", "3 €", "="], validation: { numbers: [3, 2, 2, 3], operators: ["*", "+", "*"], claim: 12 } },
      { type: "steps", prompt: "Im Korb liegen 24 Brötchen. 12 werden verkauft, dann kommen 8 frische dazu. Wie viele liegen jetzt im Korb?", answer: "20", suffix: "Brötchen", hint: "Ziehe zuerst 12 ab und addiere dann 8.", equationTokens: [], validation: { numbers: [24, 12, 8], operators: ["-", "+"], claim: 20 } },
      { type: "multiply", prompt: "Auf 5 Blechen liegen jeweils 6 Brezeln. Wie viele Brezeln sind es?", answer: "30", suffix: "Brezeln", hint: "Rechne 5 · 6.", equationTokens: ["5", "×", "6", "="], validation: { numbers: [5, 6], operators: ["*"], claim: 30 } },
      { type: "check", responseType: "number", options: [], prompt: "Ben behauptet: Vier Brezeln kosten 10 €. Verbessere seinen Fehler: Wie viel kosten sie wirklich?", answer: "8", suffix: "€", hint: "Nutze den Preis einer Brezel und rechne 4-mal so viel.", equationTokens: [], validation: { numbers: [4, 2], operators: ["*"], claim: 10, correctOption: 0 } },
    ],
  },
  {
    title: "Einkaufen auf dem Wochenmarkt",
    sceneAlt: "Illustrierter Wochenmarkt mit Obst- und Gemüseständen",
    sceneImage: "/assets/wochenmarkt-scene.png",
    boards: [
      { title: "Marktzeiten", rows: [{ label: "Mittwoch", value: "8–13 Uhr" }, { label: "Samstag", value: "8–15 Uhr" }] },
      { title: "Preise", rows: [{ label: "Apfelkorb", value: "4 €" }, { label: "Möhrenbund", value: "2 €" }, { label: "Blumenstrauß", value: "5 €" }] },
    ],
    tasks: [
      { type: "read", prompt: "Wann schließt der Markt am Samstag?", answer: "15", suffix: "Uhr", hint: "Schau auf die Tafel „Marktzeiten“.", equationTokens: [], validation: { numbers: [15], operators: [], claim: 15 } },
      { type: "money", prompt: "Emil kauft 2 Apfelkörbe und 3 Möhrenbunde. Wie viel bezahlt er?", answer: "14", suffix: "€", hint: "Berechne beide Preise und addiere sie.", equationTokens: ["2", "×", "4 €", "+", "3", "×", "2 €", "="], validation: { numbers: [2, 4, 3, 2], operators: ["*", "+", "*"], claim: 14 } },
      { type: "steps", prompt: "Am Stand liegen 35 Äpfel. 9 werden verkauft, dann kommen 12 dazu. Wie viele Äpfel liegen jetzt dort?", answer: "38", suffix: "Äpfel", hint: "Ziehe zuerst 9 ab und addiere dann 12.", equationTokens: [], validation: { numbers: [35, 9, 12], operators: ["-", "+"], claim: 38 } },
      { type: "multiply", prompt: "In 7 Kisten liegen jeweils 4 Kürbisse. Wie viele Kürbisse sind es?", answer: "28", suffix: "Kürbisse", hint: "Rechne 7 · 4.", equationTokens: ["7", "×", "4", "="], validation: { numbers: [7, 4], operators: ["*"], claim: 28 } },
      { type: "check", responseType: "multiple", options: ["2 × 4 € + 5 €", "2 + 4 € + 5 €", "4 × 5 €"], prompt: "Mia kauft zwei Apfelkörbe und einen Blumenstrauß. Welche Rechnung passt zu ihrem Einkauf?", answer: "0", suffix: "", hint: "Überlege: Was wird zweimal gekauft und was nur einmal?", equationTokens: [], validation: { numbers: [2, 4, 5], operators: ["*", "+"], claim: 13, correctOption: 0 } },
    ],
  },
];

const everydayScenes = [
  { title: "Nachmittag in der Bücherei", alt: "Illustrierte Kinderbücherei mit Bücherregalen", image: "/assets/buecherei-scene.png", board: "Ausleihzeiten", days: ["Mittwoch", "Samstag"], close: [17, 13], shop: "Bücherflohmarkt", items: ["Bilderbuch", "Lesezeichen", "Hörbuch"], prices: [4, 2, 5], person: "Leni", stock: "Bücher", start: 32, added: 14, removed: 9, packs: 6, each: 4 },
  { title: "Schwimmen im Hallenbad", alt: "Illustriertes familienfreundliches Hallenbad", image: "/assets/hallenbad-scene.png", board: "Badezeiten", days: ["Dienstag", "Sonntag"], close: [18, 16], shop: "Kiosk", items: ["Eintritt", "Saft", "Obstbecher"], prices: [5, 2, 3], person: "Noah", stock: "Schwimmnudeln", start: 28, added: 12, removed: 7, packs: 5, each: 6 },
  { title: "Basteln beim Schulfest", alt: "Illustriertes Schulfest mit Basteltischen", image: "/assets/schulfest-scene.png", board: "Festzeiten", days: ["Freitag", "Samstag"], close: [18, 15], shop: "Verkaufsstand", items: ["Freundschaftsband", "Papierstern", "Glitzerkarte"], prices: [3, 2, 4], person: "Mia", stock: "Karten", start: 24, added: 16, removed: 9, packs: 4, each: 6 },
  { title: "Ausflug mit dem Bus", alt: "Illustrierter Reisebus an einer Haltestelle", image: "/assets/busausflug-scene.png", board: "Abfahrtszeiten", days: ["Schultag", "Ferientag"], close: [15, 17], shop: "Fahrkarten", items: ["Kinderticket", "Tagesticket", "Gepäckmarke"], prices: [3, 6, 2], person: "Emil", stock: "Sitzplätze", start: 36, added: 8, removed: 11, packs: 7, each: 4 },
  { title: "Einkauf im Blumenladen", alt: "Illustrierter heller Blumenladen", image: "/assets/blumenladen-scene.png", board: "Ladenzeiten", days: ["Mittwoch", "Samstag"], close: [18, 14], shop: "Preise", items: ["Tulpe", "Kleine Pflanze", "Grußkarte"], prices: [2, 5, 3], person: "Lina", stock: "Blumen", start: 25, added: 18, removed: 12, packs: 6, each: 5 },
  { title: "Stöbern im Spielzeugladen", alt: "Illustrierter Spielzeugladen mit bunten Regalen", image: "/assets/spielzeugladen-scene.png", board: "Ladenzeiten", days: ["Donnerstag", "Samstag"], close: [18, 16], shop: "Preise", items: ["Springseil", "Kreisel", "Murmelbeutel"], prices: [4, 3, 2], person: "Ben", stock: "Bausteine", start: 40, added: 15, removed: 18, packs: 8, each: 5 },
  { title: "Pause in der Eisdiele", alt: "Illustrierte Eisdiele mit bunten Eissorten", image: "/assets/eisdiele-scene.png", board: "Öffnungszeiten", days: ["Werktag", "Sonntag"], close: [19, 18], shop: "Eiskarte", items: ["Eine Kugel", "Waffel", "Saft"], prices: [2, 1, 3], person: "Sofia", stock: "Eiswaffeln", start: 30, added: 20, removed: 13, packs: 9, each: 3 },
  { title: "Ein Tag auf dem Bauernhof", alt: "Illustrierter Bauernhof mit Tieren und Scheune", image: "/assets/bauernhof-scene.png", board: "Hofzeiten", days: ["Mittwoch", "Samstag"], close: [16, 17], shop: "Hofladen", items: ["Milch", "Eierkorb", "Honig"], prices: [2, 4, 5], person: "Jonas", stock: "Äpfel", start: 42, added: 16, removed: 19, packs: 7, each: 6 },
  { title: "Training im Sportverein", alt: "Illustrierter Sportplatz mit trainierenden Kindern", image: "/assets/sportverein-scene.png", board: "Trainingszeiten", days: ["Dienstag", "Freitag"], close: [17, 18], shop: "Vereinskiosk", items: ["Wasser", "Müsliriegel", "Ballkarte"], prices: [1, 2, 4], person: "Oskar", stock: "Hütchen", start: 35, added: 12, removed: 8, packs: 6, each: 5 },
  { title: "Besuch in der Postfiliale", alt: "Illustrierte freundliche Postfiliale", image: "/assets/postfiliale-scene.png", board: "Öffnungszeiten", days: ["Montag", "Samstag"], close: [18, 13], shop: "Schalterpreise", items: ["Briefmarke", "Postkarte", "Kleines Paket"], prices: [1, 2, 5], person: "Clara", stock: "Briefe", start: 38, added: 21, removed: 17, packs: 8, each: 4 },
  { title: "Filmabend im Kinderkino", alt: "Illustriertes Kinderkino mit Filmplakaten", image: "/assets/kinderkino-scene.png", board: "Vorstellungen", days: ["Nachmittag", "Abend"], close: [16, 19], shop: "Kinokasse", items: ["Kinderkarte", "Popcorn", "Apfelschorle"], prices: [5, 3, 2], person: "Paul", stock: "Sitzplätze", start: 45, added: 10, removed: 22, packs: 6, each: 7 },
  { title: "Pflanzen im Gartencenter", alt: "Illustriertes Gartencenter mit Blumen und Pflanzen", image: "/assets/gartencenter-scene.png", board: "Öffnungszeiten", days: ["Freitag", "Samstag"], close: [18, 15], shop: "Pflanzenmarkt", items: ["Kräutertopf", "Blumensamen", "Gießkanne"], prices: [3, 2, 6], person: "Anna", stock: "Töpfe", start: 29, added: 24, removed: 16, packs: 5, each: 8 },
];

function createEverydayRound(scene) {
  const [firstPrice, secondPrice] = scene.prices;
  const moneyAnswer = 2 * firstPrice + 3 * secondPrice;
  const stepsAnswer = scene.start + scene.added - scene.removed;
  const multiplyAnswer = scene.packs * scene.each;
  return {
    title: scene.title,
    sceneAlt: scene.alt,
    sceneImage: scene.image,
    boards: [
      { title: scene.board, rows: scene.days.map((day, index) => ({ label: day, value: `9–${scene.close[index]} Uhr` })) },
      { title: scene.shop, rows: scene.items.map((item, index) => ({ label: item, value: `${scene.prices[index]} €` })) },
    ],
    tasks: [
      { type: "read", prompt: `Wann endet ${scene.days[1] === "Abend" ? "die Abendvorstellung" : `der ${scene.days[1]}`}?`, answer: String(scene.close[1]), suffix: "Uhr", hint: `Schau auf die Tafel „${scene.board}“.`, equationTokens: [], validation: { numbers: [scene.close[1]], operators: [], claim: scene.close[1] } },
      { type: "money", prompt: `${scene.person} kauft 2-mal ${scene.items[0]} und 3-mal ${scene.items[1]}. Wie viel bezahlt ${scene.person}?`, answer: String(moneyAnswer), suffix: "€", hint: "Berechne beide Preise und addiere sie.", equationTokens: ["2", "×", `${firstPrice} €`, "+", "3", "×", `${secondPrice} €`, "="], validation: { numbers: [2, firstPrice, 3, secondPrice], operators: ["*", "+", "*"], claim: moneyAnswer } },
      { type: "steps", prompt: `Zuerst sind ${scene.start} ${scene.stock} da. ${scene.added} kommen dazu, danach werden ${scene.removed} weggeräumt. Wie viele bleiben?`, answer: String(stepsAnswer), suffix: scene.stock, hint: `Rechne zuerst ${scene.start} + ${scene.added} und ziehe dann ${scene.removed} ab.`, equationTokens: [], validation: { numbers: [scene.start, scene.added, scene.removed], operators: ["+", "-"], claim: stepsAnswer } },
      { type: "multiply", prompt: `Es gibt ${scene.packs} Gruppen mit jeweils ${scene.each} ${scene.stock}. Wie viele sind es zusammen?`, answer: String(multiplyAnswer), suffix: scene.stock, hint: `Rechne ${scene.packs} · ${scene.each}.`, equationTokens: [String(scene.packs), "×", String(scene.each), "="], validation: { numbers: [scene.packs, scene.each], operators: ["*"], claim: multiplyAnswer } },
      { type: "check", responseType: "multiple", options: [`2 × ${firstPrice} € + 3 × ${secondPrice} €`, `2 + ${firstPrice} € + ${secondPrice} €`, `3 × ${firstPrice + secondPrice} €`], prompt: `${scene.person} kauft genau wie in Aufgabe 2 ein. Welche Rechnung passt?`, answer: "0", suffix: "", hint: "Achte darauf, wie oft jeder Artikel gekauft wird.", equationTokens: [], validation: { numbers: [2, firstPrice, 3, secondPrice], operators: ["*", "+", "*"], claim: moneyAnswer, correctOption: 0 } },
    ],
  };
}

rounds.push(...everydayScenes.map(createEverydayRound));

export function createFallbackRound(excludeTitles = []) {
  const excluded = new Set(excludeTitles);
  const available = rounds.filter((round) => !excluded.has(round.title));
  const pool = available.length ? available : rounds;
  const chosen = pool[Math.floor(Math.random() * pool.length)];
  return prepareRound(chosen);
}

export function createInitialRound() {
  return prepareRound(rounds[0]);
}

export function getFallbackRounds() {
  return rounds.map(prepareRound);
}

function prepareRound(round) {
  const copy = structuredClone(round);
  copy.tasks = copy.tasks.map((task) => ({
    ...task,
    requireEquationInputs: task.type === "money" || task.type === "multiply",
    responseType: task.responseType || "number",
    options: task.options || [],
    validation: { correctOption: 0, ...task.validation },
  }));
  return copy;
}
