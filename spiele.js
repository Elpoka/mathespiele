/*
  Liste aller Spiele für die Startseite.
  Neues Spiel hinzufügen:
    1. Ordner  spiele/<name>/  mit einer  index.html  anlegen (optional  vorschau.svg)
    2. Hier einen Eintrag ergänzen – die Startseite zeigt ihn automatisch an.
*/
window.SPIELE = [
  {
    id: "kopfrechnen-kicker",
    titel: "Kopfrechnen-Kicker",
    beschreibung: "Tischkicker für zwei an einem Gerät: Wer richtig rechnet, spielt den Ball zur nächsten Reihe – bis ins Tor.",
    pfad: "spiele/kopfrechnen-kicker/",
    vorschau: "spiele/kopfrechnen-kicker/vorschau.svg",
    themen: ["Multiplizieren", "Dividieren", "Potenzen", "Potenzgesetze", "Wurzeln", "Punkt vor Strich", "Negative Zahlen"],
    spieler: "2 Spieler · 1 Gerät",
    dauer: "3–10 Minuten"
  }
];
