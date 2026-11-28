# Website Rechtsanwalt Thomas Polzin, München-Pasing (Entwurf)

Statische Website (HTML, CSS, wenig JS). Fertiges Paket: `dist/thomas-polzin-premium-website.zip`, entpacken und `index.html` öffnen. Nicht veröffentlicht; alle Seiten tragen `noindex, nofollow` (vor Livegang entfernen).
Seiten werden erzeugt mit `python3 -I _werkzeuge/build.py`. Texte der Fachseiten: `_werkzeuge/inhalt.py`.

## Gestaltung (Version 7, 28.11.2026)
- Ausgangspunkt: Referenzen HPW, Świecki, Pitblado, Octavus (Brodies blockiert automatische Aufrufe). Übernommen als Prinzip: Foto vollflächig im Einstieg mit Text in fester Fläche, Abschnitte als ganze Farbflächen statt Karten, Sätze als Gestaltungsmittel.
- Palette und Schriftpaar über den Skill „design-taste-frontend“ für Kanzleien gezogen statt nach Geschmack gewählt: Steingrau #E8E8E3 / #DCDCD6, Fast-Schwarz #181715, Messing-Oliv #BFB21A nur als Akzent. Zilla Slab (Überschriften) und Rethink Sans (Text), beide SIL OFL, lokal eingebettet.
- Eine Schaltflächenart, Textlinks mit Unterstreichung, keine Pillen, keine Karten-Raster, keine Bildunterschriften (Bildnachweise in einer Zeile im Fuß und im Impressum).
- Fotos aus Pasing (Wikimedia Commons): Marienplatz (Startseite), Rathausfassade (Mietrecht), Würm (Erbrecht), Postkarte 1910 (Zur Person). Kein Bild zeigt die Kanzlei oder Herrn Polzin.
- Inhalte unverändert, nur neu angeordnet. CSS und JavaScript in jede Seite eingebettet.

## Seiten (25)
Start, Mietrecht (+ Mietvertrag, Mietrückstand/Räumung, Untervermietung, Kündigung, Eigenbedarf, Schönheitsreparaturen, Gewerbliches Mietrecht), Erbrecht mit FAQ (+ Testament, Pflichtteil, Erbauseinandersetzung), Familienrecht (+ Zugewinnausgleich mit Rechenbeispiel), Weitere Rechtsgebiete (+ Wohnungseigentumsrecht, Schadensersatzrecht, Schmerzensgeldrecht, Verkehrsrecht), Zur Person mit Fortbildungschronik, Kontakt mit vCard, Impressum, Datenschutz, 404.

## Quellen
Alle Inhalte von polzin-rechtsanwalt-muenchen.de (alle 21 Seiten abgerufen 26.11.2026, gesichert in `_alt/html`, Text in `_alt/inhalte.txt`). Sprachlich geglättet (neue Rechtschreibung, Tippfehler), inhaltlich nichts ergänzt. „Schmerzengeldrecht“ der alten Seite als „Schmerzensgeldrecht“ geschrieben.

## Vor einem Livegang mit Herrn Polzin zu klären
1. **Impressum:** Alte Seite nennt § 6 TDG (seit Jahren außer Kraft); neu gesetzt: § 5 DDG. Es **fehlen Pflichtangaben**, die nirgends belegt sind: Berufshaftpflichtversicherung (Versicherer, Geltungsbereich), ggf. USt-IdNr., Hinweis zur Verbraucherstreitbeilegung. Adresse RAK München (Tal 33) von der alten Seite übernommen – bestätigen lassen.
2. **Datenschutz:** neu und knapp für eine Seite ohne Cookies und Fremddienste geschrieben (alte Erklärung war ein Generator-Text mit Cookies). Hoster unbekannt, muss ergänzt werden. Keine Rechtsberatung.
3. **Fachanwalt:** Die Zugewinn-Seite der alten Website enthält den verunglückten Satz „im Fachanwalt für Familienrecht tätiger Anwalt“. Ein Fachanwaltstitel ist nicht belegt und wird nirgends behauptet. Die Fortbildungsbescheinigungen (z. B. RAK München 2019) sind Nachweise nach § 15 FAO – falls er Fachanwalt ist, wäre das ein starkes Argument für die Seite.
4. **Aktualität:** Fortbildungsliste endet 2020; Erbschaftsteuer-Freibeträge (500.000 €/400.000 €) und 190 € Erstberatung (§ 34 RVG) bitte bestätigen.
5. **Porträt:** Kein Foto von ihm vorhanden. Ein echtes Porträt (und ggf. ein Foto der Kanzlei) wäre die wichtigste Ergänzung; die Startseite funktioniert bewusst auch ohne.
6. **Weitere Rechtsgebiete:** Für WEG-, Schadensersatz-, Schmerzensgeld- und Verkehrsrecht gibt es auf der alten Seite keine Texte. Die eigenen Seiten verweisen nur auf belegte Inhalte (z. B. Schadensersatz im Mietrecht) und sagen offen, dass es keine Fachtexte gibt. Inhalte nur mit ihm zusammen ergänzen.
7. Studienort nicht angegeben (alte Seite: „Studium und Referendariat in München“, Referendariat sicher in München). Seit wann die Kanzlei in Pasing ist, ist unbekannt und wird nicht behauptet.

## Prüfung (26.–28.11.2026)
- 28.11. (Version 7): alle 25 Seiten per Skript in Chrome geprüft (keine Browser-Standardlinks/-listen, Links/Anker/IDs/h1 fehlerfrei); Sichtprüfung Start, Mietrecht, Testament, Zur Person auf 1440 und Start, Mietrecht, Testament auf 390 px; Konsole ohne Fehler. Das vollständige Prüfverfahren des Skills (Gate) wurde aus Budgetgründen nicht ausgeführt.
- 28.11. (Version 6): alle 25 Seiten per Skript in Chrome geprüft (keine Browser-Standardlinks oder -listen, CSS eingebettet, Links/Anker/IDs/h1/alt fehlerfrei). Sichtprüfung Start 1440 und 390 px, Mietrecht und Testament 1440 und 390 px, Zur Person, Kontakt, Erbrecht, Zugewinnausgleich 1440 px. Konsole ohne Fehler.
- 28.11. (Version 5): alle 25 Seiten per Skript im Chrome geprüft (keine Browser-Standardlinks, keine ungestylten Listen, CSS in jeder Seite, Links/Anker/IDs/h1 fehlerfrei); Start einzeln ohne assets-Ordner geöffnet: vollständig gestaltet. Sichtprüfung Start, Mietrecht, Testament, Zur Person, Kontakt auf 1440 und 390 px, Erbrecht, Zugewinnausgleich, Weitere Rechtsgebiete, Impressum auf 1440 px. Konsole ohne Fehler.
- 28.11.: Start 1440 und 390 px, Mietvertrag und Schmerzensgeldrecht 390 px; 25 Seiten: Links, Anker, IDs, h1 ohne Fehler; Sprung „Rechtsgebiete“ funktioniert; Konsole (Start, Mietvertrag, Schadensersatzrecht, Kontakt) ohne Fehler.
- 27.11. (Fachseiten): Mietvertrag, Mietrecht, Zugewinnausgleich bei 1440 px; Mietvertrag, Erbrecht bei 390 px; Mietvertrag bei 820 px. Links, Anker, doppelte IDs geprüft: keine Fehler; Konsole ohne Fehler.
- 27.11. (Version 3): Start und Zur Person bei 1440, 820 und 390 px; Links, Bildpfade, Anker geprüft: keine Fehler; Konsole ohne Fehler.
- 27.11. (Fotos): Start, Zur Person, Kontakt, Mietvertrag bei 1440 px; Start, Zur Person, Mietvertrag bei 390 px; Kontakt bei 820 px. Links, Bildpfade, alt-Texte geprüft: keine Fehler; Konsole ohne Fehler.
- 27.11.: Start 1440, 820 (Tablet) und 390 px; Mietrecht und Zur Person 390 px; Links/Anker/h1 aller 24 Seiten erneut ohne Fehler; Konsole (Start, Kontakt, Mietvertrag) ohne Fehler.
- Interne Links und Anker aller 24 Seiten per Skript geprüft: keine Fehler; je eine `h1` pro Seite.
- Sichtprüfung in Chrome: Start 1440 und 390 px, Mietvertrag 1440 und 390 px, Zugewinnausgleich, Zur Person; nach Umstellung erneut Start 1440, Mietvertrag und Verkehrsrecht 375 px. Kein horizontales Scrollen auf dem Handy.
- Konsole ohne Fehler (Start, Zur Person, Kontakt, Erbrecht). Keine externen Anfragen beim Laden.
