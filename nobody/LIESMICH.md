# Niemand ist perfekt

Bluff-Spiel auf Deutsch und Russisch, bis 30 Spieler, ohne Konto.

- Nutzt ../config.js und die Firebase-Datenbank des Mauerspiels mit. Räume liegen unter g/nb-CODE und berühren das Mauerspiel nicht. An den Datenbank-Regeln ist nichts zu ändern.
- Wer config.js oder database.rules.json ändert, sollte danach auch dieses Spiel prüfen.
- fragen.json: alle Fragen, je Zeile eine.
- ki.js: Schlüssel für die Sprachhilfe (Firebase AI Logic, Gemini Developer API, App Check mit reCAPTCHA Enterprise). Leer = Sprachhilfe aus. Der Schlüssel ist öffentlich, er gilt nur für die eingetragene Webadresse.
