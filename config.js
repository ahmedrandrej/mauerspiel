// Einstellungen für das Mauerspiel.
// Wenn firebase leer ist (null), läuft alles im TESTMODUS: nur auf diesem einen Computer,
// in mehreren Browser-Tabs. Für das echte Spiel hier den firebaseConfig-Block eintragen.
window.MAUER_CONFIG = {
  firebase: {
    apiKey: "AIzaSyA3GkcGXULxU_cE-Rl-fnWMs9FgQyoExQw",
    authDomain: "mauerspiel.firebaseapp.com",
    databaseURL: "https://mauerspiel-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "mauerspiel",
    storageBucket: "mauerspiel.firebasestorage.app",
    messagingSenderId: "63889531226",
    appId: "1:63889531226:web:285fc6477622f12f08d363"
  },
  // Beispiel:
  // firebase: { apiKey: "...", authDomain: "mauerspiel.firebaseapp.com",
  //   databaseURL: "https://mauerspiel-default-rtdb.europe-west1.firebasedatabase.app",
  //   projectId: "mauerspiel", appId: "..." },
  spiel: "weihnachten",   // Name des Spiels in der Datenbank
  steine: 109,            // Steine der Mauer (so viele wie im Foto, mauer/stones.json)
  faellt: 73,             // Mauer fällt, wenn nur noch so viele Steine stehen (also 36 zerstört)
  wiederaufbau: 3,        // Spion verhaftet: so viele Steine zurück. Unschuldig verhaftet: so viele fallen.
  spione: 3,              // Spion-Paare
  steineProSpion: 3,      // so viele Steine darf ein Spion-Paar pro Nacht zerstören
  bau: { an: false, proStein: 3, max: 4 },   // Bau-Aufgabe am Markt (aus). an: true = je 3 richtige Antworten 1 Stein, höchstens 4 pro Markt
  zeiten: { schlaf: 10, spione: 60, prophet: 25, waechter: 25, markt: 180, anklage: 60, verteidigung: 120, abstimmung: 60, challenge: 120 }
};
