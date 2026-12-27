# 🎲 Mathespiele

Kleine Spiele zum Üben im Mathematikunterricht. Sie laufen direkt im Browser auf Handy, Tablet, Computer oder Beamer. Man braucht keine Anmeldung, keine Installation und keinen Server mit Datenbank.

**Direkt spielen:** https://elpoka.github.io/mathespiele/

## Spiele

| Spiel | Form | Kurz erklärt |
|---|---|---|
| [Kopfrechnen-Kicker](spiele/kopfrechnen-kicker/) | 2 Spieler, abwechselnd | Richtige Antworten spielen den Ball bis ins Tor. |
| [Rechen-Tauziehen](spiele/tauziehen/) | 2 Spieler, gleichzeitig | Jede richtige Antwort zieht das Seil zu dir. |
| [Rechenturm](spiele/rechenturm/) | allein | Der Turm wächst mit jeder richtigen Antwort, nach 3 Fehlern stürzt er ein. |
| [Rechenrallye](spiele/rechenrallye/) | Gruppen oder allein, auch auf Papier | Jede Station liefert einen Buchstaben des Lösungsworts. |

Alle Spiele nutzen dieselben Aufgabenarten: Multiplizieren, Dividieren, Potenzen ausrechnen, Potenzgesetze (vereinfachen), Wurzeln, Punkt vor Strich und negative Zahlen, jeweils in drei Stufen. Alle Ergebnisse sind ganze Zahlen. Zu jeder Aufgabe gibt es 9 Antworten zur Auswahl (3×3), die falschen sind typische Fehler.

In jedem Spiel erzeugt **„Link & QR-Code für Schüler“** einen Link mit den gewählten Einstellungen. Er lässt sich kopieren, als QR-Code-Bild speichern oder groß am Beamer zeigen. Auf Wunsch sind die Einstellungen für die Schüler gesperrt.

### Kopfrechnen-Kicker

Das Spiel zeigt einen Tischkicker von oben. Wer richtig antwortet, spielt den Ball zur nächsten eigenen Reihe: Torwart → Abwehr → Mittelfeld → Sturm → Tor. Nach einer falschen Antwort oder einem Tor bekommt der gegnerische Torwart den Ball.

- Die Spielzeit beträgt 3, 5, 7 oder 10 Minuten. Am Ende haben beide gleich viele Angriffe gehabt.
- Pro Aufgabe gibt es 45 Sekunden Bedenkzeit, nach 30 Sekunden kommt eine Warnung.

### Rechen-Tauziehen

Blau rechnet links, Rot rechts, und zwar beide gleichzeitig auf demselben Gerät. Jede richtige Antwort zieht die Markierung einen Schritt zu dir. Wer sie über die eigene Linie zieht, gewinnt. Ist die Zeit um, gewinnt die Seite, auf der die Markierung steht.

- Nach einer falschen Antwort gibt es 2 Sekunden Strafzeit, wildes Raten lohnt sich also nicht.
- Die Seillänge lässt sich einstellen (5, 8 oder 12 Schritte), die Spielzeit auf 2, 3 oder 5 Minuten.
- Mit Tastatur spielt Blau auf Q W E / A S D / Y X C, Rot auf U I O / J K L / M , . oder dem Ziffernblock.

### Rechenturm

Jede richtige Antwort setzt einen Block mit dem Ergebnis auf den Turm. Ein Fehler oder eine abgelaufene Bedenkzeit lässt ihn wackeln, nach 3 Fehlern stürzt er ein.

- Alle 10 Blöcke gibt es einen goldenen Block und ein Herz zurück. Auf Wunsch wird es dann eine Stufe schwerer.
- Die Bedenkzeit beträgt 10, 20 oder 30 Sekunden oder ist ausgeschaltet.
- Eine Rekordliste (Top 5) wird pro Gerät und Aufgaben-Kombination gespeichert.

### Rechenrallye

Die Lehrkraft legt ein **Lösungswort** fest (3–24 Buchstaben). Jeder Buchstabe ist eine Station. Jede der 9 Antworten gehört zu einem Buchstaben, nur die richtige liefert den passenden.

- Ohne Sofort-Rückmeldung sehen die Schüler erst am Ende, ob alles stimmt: Dann ergibt das Wort Sinn. Falsche Stationen werden rot markiert und lassen sich mit neuen Aufgaben noch einmal lösen.
- Alle Gruppen mit demselben Link bekommen **dieselben Aufgaben**. Das Lösungswort steht verschlüsselt im Link.
- **Papierversion:** Es lassen sich Stationskarten (Aufgabe mit 9 Antworten und Buchstaben), ein Laufzettel und ein Lösungsblatt für die Lehrkraft drucken.
- Mit „🔀 Andere Aufgaben“ würfelt man neue Aufgaben bei gleichen Einstellungen.

### Kurzlinks (YOURLS, optional)

Wer einen eigenen [YOURLS](https://yourls.org)-Server betreibt, bekommt im Dialog „Link & QR-Code für Schüler“ automatisch einen **Kurzlink**. Der QR-Code wird dadurch einfacher und lässt sich leichter abtippen.

1. Auf der Startseite ganz unten **„⚙ Einstellungen (Kurzlinks)“** öffnen.
2. Die Adresse der `yourls-api.php`, die Signatur (YOURLS → Tools) und ein Passwort eintragen und „Testen und speichern“ wählen. Optional lassen sich Präfix und Gültigkeit in Tagen einstellen.
3. Das ist nur **einmal** nötig. Danach legt der Teilen-Dialog jedes Spiels auf allen Geräten und für alle den Kurzlink selbst an. Im Dialog lässt sich zwischen **normalem Link** und **Kurzlink** umschalten, und der QR-Code, das gespeicherte Bild sowie die Beamer-Ansicht nutzen jeweils den gewählten Link.

- Dafür braucht der Webspace **PHP ab 7.4** mit cURL und Schreibrechte für `server/daten`. Der Zugang liegt nur dort und wird nie an den Browser geschickt.
- `server/kurz.php` kürzt ausschließlich Links auf diese Spiele, höchstens 200 neue am Tag.
- Beim ersten Einrichten wird das Passwort vergeben. Vergessen? `server/daten/passwort.php` löschen.
- **Ohne PHP**, etwa auf GitHub Pages, gelten Adresse und Signatur wie bisher nur im Browser des jeweiligen Geräts. Die Anfragen laufen dann per JSONP und brauchen kein CORS. Läuft YOURLS über HTTPS, muss auch die Spieleseite über HTTPS geöffnet sein.
- Gleiche Einstellungen ergeben immer dasselbe Kürzel (z. B. `ms-rechenturm-k3x9a1`), es entstehen also keine doppelten Kurzlinks.
- Für die **Gültigkeit** braucht es das YOURLS-Plugin „Expiry“. Nach Ablauf leitet der Kurzlink auf den langen Link um.

## Link-Parameter

Ein Link kann die Einstellungen auch direkt vorgeben, zum Beispiel:

```
spiele/kopfrechnen-kicker/?arten=plaw,neg&stufe=3&zeit=5&gleich=draw&fest=1
spiele/tauziehen/?arten=mul,div&stufe=1&laenge=8&zeit=3&fest=1
spiele/rechenturm/?arten=mul,div,pow&stufe=2&steigern=1&fest=1
```

| Parameter | Spiel | Werte |
|---|---|---|
| `arten` | alle | `mul` Multiplizieren · `div` Dividieren · `pow` Potenzen ausrechnen · `plaw` Potenzgesetze · `root` Wurzeln · `mix` Punkt vor Strich · `neg` negative Zahlen (mehrere mit Komma) |
| `stufe` | alle | `1` leicht · `2` mittel · `3` schwer |
| `fest` | Kicker, Tauziehen, Turm | `1` = Einstellungen für Schüler gesperrt |
| `zeit` | Kicker | `3`, `5`, `7`, `10` (Minuten) |
| `gleich` | Kicker | `draw` Unentschieden · `golden` Verlängerung |
| `zeit`, `laenge` | Tauziehen | Minuten `2`, `3`, `5` · Seillänge `5`, `8`, `12` |
| `steigern` | Rechenturm | `1` = alle 10 Blöcke eine Stufe schwerer |
| `s`, `w`, `rm` | Rechenrallye | Startwert der Aufgaben, verschlüsseltes Lösungswort, `rm=1` Sofort-Rückmeldung (Link am besten im Spiel erzeugen) |

## Veröffentlichen

**Mit GitHub Pages:** Unter *Settings → Pages* die Option *Deploy from a branch* wählen, dann `main` und `/ (root)` einstellen. Nach ein bis zwei Minuten ist die Seite unter https://elpoka.github.io/mathespiele/ erreichbar.

**Auf einem eigenen Webserver oder Schul-Webspace:** Den kompletten Ordner hochladen. Die Spiele brauchen weder PHP noch eine Datenbank. PHP ist nur für Kurzlinks nötig, die für alle Geräte gelten sollen. Beim Aktualisieren den Ordner `server/daten` nicht löschen.

Link und QR-Code in den Spielen übernehmen automatisch die Adresse, unter der das Spiel aufgerufen wurde. Zum Ausprobieren reicht es auch, `index.html` per Doppelklick im Browser zu öffnen.

## Ein neues Spiel hinzufügen

1. Einen Ordner `spiele/<name>/` mit einer `index.html` anlegen. Optional kommt ein Vorschaubild `vorschau.svg` dazu (Seitenverhältnis 5:3).
2. Die gemeinsamen Bausteine einbinden:
   ```html
   <link rel="stylesheet" href="../../gemeinsam/stil.css">
   <script src="../../gemeinsam/qrcode.min.js"></script>
   <script src="../../gemeinsam/aufgaben.js"></script>
   <script src="../../gemeinsam/einstellungen.js"></script>
   <script src="../../gemeinsam/kurzlinks.js"></script>
   ```
   `aufgaben.js` liefert Aufgaben (`makeTask`) und die 9 Antworten (`makeChoices`). `einstellungen.js` liefert die Auswahl der Aufgabenarten, das Lesen der Link-Parameter und den Teilen-Dialog mit QR-Code.
3. In [`spiele.js`](spiele.js) einen Eintrag ergänzen. Die Startseite zeigt das Spiel dann automatisch an und filtert nach Spielform.

Alle Spiele laufen ohne Internetverbindung und schicken keine Namen und keine Ergebnisse an einen Server. Einstellungen und Rekorde speichert nur der eigene Browser.

## Ordnerstruktur

```
index.html                 Startseite mit Spieleauswahl
einstellungen.html         Kurzlinks (YOURLS) einrichten
spiele.js                  Liste der Spiele
gemeinsam/
  aufgaben.js              Aufgabengenerator und 3×3-Antworten
  einstellungen.js         Aufgabenauswahl, Link-Parameter, Link & QR-Code
  kurzlinks.js             Kurzlinks über YOURLS (optional)
  stil.css                 gemeinsames Aussehen
  qrcode.min.js            QR-Code-Generator (MIT-Lizenz)
server/
  kurz.php                 Kurzlinks für alle Geräte (optional, PHP)
  daten/                   YOURLS-Zugang, bleibt auf dem Server
spiele/
  kopfrechnen-kicker/      index.html, vorschau.svg
  tauziehen/               index.html, vorschau.svg
  rechenturm/              index.html, vorschau.svg
  rechenrallye/            index.html, vorschau.svg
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
