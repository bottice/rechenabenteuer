# Aufgabenverlauf

Jede Alltagsszene wird in einer eigenen Datei unter `scenes/` gespeichert.
Neue Runden derselben Szene werden an `rounds` angehängt und überschreiben
keine früheren Aufgaben.

```json
{
  "schemaVersion": 1,
  "scene": {
    "id": "besuch-im-tierpark",
    "title": "Besuch im Tierpark",
    "sceneAlt": "Bildbeschreibung",
    "images": [
      {
        "id": "stabile-bild-id",
        "url": "/assets/tierpark-scene.png",
        "alt": "Bildbeschreibung",
        "createdAt": "2026-07-29T00:00:00.000Z"
      }
    ]
  },
  "rounds": [
    {
      "id": "eindeutige-runden-id",
      "createdAt": "2026-07-29T00:00:00.000Z",
      "source": "ai",
      "sceneImage": "/generated/bild.png",
      "boards": [],
      "tasks": []
    }
  ],
  "updatedAt": "2026-07-29T00:00:00.000Z"
}
```

Die Dateien werden vom Server atomar geschrieben. Die API `GET /api/history`
liefert alle Szenen, die neueste zuerst.
