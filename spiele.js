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
    form: "Zu zweit",
    spieler: "2 Spieler · 1 Gerät",
    dauer: "3–10 Minuten"
  },
  {
    id: "tauziehen",
    titel: "Rechen-Tauziehen",
    beschreibung: "Beide rechnen gleichzeitig: Jede richtige Antwort zieht das Seil einen Schritt zu dir. Falsch geraten kostet 2 Sekunden Strafzeit.",
    pfad: "spiele/tauziehen/",
    vorschau: "spiele/tauziehen/vorschau.svg",
    themen: ["Multiplizieren", "Dividieren", "Potenzen", "Potenzgesetze", "Wurzeln", "Punkt vor Strich", "Negative Zahlen"],
    form: "Zu zweit",
    spieler: "2 Spieler · gleichzeitig · 1 Gerät",
    dauer: "2–5 Minuten"
  },
  {
    id: "rechenturm",
    titel: "Rechenturm",
    beschreibung: "Jede richtige Antwort setzt einen Block auf deinen Turm. Nach drei Fehlern stürzt er ein – wie hoch schaffst du es?",
    pfad: "spiele/rechenturm/",
    vorschau: "spiele/rechenturm/vorschau.svg",
    themen: ["Multiplizieren", "Dividieren", "Potenzen", "Potenzgesetze", "Wurzeln", "Punkt vor Strich", "Negative Zahlen"],
    form: "Allein",
    spieler: "1 Spieler · Rekordliste",
    dauer: "beliebig"
  },
  {
    id: "rechenrallye",
    titel: "Rechenrallye",
    beschreibung: "Jede Station liefert einen Buchstaben – richtig gerechnet ergibt sich das Lösungswort. Lehrkraft legt das Wort fest; auch zum Ausdrucken.",
    pfad: "spiele/rechenrallye/",
    vorschau: "spiele/rechenrallye/vorschau.svg",
    themen: ["Multiplizieren", "Dividieren", "Potenzen", "Potenzgesetze", "Wurzeln", "Punkt vor Strich", "Negative Zahlen"],
    form: "Gruppen",
    spieler: "Gruppen oder allein · auch auf Papier",
    dauer: "10–20 Minuten"
  }
];
