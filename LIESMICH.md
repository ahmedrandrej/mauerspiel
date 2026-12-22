# Mauerspiel mit Handys

Seiten:
- index.html – Handy der Gäste (QR-Code führt hierher): Anmelden, Ausweis, geheime Rolle, Nacht-Aktionen, Abstimmung
- leinwand.html – Beamer: QR-Code, fallende Mauer, Nacht, Markt, Stimme, Schofar, Timer (braucht Admin-Passwort, steuert automatische Phasen)
- admin.html – Spielleitung: alle Rollen, Phasen weiterklicken, Timer +1 Min, Verhaften, Challenge
- tablet.html – iPad vorne: Spione geben Code ein und tippen Steine an

Einstellungen: config.js (Firebase-Daten, Steine, Zeiten). Ohne Firebase = Testmodus in einem Browser.
Firebase: Realtime Database + anonyme Anmeldung. Regeln: database.rules.json (in der Firebase-Konsole unter Realtime Database > Regeln einfügen).
Mauer: mauer/ (aus dem Artifact „Fallende Mauer“), 109 Steine = 109 Spiel-Steine.
Musik optional: musik/nacht.mp3, musik/markt.mp3 (sonst erzeugte Klänge).

## Zweites Spiel: Ordner nobody/
„Niemand ist perfekt“, Bluff-Spiel auf Deutsch und Russisch. Nutzt config.js und die Firebase-Datenbank des Mauerspiels mit.
Räume liegen unter g/nb-CODE und berühren das Mauerspiel nicht. An den Datenbank-Regeln ist nichts zu ändern.
Deshalb config.js und database.rules.json nicht ändern, ohne auch dieses Spiel zu prüfen.
