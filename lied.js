/* Lied-Spiel: Zeilen werden zufällig auf die Familien verteilt. alle: true = alle singen.
   Playback (optional): musik/lied.mp3 – spielt auf der Leinwand, sobald das Lied startet. */
window.LIED = {
  titel: "O du fröhliche",
  video: "ZtHQXQOhW7c",   // YouTube-Playback mit Text, läuft auf der Leinwand (leer lassen = ohne Video)
  zeilen: [
    { t: "O du fröhliche, o du selige," }, { t: "gnadenbringende Weihnachtszeit!" },
    { t: "Welt ging verloren, Christ ist geboren:" }, { t: "Freue, freue dich, o Christenheit!" },
    { t: "O du fröhliche, o du selige," }, { t: "gnadenbringende Weihnachtszeit!" },
    { t: "Christ ist erschienen, uns zu versühnen:" }, { t: "Freue, freue dich, o Christenheit!" },
    { t: "O du fröhliche, o du selige," }, { t: "gnadenbringende Weihnachtszeit!" },
    { t: "Himmlische Heere jauchzen dir Ehre:" }, { t: "Freue, freue dich, o Christenheit!", alle: true }
  ],
  // Russische Fassung (gleich viele Zeilen, gleiche Reihenfolge). Wird genommen, wenn im Admin
  // die Sprache „Russisch + Deutsch klein“ oder „nur Russisch“ gewählt ist. null = deutsch singen.
  ru: null
};
