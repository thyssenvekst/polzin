# Website Rechtsanwalt Thomas Polzin, München-Pasing (Entwurf)

Statische Website (HTML, CSS, wenig JS). Fertiges Paket: `dist/thomas-polzin-premium-website.zip`, entpacken und `index.html` öffnen. Nicht veröffentlicht; alle Seiten tragen `noindex, nofollow` (vor Livegang entfernen).
Seiten werden erzeugt mit `python3 -I _werkzeuge/build.py`. Texte der Fachseiten: `_werkzeuge/inhalt.py`.

## Gestaltung
- Idee: sorgfältig gesetzter Fachtext mit **Marginalien** wie in einem juristischen Lehrbuch; Mietrecht-Unterseiten zeigen eine **Phasenleiste** (vor / während / nach dem Mietverhältnis); Startseite mit schematischem Lageplan der Kreuzung Bäckerstraße/Gräfstraße statt Stockfoto.
- Farben: Papier #F3F1F2 (kühles Grau-Lila statt Creme), Aubergine #33263A (Flächen), Pflaume #6B3F7E (Links), Messing #C9A04A (nur Standortpunkt).
- Schriften: EB Garamond + Schibsted Grotesk (SIL OFL, selbst gehostet als Data-URI).
- Abgrenzung: Till Reichert (Newsreader, Schilderblau, Straßenschild) und Steffen Welz (Tintenblau, Creme, Bordeaux) – deshalb in Version 2 von Newsreader/Tintenblau auf EB Garamond/Aubergine umgestellt. Auch Kiehm, Nehls, Frenzel-Goetzl-Wild beachtet.
- Startseite (Überarbeitung 27.11.2026): kein zweigeteilter Hero mehr, sondern Leitsatz über volle Breite, darunter Telefon als großer Link und die Rechtsgebiete als Inhaltsverzeichnis mit Punktführern; Lageplan in eigenem Band. Keine Kastenbuttons: Telefon im Kopf als unterstrichener Link (Messing), Menü-Knopf abgerundet.
- Fotos (Version 3, 27.11.2026): Startseite mit hohem Bild des Pasinger Rathauses (Westgiebel mit Inschrift „Oportet ut scandala eveniant“, Stefano Giurati, CC0), das in das dunkle Rechtsgebiete-Band hineinragt; Zur Person mit Rathausfassade im Baumschatten (GFreihalter, CC BY-SA 3.0); Kontakt mit der Würm (High Contrast, CC BY 3.0 DE, getönt). Alle von Wikimedia Commons, Nachweise am Bild und im Impressum. Kein Bild zeigt die Kanzlei.
- Startseite Version 4 (28.11.2026): kein Text-links/Bild-rechts mehr. Leitsatz oben über die Breite, darunter Fassadenband des Rathauses mit der Inschrift über die volle Bildschirmbreite, ein Textfeld (Beratungsansatz, Schaltflächen, Kontakt) überlappt das Band unten links. Schaltflächen kleiner und leicht gerundet; keine kursiven Ziffern mehr.
- (überholt) Startseite Version 3: Einstieg mit Leitsatz, ausgefüllter Schaltfläche „Termin vereinbaren“ (Telefon-Link), Kontaktzeile (Telefon, E-Mail, Kanzlei) und Bild; darunter Rechtsgebiete als große Zeilen auf Aubergine mit Messing-Linie beim Überfahren.
- Fach- und Übersichtsseiten (Version 3): dunkles Kopfband in Aubergine mit Messing-Schaltfläche „Termin vereinbaren“ und Telefonnummer; Fachseiten rechts mit Inhaltsverzeichnis „Auf dieser Seite“ (mit Randnummern), Übersichten mit Themenliste; Phasenleiste im Mietrecht als Pfeilfolge; Seitenleisten-Kontakt dunkel.
- Weitere Gestaltungselemente: Randnummern („Rn. 1, 2 …“) wie in einem Gesetzeskommentar an jedem Abschnitt der Fachseiten (verlinkbar), ein Lesezeichen-Bändchen in Messing am aktiven Menüpunkt.
- Inspiration: CMS (vollständiges Themenregister im Seitenfuß), Noerr (redaktionelle Typografie), Menold Bezler (klare Positionierung im Einstieg).

## Seiten (25)
Start, Mietrecht (+ Mietvertrag, Mietrückstand/Räumung, Untervermietung, Kündigung, Eigenbedarf, Schönheitsreparaturen, Gewerbliches Mietrecht), Erbrecht mit FAQ (+ Testament, Pflichtteil, Erbauseinandersetzung), Familienrecht (+ Zugewinnausgleich mit Rechenbeispiel), Weitere Rechtsgebiete (+ Wohnungseigentumsrecht, Schadensersatzrecht, Schmerzensgeldrecht, Verkehrsrecht), Zur Person mit Fortbildungschronik, Kontakt mit vCard, Impressum, Datenschutz, 404.

## Quellen
Alle Inhalte von polzin-rechtsanwalt-muenchen.de (alle 21 Seiten abgerufen 26.11.2026, gesichert in `_alt/html`, Text in `_alt/inhalte.txt`). Sprachlich geglättet (neue Rechtschreibung, Tippfehler), inhaltlich nichts ergänzt. „Schmerzengeldrecht“ der alten Seite als „Schmerzensgeldrecht“ geschrieben.

## Vor einem Livegang mit Herrn Polzin zu klären
1. **Impressum:** Alte Seite nennt § 6 TDG (seit Jahren außer Kraft); neu gesetzt: § 5 DDG. Es **fehlen Pflichtangaben**, die nirgends belegt sind: Berufshaftpflichtversicherung (Versicherer, Geltungsbereich), ggf. USt-IdNr., Hinweis zur Verbraucherstreitbeilegung. Adresse RAK München (Tal 33) von der alten Seite übernommen – bestätigen lassen.
2. **Datenschutz:** neu und knapp für eine Seite ohne Cookies und Fremddienste geschrieben (alte Erklärung war ein Generator-Text mit Cookies). Hoster unbekannt, muss ergänzt werden. Keine Rechtsberatung.
3. **Fachanwalt:** Die Zugewinn-Seite der alten Website enthält den verunglückten Satz „im Fachanwalt für Familienrecht tätiger Anwalt“. Ein Fachanwaltstitel ist nicht belegt und wird nirgends behauptet. Die Fortbildungsbescheinigungen (z. B. RAK München 2019) sind Nachweise nach § 15 FAO – falls er Fachanwalt ist, wäre das ein starkes Argument für die Seite.
4. **Aktualität:** Fortbildungsliste endet 2020; Erbschaftsteuer-Freibeträge (500.000 €/400.000 €) und 190 € Erstberatung (§ 34 RVG) bitte bestätigen.
5. **Porträt:** Kein Foto von ihm vorhanden; Pasing-Fotos sind nur Ersatz. CC-BY-SA-Bild verlangt Namensnennung und Lizenzangabe (umgesetzt). Ein echtes Porträt würde „Zur Person“ deutlich stärken; Layout lässt Platz dafür.
6. **Weitere Rechtsgebiete:** Für WEG-, Schadensersatz-, Schmerzensgeld- und Verkehrsrecht gibt es auf der alten Seite keine Texte. Die eigenen Seiten verweisen nur auf belegte Inhalte (z. B. Schadensersatz im Mietrecht) und sagen offen, dass es keine Fachtexte gibt. Inhalte nur mit ihm zusammen ergänzen.
7. Studienort nicht angegeben (alte Seite: „Studium und Referendariat in München“, Referendariat sicher in München). Seit wann die Kanzlei in Pasing ist, ist unbekannt und wird nicht behauptet.
8. Lageplan ist schematisch (als solcher beschriftet); Hausnummer-Ecke nicht festgelegt.

## Prüfung (26.–28.11.2026)
- 28.11.: Start 1440 und 390 px, Mietvertrag und Schmerzensgeldrecht 390 px; 25 Seiten: Links, Anker, IDs, h1 ohne Fehler; Sprung „Rechtsgebiete“ funktioniert; Konsole (Start, Mietvertrag, Schadensersatzrecht, Kontakt) ohne Fehler.
- 27.11. (Fachseiten): Mietvertrag, Mietrecht, Zugewinnausgleich bei 1440 px; Mietvertrag, Erbrecht bei 390 px; Mietvertrag bei 820 px. Links, Anker, doppelte IDs geprüft: keine Fehler; Konsole ohne Fehler.
- 27.11. (Version 3): Start und Zur Person bei 1440, 820 und 390 px; Links, Bildpfade, Anker geprüft: keine Fehler; Konsole ohne Fehler.
- 27.11. (Fotos): Start, Zur Person, Kontakt, Mietvertrag bei 1440 px; Start, Zur Person, Mietvertrag bei 390 px; Kontakt bei 820 px. Links, Bildpfade, alt-Texte geprüft: keine Fehler; Konsole ohne Fehler.
- 27.11.: Start 1440, 820 (Tablet) und 390 px; Mietrecht und Zur Person 390 px; Links/Anker/h1 aller 24 Seiten erneut ohne Fehler; Konsole (Start, Kontakt, Mietvertrag) ohne Fehler.
- Interne Links und Anker aller 24 Seiten per Skript geprüft: keine Fehler; je eine `h1` pro Seite.
- Sichtprüfung in Chrome: Start 1440 und 390 px, Mietvertrag 1440 und 390 px, Zugewinnausgleich, Zur Person; nach Umstellung erneut Start 1440, Mietvertrag und Verkehrsrecht 375 px. Kein horizontales Scrollen auf dem Handy.
- Konsole ohne Fehler (Start, Zur Person, Kontakt, Erbrecht). Keine externen Anfragen beim Laden.
