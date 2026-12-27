# 🎲 Mathespiele

Kleine Spiele zum Üben im Mathematikunterricht. Sie laufen direkt im Browser auf Handy, Tablet, Computer oder Beamer. Man braucht keine Anmeldung, keine Installation und keinen Server mit Datenbank.

**Spielen:** Den ganzen Ordner auf einen Webserver legen (z. B. den Schul-Webspace) und die `index.html` aufrufen. Zum Ausprobieren reicht es auch, `index.html` per Doppelklick im Browser zu öffnen.

## Spiele

| Spiel | Themen | Spieler |
|---|---|---|
| [Kopfrechnen-Kicker](spiele/kopfrechnen-kicker/) | Multiplizieren, Dividieren, Potenzen, Potenzgesetze, Wurzeln, Punkt vor Strich, negative Zahlen | 2 an einem Gerät |

### Kopfrechnen-Kicker

Das Spiel zeigt einen Tischkicker von oben. Wer eine Aufgabe richtig löst, spielt den Ball zur nächsten eigenen Reihe: Torwart → Abwehr → Mittelfeld → Sturm → Tor. Nach einer falschen Antwort oder einem Tor bekommt der gegnerische Torwart den Ball.

- Zu jeder Aufgabe gibt es 9 Antworten zur Auswahl (3×3). Die falschen Antworten sind typische Fehler.
- Die Spielzeit beträgt 3, 5, 7 oder 10 Minuten. Am Ende haben beide Spieler gleich viele Angriffe gehabt.
- Pro Aufgabe gibt es 45 Sekunden Bedenkzeit, nach 30 Sekunden kommt eine Warnung.
- Es gibt drei Schwierigkeitsstufen.
- **Link & QR-Code für Schüler:** Die Lehrkraft legt Aufgabenarten, Stufe und Zeit fest und kann sie für die Schüler sperren.

Ein Link kann die Einstellungen auch direkt vorgeben:

```
spiele/kopfrechnen-kicker/?arten=plaw,neg&stufe=3&zeit=5&gleich=draw&fest=1
```

| Parameter | Werte |
|---|---|
| `arten` | `mul` Multiplizieren · `div` Dividieren · `pow` Potenzen ausrechnen · `plaw` Potenzgesetze · `root` Wurzeln · `mix` Punkt vor Strich · `neg` negative Zahlen (mehrere mit Komma) |
| `stufe` | `1` leicht · `2` mittel · `3` schwer |
| `zeit` | `3`, `5`, `7`, `10` (Minuten) |
| `gleich` | `draw` Unentschieden · `golden` Verlängerung |
| `fest` | `1` = Einstellungen für Schüler gesperrt |

## Veröffentlichen

**Auf einem eigenen Webserver oder Schul-Webspace:** Den kompletten Ordner hochladen. Es braucht weder PHP noch eine Datenbank. Die Startseite ist dann z. B. unter `https://www.meine-schule.de/mathespiele/` erreichbar.

**Mit GitHub Pages:** Das geht nur bei einem öffentlichen Repository oder mit einem kostenpflichtigen GitHub-Konto. Dafür unter *Settings → Pages* die Option *Deploy from a branch* wählen, dann `main` und `/ (root)` einstellen. Die Seite liegt danach unter `https://elpoka.github.io/mathespiele/`.

Link und QR-Code im Kopfrechnen-Kicker nehmen automatisch die Adresse, unter der das Spiel aufgerufen wurde.

## Ein neues Spiel hinzufügen

1. Einen Ordner `spiele/<name>/` mit einer `index.html` anlegen. Optional kommt dazu ein Vorschaubild `vorschau.svg` (Seitenverhältnis 5:3).
2. In [`spiele.js`](spiele.js) einen Eintrag ergänzen (Titel, Beschreibung, Pfad, Themen …). Die Startseite zeigt das Spiel dann automatisch an. Ab zwei Spielen erscheint dort auch ein Filter nach Themen.
3. Im Spiel kann ein Link `../../` zurück zur Spieleauswahl führen.

Jedes Spiel ist eine einzelne HTML-Datei ohne externe Abhängigkeiten. Die Spiele funktionieren deshalb auch offline.

## Ordnerstruktur

```
index.html                      Startseite mit Spieleauswahl
spiele.js                       Liste der Spiele
spiele/
  kopfrechnen-kicker/
    index.html                  das Spiel
    vorschau.svg                Vorschaubild für die Startseite
```

## Lizenz

© 2026 [Elpoka](https://github.com/Elpoka), lizenziert unter [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/deed.de) (vollständiger Text in [`LICENSE`](LICENSE)).

- **Erlaubt:** nutzen, kopieren, verändern und weitergeben, solange es nicht kommerziell ist.
- **Bedingung:** Nenne den Ausgangsautor, verlinke Original und Lizenz und gib an, ob du etwas verändert hast.

Vorschlag für die Nennung: „Mathespiele“ von Elpoka, https://github.com/Elpoka/mathespiele, CC BY-NC 4.0

Ausgenommen ist der eingebaute QR-Code-Generator von Kazuhiko Arase ([qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator)). Er steht unter der MIT-Lizenz, siehe [`QRCODE-LIZENZ.txt`](QRCODE-LIZENZ.txt).

## KI-Hinweis

**Dieses Projekt wurde mit KI generiert.**

## Kaffee spendieren

Gefallen dir die Spiele? Dann freue ich mich über einen Kaffee: **[ko-fi.com/elpoka](https://ko-fi.com/elpoka)**
