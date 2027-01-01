# Änderungsprotokoll

Eine Version gilt für den Blueprint und den Regelkatalog zusammen (`rules/rules.json` → `version`). Jede Regel trägt
das Datum ihrer letzten Änderung (`changed`). `tools/check_site.py` vergleicht den Katalog mit dem Abzug der letzten
Version in `rules/releases/`: Jede neue, geänderte oder entfernte Regel muss unter „Unveröffentlicht“ stehen, sonst
schlägt die Prüfung fehl. `python3 tools/release.py <version>` macht daraus eine Version.

Versionsregeln: **Hauptversion**, wenn eine Regel entfällt oder ihre Aussage umkehrt; **Nebenversion** für neue
Regeln, geänderte Werte und neue Seiten; **Korrektur** für Wortlaut, Beispiele und Fehler ohne neue Aussage.

## Unveröffentlicht

- Das Fenster am Rechner bekommt den neuen Look: Titelleiste, Seitenleiste und Inspektor stehen auf dem Grund des
  Fensters, der Inhalt mit seiner Aktionszone ist die eine große Kachel daneben, dahinter das Licht der Hauptaktion.
- Umgekehrt: EBE-08, die Aktionszone steht unter dem Inhalt in derselben Kachel; vorher lief sie unter der Seitenleiste
  durch. Die Regel ist vorläufig, bis der Inhaber sie bestätigt.
- Geändert: DSK-01, der Aufbau des Fensters mit der Kachel; die Seitenleiste hat keinen eigenen Grauton mehr.
- `window.md`, `window-action-zone.md`, `platforms/desktop.md`: dasselbe an den Bauteilen.

## 8.0.0 · 2027-01-01

- „Aufgaben“: Der Blueprint sagt jetzt auch, was nach dem Druck auf die Hauptaktion kommt. Neue Apps halten sich gleich
  daran, vorhandene beim nächsten Umbau der Ansicht.
- Umgekehrt:
  - AKT-01: Die Hauptaktion ist das, was man in der Ansicht am häufigsten tut, und heißt „weiter …“, wenn etwas
    angefangen ist; in einer Liste nicht mehr fest „anlegen“. Sie tut beim ersten Druck, was sie sagt, und verwirft nie
    etwas. Ein Blatt darf eine haben, wenn es ein kleiner Eintrag ist.
  - EBE-05, AKT-05: Schließt sich die Ansicht nach dem Sichern, sagt eine Meldung das Ergebnis („12,90 € gesichert“);
    vorher nie eine Meldung zum Ergebnis der Hauptaktion.
  - EBE-04: Ein Blatt von unten darf einen kleinen Eintrag aufnehmen, einen Wert und eine Wahl, und die Wahl sichert
    sofort; vorher nur Auswahl.
  - MOB-11: Ein Widget zeigt bei großer Schrift alles, was passt, und der Satz kommt vor den Zeilen; vorher fielen Satz
    und Liste über 100 % immer weg.
- Neu: AKT-12 (danach: zurück mit kurzer Meldung, das Neue steht offen da, oder eine Kachel mit einem nächsten Schritt),
  AKT-13 (die letzte Wahl ist wieder da, sichtbar und änderbar; Suche und angetippter Tag nur für diesen Besuch),
  AKT-14 (machen und wiederholen: Die Einstellung steht fest über der Taste, das Ergebnis verschiebt nichts).
- Geändert: AKT-08 („Rückgängig“ auch nach Ersetzen, Beenden, Verschieben, Verstellen und Import, wo man es nicht mit
  wenigen Tipps wiederbekommt), NAV-03 (das Zurück des Systems führt von jedem anderen Ort zum ersten der Leiste und erst
  von dort aus der App).
- `views.md`: Die Spalte „Danach“ ersetzt „Antwort“; welche Typen eine Antwort haben dürfen, steht darüber in einem Satz.
- `app-frame.md`: „Bearbeiten“ im Detail ist eine ruhige Taste am Anfang, nie in voller Breite. Der nächste Schritt der
  Sache selbst darf dort Hauptaktion sein, wie Kernregel 10 es schon sagte.
- Sichtprüfung: neuer Punkt S19, „Was steht nach dem Sichern da?“.

## 7.0.0 · 2026-12-29

- Neue Gestalt „Die Mischung“: Marineblau als dunkler Grund, Zeichen vor jedem Eintrag, ruhige blaue Balken für Anteile
  in Listen, Leiste und Hauptaktion 60 hoch, Titel am Anfang.
- Umgekehrt:
  - RAU-04, NAV-05: der Titel am Handy steht am Anfang; vorher mittig.
  - ZEI-01, DAT-04: ein Anteil in einer Listenzeile darf einen blauen Balken haben; vorher blieb er grau. In Diagrammen
    bleibt er grau. Die Spur ist höchstens 280 breit statt immer 240.
  - EBE-01, EIN-01, TXT-08: Feld, Icon-Kachel, Code und Auswahltaste haben eigene Gründe; vorher alles `control-fill`.
    Auch Blatt und Dialog werfen einen Schatten, eine Kachel je Ansicht darf näher stehen.
- Geändert: FAR-01 (die heutige Datumskachel ist gefüllt; `bar-fill` ist die vierte blaue Rolle, für Fortschritt, Regler,
  Tonzeile, Anteile und Ereignisse auf einer Zeitachse), RAU-05 (60 statt 66; Zeilen mit Icon-Kachel 56 statt 64, erst
  mit zweiter Zeile 64), AKT-02 (60 statt 66, in Fenstern unter 480 Höhe 56; über der Leiste, wo daneben kein Platz
  ist), AKT-06 (Auswahltasten zählen nicht als Tasten), DAT-01 (Zeichen vorn außer in
  Einstellungen und Menüs, starker Wert), BEW-02 (der Ort gleitet, Würfel kommen nacheinander zur Ruhe, das Blatt fährt
  auf Android in 200 ms zurück), MOB-03 (Haptik auch beim Ortswechsel und je Würfel).
- Klarer gefasst, ohne Ausnahme neben der Regel:
  - FAR-07: `border` ist der Rand eines gesperrten Bedienelements, nie der einzige eines bedienbaren.
  - FAR-08: Was keine eigene Füllung hat, nimmt `hover-fill` und `pressed-fill`. Eine gefüllte Taste mischt etwas Linkblau
    in ihren Grund, die Löschtaste etwas Rot.
  - NAV-01: Eine Zeile neben ihrem Detail ist kein Ort und steht auf `symbol-fill`.
  - BEW-02: Was an einer Kante hängt, kommt von dieser Kante („Menü“, Blatt auf Android). Nur Würfel dauern länger
    als 200 ms, zusammen höchstens 320.
- Neu: MOB-13, das Gesicht der Android-Apps. Eine Ansicht mit einer Antwort zeigt sie groß in einem blassen Kopf, mit der
  neuen Seite `answer.md`, dem Muster unter „Obere Leiste“ und dem Sichtpunkt S18. Eine Ansicht ohne solche Antwort
  bekommt keinen Kopf; Web und Desktop haben keinen.
- Umgekehrt: ZEI-01, auf Android markiert die App-Farbe auch das, worum es in der Ansicht geht (der Würfel, das
  Datumsblatt); vorher nur Icon und Spur. Weiter höchstens eine Sache je Ansicht, nie Taste, Text oder Zustand, nie neben
  Warnung, Fehler oder Erfolg.
- „x von y“ im Kopf (ZEI-01, MOB-13): Unter der Zahl steht statt der Spur ein Band, 14 dp hoch: dunkle Umrandung,
  App-Farbe, dunkler Strich, heller Rest (im Dunkeln ruhiges Blau); leer und voll ohne Strich. Der Satz darunter sagt den
  Anteil, neben Warnung oder Fehler ist die Füllung blau. Nur ein Wert, der sich von selbst bewegt, hält mit `widest`
  Größe und Lage. Wo das Fenster keinen Kopf zeigt, ist es ein blauer Balken. Mit einem Datumsblatt stehen
  die Worte am Anfang und das Blatt am Ende.
- Ansichtstypen: Die Spalte „Answer“ ersetzt „Spur“ und sagt, welche Typen einen Kopf haben dürfen.
- Dazu angepasst: FAR-02 (der blasse Kopf und die eine Sache in der App-Farbe dürfen hinter Text stehen), EBE-01
  (`head-fill`), NAV-05 (die Kopfleiste steht über einer Antwort auf dem Kopf), DAT-01 und DAT-04, Kernregeln 3, 4, 9
  und 19, Sichtpunkte S12, S13 und S14.
- Kürzer, ohne neue Aussage: Kernregeln 5, 6, 10, 12, 14, 20, 21, 23 und 24; was fehlt, steht im Katalog und auf den
  Bauteil-Seiten.
- Listenzeilen: Der Wert steht unter dem Titel, sobald beide nicht in eine Zeile passen. Einstellungen nennen ihre Wahl in
  der zweiten Zeile und behalten den Pfeil. Ein Pfeil bekommt nie eine eigene Zeile, neben einem Wert steht keiner.
- Gesperrte ruhige Tasten, Chips und Auswahltasten haben keine Füllung mehr, nur einen Rand.
- Auswahltasten: Bricht ein Wort, stehen nur die zwei dieser Reihe untereinander. Eigenschaften: Auf Android steht die
  Beschriftung über dem Wert, sobald ein Datum daneben umbräche. Diagramme: Auf Android fallen zuerst die Werte 0 weg.
- Spur: Das Wort zur Zahl steht ohne Platz unter der Zahl, über der Linie.
- Geänderte Farben auf den Bauteil-Seiten:
  - `bar-fill` statt `place-fill`: die Füllung von Fortschritt, Schieberegler und Tonzeile. Der Griff bleibt `place-fill`.
  - `choice-fill` statt `control-fill`: der Grund der Löschtaste.
  - `symbol-fill` statt `control-fill`: Segment, Hinweis, auf Android die Arten der Rückmeldung, die gewählte Zeile und
    der Avatar ohne Personenfarbe. Mit Personenfarbe steht der Avatar auf `surface`.
  - `surface-raised` statt `surface`: alle Karten einer Tafel.
- Anteilszeilen in Diagrammen stehen auf `surface-sunken`. Balken, die nur vergleichen (Zahlen je Kategorie, Verteilung
  von Bewertungen), haben keinen Grund dahinter.
- Entfallen: die Bauteil-Seite „Value tile“. Würfel zeichnet nur noch ein Produkt, und das tut es selbst.
- Kopie auf sebaro v6.0.0 gehoben.

## 6.0.2 · 2026-12-23

- Kopie auf sebaro v5.0.2: Das Licht am Hauptknopf ist im Dunkeln leiser, die Kante des Knopfs bleibt scharf.
- Bauteil Hauptaktion: Startseiten haben das ruhige Licht, denn dort drängt nichts.

## 6.0.1 · 2026-12-23

- Kopie auf sebaro v5.0.1: Kurze gewählte Wörter in Kopfzeile und Sprachwahl sind Kacheln, der Schrägstrich zwischen
  „DE“ und „EN“ entfällt.
- Diagramme und Schrittleisten: Beschriftungen werden bei großer Schrift erst kleiner, bevor vordere wegfallen; kurze
  Schrittleisten zeigen Zahlen, wenn die Wörter nicht passen.

## 6.0.0 · 2026-12-23

- Neue Gestalt: eine Familienfarbe Blau (Blau heißt „geht“, Licht heißt „jetzt“), die Kachel als eine Form, eine
  Hauptaktion mit einem Licht, eine App-Farbe je Produkt nur im App-Icon und in der Spur. Lindgrün, Kobalt als zweite
  Farbe, der Farbton „Warm“, die 45°-Kante, die Ebenenlinie und die Produktfläche entfallen.
- Schlanker: 24 statt 31 Kernregeln (neu gezählt; Verweise wie `[K12]` meinen jetzt andere Nummern), 142 statt 220
  Regeln im Katalog, 112 statt 123 Bauteil-Seiten.
- Der Katalog hat eine Sprache und ein Format: Jede Regel hat auf Englisch `rule`, `why` und, wo nötig, `except`. Die
  Felder `rule_en`, `do`, `dont`, `numbers`, `check`, `example_hint` und `note` und die Einleitungen der Bereiche
  entfallen (`rules.schema.json`, `check_site.py`). Auf Deutsch stehen die Kernregeln in `design/KERN.de.md`. Werte
  stehen in den Tokens und auf den Bauteil-Seiten.
- Umgekehrt:
  - FAR-01: die Hauptaktion ist blau statt lindgrün, Ort und Gewähltes sind gefüllt, `accent` bleibt für Links, Fokus
    und kleine Zeichen.
  - FOR-03: ein Licht hinter der Hauptaktion, in drei Stärken; vorher gar keins.
  - EBE-01: Ebenen trennt die Kachel, ein hellerer Grund; vorher die 2-px-Ebenenlinie.
  - DAT-01: eine Liste steht in einer Kachel, ohne Linien zwischen den Zeilen; vorher flache Zeilen mit Haarlinien.
  - NAV-01: der aktuelle Ort ist gefüllt; vorher die 3-px-Linie.
  - EIN-03: Gewähltes ist gefüllt; vorher nur eine Marke.
  - AKT-08: ein einzelner Eintrag wird sofort gelöscht, mit „Rückgängig“; vorher fragte immer ein Dialog.
  - BEL-10: die Zeile steht nur, wo etwas das Gerät verlässt; vorher unter jeder Aktion mit Daten.
  - FAR-02: der gefüllte Ort trägt Text; vorher nur die Hauptaktion.
  - FAR-07: Trennlinien nur noch in einer Kachel, der Bedienrand bleibt.
- Geändert:
  - AKT-01: dieselbe Hauptaktion an allen Hauptorten, wo sie gilt.
  - AKT-02: drei Formen, das unterste Bedienelement, auf Wunsch links.
  - AKT-05: „fertig“ steht etwa 1,2 s statt 1,5 s, mit dem stärksten Licht.
  - AKT-06: die zweite Stufe ist eine ruhige Taste ohne Rahmen.
  - AKT-07: ohne 45°-Kante und ohne Rahmen.
  - AKT-09: ohne „Farbton“.
  - STA-03: fehlt etwas, wartet die Hauptaktion und sagt, was fehlt.
  - EBE-03: Aussehen der Tasten.
  - EBE-04: Radius 28, mit der Unterkante verbunden.
  - EBE-05: mindestens 10 s statt 6 s, auch nach dem Löschen.
  - EBE-07: weicher Schatten unter dem Menü.
  - NAV-02: ab 130 % Schrift nur das Wort des aktuellen Orts.
  - NAV-03: „Menü“ und höchstens drei Orte statt drei bis fünf.
  - NAV-04: eine Website und ein Ablauf im Browser haben die Navigation oben.
  - NAV-05: Titel am Handy mittig.
  - NAV-06: ohne „Farbton“.
  - RAU-01: Skala 4 bis 32.
  - RAU-04: mittig sind die Hauptzahl und der Titel am Handy.
  - RAU-05: Höhen 48, 56 und 66.
  - FOR-01: Radien 4, 12, 17, 22 und 28, die Pille nur am Schalter.
  - SCH-04: Schriftrollen 12 bis 60.
  - ZEI-01: App-Farbe nur im App-Icon und in der Spur; vorher Kachel, Start und Produktfläche.
  - ZEI-07: blaue Kachel, weißes Zeichen, ein Teil in der App-Farbe.
  - STR-01: Start auf dem Grund der App statt in der Produktfarbe.
  - DAT-04: das Jetzt in `place-fill`.
  - DAT-13: Spalten als tiefere Flächen, Karten als Kacheln.
  - EIN-01: das Feld auf `control-fill`.
  - EIN-02: der Fehlersatz in `danger`.
  - FAR-16: Person als kleine Kachel statt Kreis.
  - ICO-03: Größen 20, 24 und 28.
  - ZEI-13: mit dem Absatz zu den Daten.
  - MOB-03: der doppelte Impuls nur nach einem bestätigten Dialog.
  - MOB-11: das Widget ist eine Kachel.
  - DSK-01: die Fensterteile trennt ihr Grund.
  - DSK-12: nur das vordere Fenster hat ein Licht.
  - WEB-03: ohne „Darstellung“ im Fuß.
  - ZUG-08: Löschen und Zurückholen gehört zu den vier Aufgaben.
  - BEW-01: das Licht darf seine Stärke wechseln.
  - BEW-02: das Menü am Handy kommt von links.
  - BEW-04: gilt auch für das Licht.
  - EIN-07: mit dem Ort des Eintrags (vorher NAV-12).
  - EBE-08: ohne Ebenenlinie.
  - AKT-10: ohne 45°-Kante im Dialog.
  - AKT-11: ohne 45°-Kante an „Verwerfen“.
  - NAV-09: die aktive Zeile folgt NAV-01.
  - BEL-03: ohne farbige Kante am offenen Beleg.
  - TXT-08: Code auf `control-fill`.
  - STR-03: ohne Produktfläche als Kopf.
  - BIL-08: nur noch, was am Foto gilt; Ecken und Rand stehen auf der Bauteil-Seite.
  - MOB-01: ohne Farbton, mit „Licht am Hauptknopf“.
  - MOB-02: ohne Kante am gewählten Chip.
  - MOB-12: die Hauptaktion ist nicht mehr lindgrün.
  - DSK-02: ohne „Farbton“.
  - WEB-11: ohne Farbton und ohne Licht.
  - FAR-09: ohne Farbton.
  - FAR-12: der aktuelle Treffer hat seine Kante in `text`, ohne eigene Stärke.
  - DSK-11: ohne feste Stärke der Ziellinie.
  - DAT-14: ohne Sortieren am Spaltenkopf; die Summe ist die letzte Zeile.
- Gekürzt, gleiche Aussage: HAL-03, HAL-04, HAL-05, HAL-06, HAL-07, HAL-08, HAL-09, FAR-06, FAR-08, SCH-01,
  SCH-03, SCH-06, RAU-03, RAU-06, AKT-04, LNK-01, STA-01, STA-02, STA-06, STA-07, STA-08, DAT-07, DAT-11,
  TXT-01, TXT-03, TXT-04, TXT-05, TXT-07, TXT-09, TXT-14, TXT-15, BEL-01, BEL-02, BEL-05, BEL-06, BEL-09, ICO-07,
  BIL-01, BIL-04, BIL-06, ZUG-01, ZUG-02, ZUG-03, ZUG-04, ZUG-05, ZUG-06, ZUG-09, WEB-02, WEB-05, WEB-09, WEB-10,
  MOB-09, MOB-10, DSK-03, DSK-04, DSK-06, DSK-08, DSK-09, DSK-13, DSK-14, TEC-01, TEC-02, TEC-03, TEC-04,
  TEC-06, TEC-09, TEC-10, TEC-12, TEC-13, TEC-14, TEC-15, ERW-01, ERW-02, ERW-03.
- Entfallen:
  - durch die neue Gestalt überholt (Kobalt, Linien, 45°-Kante, „Warm“): FAR-03, FAR-05, FAR-15, FOR-02, FOR-04,
    FOR-05, EBE-02, AKT-03, DAT-08, EIN-04.
  - in eine andere Regel aufgegangen: FAR-11, SCH-07, RAU-07, FOR-06, BEW-03, NAV-08, NAV-10, NAV-12, LNK-02, STA-09,
    DAT-05, DAT-06, DAT-10, DAT-12, TXT-02, TXT-06, TXT-10, TXT-11, TXT-12, TXT-13, TXT-16, BEL-04, BEL-07, BEL-08,
    ZEI-06, ICO-04, ICO-05, ICO-06, ICO-08, BIL-02, BIL-03, BIL-05, BIL-07, WEB-04, MOB-04, DSK-05, DSK-07, DSK-15,
    TEC-08.
  - steht ganz auf der Seite ihres Bauteils in `design/parts/`: SCH-05, RAU-02, EBE-06, NAV-07, NAV-11, STA-04,
    STA-05, EIN-05, EIN-06, DAT-02, DAT-03, DAT-09, DAT-15, DAT-16, TXT-17, WEB-06, WEB-07, WEB-08, DSK-10.
  - Sache der Kopie und der Startvorlagen: SCH-02, WEB-01, TEC-05, TEC-07.
  - Bauteil ohne Verwendung: FAR-14, DAT-17.
  - geparkte Regeln für iOS: MOB-05, MOB-06, MOB-07, MOB-08.
- Bauteil-Seiten: neu `spur.md` (statt `product-area.md`); `primary-action.md` mit Licht und Warten;
  `destructive-action.md` und `toast.md` mit dem Weg über „Rückgängig“. `check-list.md`, `check-state.md`,
  `check-summary.md`, `facts-closing.md` und `stale-notice.md` stehen jetzt in `claim-row.md` und `evidence.md`,
  `claim-list.md`, `note-popover.md` und `notes-list.md` in `note-digit.md`. `diff.md`, `place.md` und
  `signed-number.md` entfallen: Kein Produkt nutzt diese Bauteile bisher.
  Die Seiten nennen nur noch Klassen und Bauteile, die es gibt, und sagen, was es nur auf Android oder nur im Web gibt.
- `design/checklist.md`: Licht, Warten und die Leiste sind neue Punkte; die Nummern S01 bis S17 sind neu vergeben.
- `tools/check_budget.py`: 24 Kernregeln in neun Abschnitten, kleinere Budgets, das Zuhause „parked“ entfällt.
- Website: Die sebaro-Kopie `docs/sebaro/` hat das neue Aussehen; Regelverweise, Sätze und Vorschaubilder folgen ihm.
  - Neu gezeigt: Spur, das Licht in drei Stärken, die wartende Hauptaktion, die Leiste mit „Menü“ und Seitenmenü,
    Kachelgruppen, Löschen mit „Rückgängig“, Schritte als gefüllte Leiste.
  - Entfallen: die Wahl „Farbton“ im Fuß und die Muster der Bauteile, die es nicht mehr gibt.

## 5.2.1 · 2026-12-20

- Geändert (Foundry v4.2.0, Entscheidung des Inhabers 2026-12-20): AKT-05, BEL-05. Das Web tut jetzt dasselbe wie
  Android; die Hinweise „im Web bis Foundry v4.2.0“ entfallen:
  - Fehlerzeile über der Hauptaktion: gefüllte Fehlerglyphe und „Fehler:“ vor dem Grund auch im Web (AKT-05,
    `primary-action.md`; das Markup-Beispiel nennt `error--filled-16` und `<strong>Fehler:</strong>`).
  - Prüfsumme: „4 Prüfungen bestanden“ auch im Web (BEL-05, `check-summary.md`).
  - Untere Navigation und Schritte: ganze Wörter auch im Web (`bottom-navigation.md`, `steps.md`).
  - App-Rahmen: Eine Nebenaktion allein steht breit auch im Web am Anfang der Aktionszone (`app-frame.md`).
- Website: die sebaro-Kopie `docs/sebaro/` steht auf Foundry v4.2.0 (vorher v4.1.0). Die Bauteile-Seite zeigt die
  Prüfsumme als „3 Prüfungen bestanden“ und die Fehlerzeile mit „Fehler:“; die untere Navigation zeigt ganze Wörter
  (`sb-fit.js`), und die Schritte nehmen bei 200 % Schrift jetzt auch auf 390 px die kurze Form.

## 5.2.0 · 2026-12-20

- Geändert (Foundry v4.1.0, Entscheidungen des Inhabers 2026-12-19 und 2026-12-20): MOB-12, TXT-04, AKT-05, BEL-05.
  Die Seiten beschreiben, was die Bausteine seit v4.1.0 tun:
  - Kamera: Dunkel sind nur die Vorschau, ein Standbild daraus und die Seitenansicht im Vollbild; Leisten, Fehler,
    Hinweise und Knöpfe folgen Hell und Dunkel (MOB-12, `camera-and-photos.md`, `mobile.md`). Vorher: Kamera immer
    dunkel.
  - Englische Daten wie in den USA: „Sep 28“, „Wednesday, Oct 21“ statt „28 Sep“, „Wednesday, 21 Oct“ (TXT-04).
  - Fehlerzeile über der Hauptaktion: Glyphe und „Fehler:“ vor dem Grund (AKT-05, `primary-action.md`).
  - Prüfsumme: „4 Prüfungen bestanden“ / „4 checks passed“ statt „4 bestanden“ (BEL-05, `check-summary.md`).
  - Untere Navigation: kein Trennstrich mehr; jedes Ziel bekommt den Platz seines breitesten Worts, bei großer
    Schrift werden die Wörter der Leiste kleiner, nie kleiner als bei Schrift 1,0; getrennt wird nur als letzter
    Ausweg (`bottom-navigation.md`).
  - Schritte: kein Trennstrich mitten im Wort; der Haken zählt beim Messen mit; passt ein Wort nicht, steht nur das
    Wort des aktuellen Schritts unter den Balken (`steps.md`).
  - App-Rahmen: Eine Nebenaktion ohne Hauptaktion steht breit am Anfang der Aktionszone (`app-frame.md`).
  - Widget: Hinweis-Zustand mit Wort und Anleitung bündig, die Anleitung bleibt bei großer Schrift; eine zu breite
    Zahl schrumpft neben ihrer Einheit, die Einheit bleibt (`home-screen-widget.md`).
  - Im Web bleiben Navigation, Schritte, Prüfsumme, Fehlerzeile und Nebenaktion bis Foundry v4.2.0 wie vorher; die
    Seiten sagen es.
- Website: die sebaro-Kopie `docs/sebaro/` steht auf Foundry v4.1.0 (vorher v4.0.0). Die Web-Teile sind unverändert.

## 5.1.0 · 2026-12-19

- Geändert (Entscheidung des Inhabers 2026-12-19): TXT-03, AKT-06, ZEI-13, DAT-13, DAT-14. Vier Erlaubnisse:
  - Ein Formular darf als Verbgruppe heißen („Kauf bearbeiten“, „Import prüfen“), sonst bleiben Titel kurze
    Substantive (TXT-03, Sichtpunkt S05).
  - Ein Dialog hat kein Lindgrün und darf zwei oder drei umrandete Aktionen zeigen (SbConfirmDialog,
    SbUnsavedDialog; AKT-06, Sichtpunkt S01, Seiten `action-levels.md`, `secondary-action.md`). Sonst bleibt
    höchstens eine umrandete Aktion je Bereich.
  - Auch ein Spiel trägt in „Über“ den Absender „Ein Werkzeug von“ / „A tool by“ (ZEI-13, Sichtpunkt S15, Seite
    `sender.md`).
  - Eine Tafel oder Tabelle, die in ihrem eigenen Kasten seitlich rollt, darf am Rand ohne „…“ angeschnitten sein:
    Das zeigt, dass sie rollt (DAT-13, DAT-14, Sichtpunkt S09, Seiten `board.md`, `table.md`).
  - Unverändert: Kernregeln 13 und 26 im Wortlaut (`KERN.md` ist am Wortbudget); die Ausnahmen stehen im Katalog,
    in den Sichtpunkten und auf den Bauteil-Seiten.

## 5.0.2 · 2026-12-19

- Geändert (Entscheidung des Inhabers 2026-12-19): AKT-05, WEB-05. Der Wiederholen-Knopf nach einem Fehler nennt sein
  Ding („Gewohnheit noch mal anlegen“, „Sicherung noch mal versuchen“, „Rückmeldung noch mal senden“ / „Send feedback
  again“), nie nur „Noch mal versuchen“ / „Try again“. Vorher: „Noch mal versuchen“, das der Regel „Verb + Ding“
  (AKT-04, Kernregel 12, Sichtpunkt S01) widersprach. Die Seiten `primary-action.md`, `form-result.md`, `views.md`
  (`state-error`) und die Beispiele der Bauteile-Seite sagen es gleich. Unverändert: Die Hauptaktion ist das Letzte
  ihrer Gruppe, Nebenaktionen stehen darüber.
- Website: die sebaro-Kopie `docs/sebaro/` steht auf Foundry v4.0.0 (vorher v3.4.0). Die Beispiele der Bauteile zeigen
  jetzt die Design-Auffrischung, die die Regeln seit 5.0.0 beschreiben. Mit v4.0.0 nehmen die Web-Skripte das Wort des
  Wiederholens aus `data-sb-retry`; das Klickbeispiel der unteren Aktionszone zeigt „Gewohnheit noch mal anlegen“.
  Keine Regel geändert.

## 5.0.1 · 2026-12-15

- Geändert (Entscheidung des Inhabers 2026-12-15): BEL-10, ERW-01. Der Datenweg-Satz für lokale Daten heißt auf
  Websites, in Web-Apps, Desktop-Apps und Erweiterungen wieder „Bleibt auf diesem Gerät.“ („Stays on this device.“):
  Dort kommt beim Gerätewechsel nichts mit. Android-Apps behalten „Bleibt auf deinen Geräten.“ (TEC-12). Kernregel 16
  und die Seiten `action-hint.md`, `claim-row.md`, `evidence.md` sagen es gleich.

## 5.0.0 · 2026-12-14

- Geändert: BEL-10, MOB-10, ERW-01. Der Datenweg-Satz für lokale Daten heißt „Bleibt auf deinen Geräten.“
  (englisch „Stays on your devices.“) statt „Bleibt auf diesem Gerät.“: Normale Daten ziehen beim Gerätewechsel mit
  (TEC-12). Kernregel 16 und die Seiten `action-hint.md`, `claim-row.md`, `evidence.md` sagen es gleich.
- Ruhigere Oberfläche (Entscheidung des Inhabers 2026-12-14, Werte wie in sebaro Foundry):
  - Geändert: EBE-01, EBE-02, EBE-03, EBE-04, EBE-06, EBE-07, EBE-08, FOR-02, FOR-05, AKT-02, NAV-04, NAV-06,
    DAT-15, TXT-17, BIL-07, WEB-03, MOB-11, DSK-01, DSK-07, DSK-11, HAL-06, FAR-05, FAR-01. Die Ebenenlinie bleibt
    2 px, ist bei Tag aber ein dunkles Grau `#53555A` (6,84 : 1) statt Tinte; nachts bleibt sie `border-strong`. Die Regeln sagen „Ebenenlinie“ statt
    „Tintenlinie“; die Zitatlinie hat ihre Farbe. Ihre Farbe ist die neue Farbrolle `layer-line`
    (`--sb-color-layer-line`, FAR-01, EBE-01). Vorher: `#1C1E22`.
  - Geändert: FOR-01, FOR-05, EBE-02, EBE-03, EBE-04, EBE-05, EBE-07, NAV-09, STA-05, DAT-13, DAT-17, TXT-08, TXT-11, BIL-07,
    WEB-08. Radius `container` 16 statt 12 (Karten, Hinweise, Code, Kurzmeldungen, Menüs, Befehlspalette), `sheet`
    24 statt 16 (Dialoge, Sheets); 4 und 8 bleiben. Kernregel 11 nennt 4, 8, 16, 24.
  - Geändert: SCH-04, SCH-06, SCH-07, NAV-05. Große Rollen stehen enger: Zeilenhöhe Web display 40/44, headline
    28/34, Apps display 32/36, headline 24/30; Laufweite display −0,02 em, headline −0,015 em, title −0,005 em,
    dunkel je 0,01 em weiter.
  - Geändert: FAR-08. Hover hell `#EEF0F4` (vorher gleich dem Feld `#E9EBEE`); Druck hell bleibt `#E7E9EC`, dunkel
    bleibt beides (`#212429`, `#25282F`), weil ein dunklerer Druck „Löschen“ in danger unter 4,5 : 1 drückte.
  - Geändert: EIN-04. Segmente ohne Trennstriche zwischen den Möglichkeiten, nur der Rahmen außen.
  - Geändert: NAV-01, NAV-03. Die Ortslinie der unteren Navigation ist 32 px breit und steht mittig über dem Icon.
  - Geändert: BEW-02. Im Web blenden Dialog, Sheet und Menü beim Schließen in 120 ms mit der exit-Kurve aus.
- Geparkt: MOB-05, MOB-06, MOB-07, MOB-08 (iOS). Neues Zuhause „parked“ in `rules/home.json`; sie gelten erst wieder, wenn sebaro
  eine iOS-App baut. EBE-04 nennt das Formular-Sheet auf iOS nicht mehr als Ausnahme. Die Seite `ios.html` sagt das.
- Kernregeln: Jede Regel trägt eine Marke, was sie trägt: `[Bauteil …]`, `[Starter …]`, `[Lint …]` (L in
  `lint-web.sh`, A in `lint-android.sh`) oder `[du]`. Regel 3 sagt, wie eine Lücke nach sebaro kommt: Die
  Lückenzeile beginnt mit `[kennung]`, ein Werkzeug der Foundry zählt sie, ein Release nennt `closes: [kennung]`.
- `design/checklist.md` ist eine Liste von 15 Sichtpunkten (S01 bis S15) statt 56 Prüfpunkten: nur, was ein Bild
  zeigt. Vor einem Produktions-Release prüft ein Subagent sie am Kontaktbogen und schreibt `docs/abnahme.md`.
- Der Skill ist eine Weiche: Art wählen, Starter auspacken, dessen `AGENTS.md` folgen; `BLUEPRINT.md` kommt mit dem
  Starter statt per `gh api`. Eine Regel liest man mit einem `jq`-Einzeiler statt des ganzen Katalogs.

- Geändert (Entscheidung des Inhabers 2026-12-10): Ein Passwortfeld darf seinen Wert zeigen. Unter dem Feld steht
  „Passwort zeigen“ als Zeile mit Kästchen (kein Auge allein, D105); es zeigt den Wert, wie getippt, und verbirgt ihn wieder, beginnt bei jedem Besuch aus, Fokus
  und Cursor bleiben. Beim Passwort einer Sicherung steht es immer, weil ein Tippfehler dort nicht zu beheben ist.
  Vorher: keine Taste, die den Wert zeigt. Seite `design/parts/text-field.md`.

- Kopie des Systems auf sebaro Foundry v3.4.0 (vorher v3.1.2): Tags mit Haarlinie, eingerückte Menüzeilen,
  weiche Hover-Flächen und der schmalere Fuß der App-Kachel, auch in der Kachel und den Favicons dieser Website;
  dazu der Baustein Rückmeldung und der Regler. Die Notizen für Produkte stehen in `docs/sebaro/CHANGES.md`.

- Feinschliff der Oberfläche, etwas moderner und ruhiger:
  - Geändert: STA-04, FAR-07, BEL-09. Tags und der Marker „Beispieldaten“ tragen die Haarlinie in `border` statt
    des Bedienrands in `border-strong`: Sie sind nie bedienbar und sollen nicht wie Tasten aussehen. Seite
    `design/parts/tag.md`.
  - Geändert: EBE-07, FOR-01. Menüzeilen stehen 4 px im Rahmen, ihr Grund beim Darüberfahren und Drücken ist mit
    8 px gerundet; die Wörter bleiben 16 px vom Rahmen (im Fenster 12 px). Seite `design/parts/menu.md`.
  - Geändert: ZEI-07. Der lindgrüne Fuß der Kachel ist schmaler: Das Band ist knapp ein Fünftel der Kante hoch
    (13,5 statt 18,5 von 72 Einheiten), die Tintenlinie darüber bei 48 px 2 px und bei 16 px 1 px; das Symbol rückt
    mit der Linie nach unten. Vorläufig: das Maß. Seite `design/parts/app-sign-tile.md`.

- TEC-09: Die Prüfung nennt, was ein Release-Build einer Android-App am Rechtlichen in „Über“ prüft: die gelesene
  Lizenzliste und die Titel „Datenschutz“, „Impressum“ und „Lizenzen“. Die Regel selbst bleibt.
- Korrektur: Der Skill nennt beim Bauen die Sicherung neben Rahmen, Einstellungen, „Über“ und Lizenzen; ohne Inhalte der
  Person fällt sie weg (TEC-15). `rules/home.json`: TEC-15 auf Android „usage“ statt „missing“, die Vorlage bringt den
  Baustein mit. `design/parts/range.md`: der runde Daumen gilt fürs Web, auf Android ist er der Balken der Plattform.
- Geändert: MOB-12. Die Filterwahl einer Kamera für Seiten kennt einen vierten Filter „Verbessert“ an zweiter
  Stelle, wo die App ihn anbietet: weißes Papier, ausgeglichene Schatten, die Farben bleiben (Stempel, Textmarker).
  Die Bildrechnung bringt die App mit; ohne Angabe bleibt es bei drei Filtern. Regler darunter sind Regler des
  Systems. Vorläufig: Wort und Stelle. Seite `design/parts/camera-and-photos.md`.
- Regler (`design/parts/range.md`): ein Baustein für Android (`SbSlider`) und React (`Range`) neben `sb-range`;
  Schritte als Abstand, Tasten, Name und Wert für den Screenreader, gesperrter Zustand und erzwungene Farben.

- Neu: TEC-15. Jede App mit Inhalten der Person sichert sie von selbst in einen Ordner, den die Person
  über die Ordnerwahl des Systems gewählt hat, verschlüsselt mit einem einmal aus ihrem Passwort abgeleiteten
  Schlüssel (PBKDF2-HMAC-SHA256, Salt je Reihe), den ein Keystore-Schlüssel versiegelt; das Passwort wird nie
  gespeichert, jede Datei geht allein mit dem Passwort auf. Täglich oder wöchentlich und kurz nach einer Änderung,
  die neuesten Dateien bleiben, neutrale Namen, ein ruhiger Hinweis; „Aus Sicherung wiederherstellen“ neben der
  Hauptaktion der leeren Kernansicht. Inhalte der Person sind, was sie über die Zeit anlegt oder erfasst und nach
  einem Verlust nicht in wenigen Minuten neu anlegen kann; eine App ohne solche Inhalte (nur Einstellungen oder
  Voreinstellungen eines Werkzeugs wie ein Würfelset) hat keine Sicherung und keine ihrer Berechtigungen. Neue Seite
  `design/parts/backup.md`.
- TEC-13: Außerhalb des verschlüsselten Speichers darf neben den Geheimnissen der Zugangssperre auch der Schlüssel
  der automatischen Sicherung liegen, versiegelt mit einem eigenen Keystore-Schlüssel (TEC-15). TEC-12: Die
  automatische Sicherung in einen Ordner, den die Person gewählt hat, ist eine Handlung der Person (TEC-15).
- TEC-14: Auch die Berechtigungen einer Bibliothek zählen; WorkManager bringt vier mit und kommt nur mit einer
  Aufgabe, die die App hat, etwa der automatischen Sicherung. Die Prüfung nennt den Vergleich der Berechtigungen
  des Release mit `release-permissions.txt` in der CI des Starters.

- Neue Produktart Browser-Erweiterung (Chrome und Firefox, Manifest V3): Seite `design/platforms/extension.md`, Zeile
  `browser-extension` in der Tabelle des Skills und im Abschnitt für die `AGENTS.md`. Neuer Bereich „Plattform
  Erweiterung“ (ERW) im Katalog.
- Neu, vorläufig: ERW-01. Das Popup ist eine Ansicht ohne Navigation, ohne Menü „Mehr“ und ohne Start; unten
  höchstens eine Hauptaktion, ein Link führt zur Optionsseite; auf einer Seite ohne Wirkung der leere Zustand.
- Neu, vorläufig: ERW-02. Berechtigungen nur für das, was die Erweiterung tut; Zugriff auf Seiten erst beim Auslösen
  und nur für den Ursprung der offenen Seite, mit einer Zeile, wofür.
- Neu, vorläufig: ERW-03. Ein Inhaltsskript läuft nur auf Auslösen; seine Oberfläche steht in einem geschlossenen
  Shadow DOM, Esc beendet es, die Seite bleibt unverändert.
- Kernregeln 28 und 29: „Hell oder Dunkel“ steht in einer Erweiterung im Menü „Mehr“ ihrer Optionsseite; das Popup
  einer Erweiterung hat keinen Start.

- FAR-02: eine zweite Ausnahme. Die drei Arten der Rückmeldung (EIN-07) stehen als Icon in einem Kreis auf
  danger-subtle, success-subtle und accent-subtle; Text steht nie auf dieser Fläche.

- Neues Bauteil Rückmeldung (`design/parts/feedback.md`): Fehler, Wunsch oder Frage aus dem Produkt, ohne Konto, als
  öffentliches Issue des Produkts. Panel auf dem Desktop, Sheet in zwei Schritten auf dem Telefon, nur das Textfeld
  ist Pflicht; ein Bild mit geschwärzten privaten Elementen geht erst nach einem Blick mit, in Produkten mit
  sensiblen Daten keines. Im Web und auf Android noch ohne Teil.
- Neu, vorläufig: NAV-12. „Rückmeldung geben“ steht im Menü „Mehr“ jeder Ansicht vor „Hilfe“, auf Websites im Fuß
  und auf Fehlerseiten; Schütteln auf Android nur, wenn eingeschaltet; nie ein schwebender Knopf. Das Menü
  (`menu.md`) nennt den Platz.
- Neu, vorläufig: EIN-07. Das Formular der Rückmeldung: ein Pflichtfeld, höchstens drei Bilder, ein Bild erst nach
  dem Blick, was mitgeht ist einsehbar; eine App ohne INTERNET öffnet das Formular im Browser, ohne Bild.
- Neu: TEC-14. So wenige Berechtigungen wie möglich, besonders INTERNET; wo der Zweck der App davon profitiert, ist
  INTERNET erlaubt, mit Eintrag in der Liste der Berechtigungen und dem Ziel in den Fakten.

- Kopie des Systems auf sebaro Foundry v3.1.2: dunkles Thema mit hellerem Grund, Personen-Töne, Stimme für einen
  Stapel, 12 px zwischen den Karten eines Boards.
- Neue Werte des dunklen Themas (kühl `bg` `#1B1E24`, `surface` `#1E2126`, `surface-sunken` `#101419`, `border`
  `#3B3E45`, `border-strong` `#76797F`) und die neu gemessenen Kontraste in FAR-05, FAR-06, FAR-07, FAR-08, FAR-09,
  FAR-11, EBE-01, LNK-01, STA-03, STA-08, EIN-02, ICO-03, ICO-07 und DAT-11. Die Grenzen bleiben.
- FAR-16: Die Werkstatt liefert zwölf Personen-Töne; der Satz über die Zeit ohne Töne entfällt. Teile: `sb-person`
  und `data-sb-person` im Web, `SbAvatar(tone)` und `SbPerson` auf Android (`avatar.md`, Zuordnung in
  `rules/home.json`).

- HAL-05 und Zusammenarbeit (`design/parts/collaboration.md`): Die Zeitbox darf am Ende einmal leise einen Ton
  geben, aber nur über einen persönlichen Schalter in der Einstellungsansicht, ab Werk aus. Während sie läuft, bleibt
  sie ohne Ton.
- Neu: FAR-16. Personen sind eine eigene Farbaufgabe: In einer App, in der mehrere zusammenarbeiten, darf das Produkt
  jeder Person einen festen Ton aus den Personen-Tönen der Tokens geben, nur als 2-px-Ring um die Initialen oder als
  kleiner Ring vor dem Namen, nie als Fläche, Textfarbe oder einziges Merkmal. Bis die Werkstatt die Töne liefert,
  bleibt der Ring `border-strong`. FAR-01 nennt die Aufgabe, DAT-06 den 2-px-Ring; Zusammenarbeit und Person
  (`avatar.md`) verweisen darauf.
- Zusammenarbeit: Ein Stapel bekommt eine Stimme als Ganzes, in seinem Rahmen; seine Karten haben dann keine.
- Zuordnung (`rules/home.json`): FAR-16 gehört zu den Bauteilen, im Web und auf Android noch ohne Teil.

## 4.1.0 · 2026-11-22

- Toast (`design/parts/toast.md`): Gehört ein Feld zur Hauptaktion und steht direkt über ihr, steht der Toast über
  dem Feld, nie darauf.
- Skill: Die Startvorlagen bringen `AGENTS.md` mit dem sebaro-Abschnitt und `docs/ansichten.md` für die Liste der
  Ansichten mit; der Skill verweist darauf, statt den Abschnitt einfügen zu lassen.
- Ansichtstyp `list` (`design/views.md`): Eine Liste zum Abhaken ist eine Form der Liste. Ein Druck auf die Zeile
  hakt den Eintrag ab, statt das Detail zu öffnen.
- MOB-02: Das Lint-Skript für Android hat die Regeln A1–A8, nicht A1–A9.
- Neu: TEC-12. Alles, was ein Produkt speichert, hat eine von drei Klassen: sensibel (besondere Kategorien nach Art. 9
  DSGVO, Zugangsdaten, Tokens, Kopplungsschlüssel, genaue Standortverläufe und alles, woraus sie sich ableiten
  lassen), normal (App-eigener Speicher, keine Cloud-Sicherung) oder technisch (Klartext erlaubt). Normale und
  technische Daten ziehen beim Gerätewechsel von Gerät zu Gerät mit um (Android: `allowBackup="true"`,
  `<device-transfer>` schließt nur Sensibles aus, `<cloud-backup>` alles).
- Neu: TEC-13. Sensible Daten liegen nur verschlüsselt mit einem hardwaregestützten Schlüssel, in einem
  verschlüsselten Datenspeicher je App; getrennt davon dürfen nur die Geheimnisse der Zugangssperre liegen (PIN-Hash,
  Hash des Wiederherstellungscodes), langsam gesalzen gehasht und mit einem eigenen Keystore-Schlüssel versiegelt. Nie
  im Klartext, ohne Cloud-Sicherung und ohne Übertragung auf ein neues Gerät (Speicher, Passphrase und Sperre unter
  `<device-transfer>` ausgeschlossen), mit Fehlerzustand statt stillem Löschen und einem Test gegen Klartext; ein
  lesbarer Export nur auf ausdrückliche Wahl der Person; FLAG_SECURE, wo ein Bildschirm sensible Inhalte zeigt, nie
  ohne einen Schalter in den Einstellungen, der Bildschirmfotos erlaubt (den Standard legt das Produkt fest und
  begründet ihn; keine Ansicht ist immer gesperrt; Desktop mit dem Inhaltsschutz des Fensters ebenso, die Web-App kann
  nichts sperren und hat keinen Schalter); Android ohne `androidx.security:security-crypto`; dazu Web-App, Desktop und
  Website und die Grenzen jedes Wegs.
- Zuordnung (`rules/home.json`): TEC-12 gehört zum Start eines Produkts, TEC-13 zu seinen Prüfungen.

## 4.0.0 · 2026-11-21

Der Blueprint sagt, was gilt und warum. Technik, Startvorlagen und das Entscheidungsprotokoll liegen in der Werkstatt.

- Alle Regeln: Die Felder `decisions` und `source` und die Nummern des Entscheidungsprotokolls im Text entfallen;
  `why` nennt den Grund einer Regel in ein bis drei Sätzen, ohne ihre Geschichte.
- HAL-07, HAL-08, TEC-04, TEC-07: der heutige Weg. Ein Produkt holt seine Kopie aus einem Release der Werkstatt und
  hält sie mit `update-copy.mjs` der Kopie aktuell.
- Entfallen, weil sie nur die Werkstatt betreffen: HAL-01, HAL-02, FAR-04, FAR-13, ZEI-02, ZEI-03, ZEI-04, ZEI-05,
  ZEI-08, ZEI-09, ZEI-10, ZEI-11, ZEI-12, ICO-01, ICO-02, STR-02, TEC-11.
- Neu: eine Seite je Bauteil (`design/parts/`) und je Produktart (`design/platforms/`). Die Startvorlagen,
  `design/parts.md` und der Abgleich mit der Werkstatt entfallen hier.
- STA-06: Lokale Arbeit zeigt nie einen Kreisel; dauert sie länger als etwa 1 s, steht ein kurzer Satz dort, wo das
  Ergebnis stehen wird.
- AKT-07, AKT-10: Eine Detailansicht zeigt „… löschen“ sichtbar am Ende ihres Inhalts; ein „Mehr“-Menü gibt es erst
  bei mehreren seltenen Aktionen, dann mit dem Löschen zuletzt.
- FOR-03: Gestrichelt nur, wo der Strich etwas bedeutet: „offen“, Ziellinie, zweite Datenreihe, „offline“ am Avatar.
- MOB-12: Der Blitz ist eine Taste mit dem Menü „Auto“, „An“, „Aus“; dunkel sind nur die Kamera und die Seitenansicht
  im Vollbild.
- DAT-13: Die Hauptaktion nennt die Spalte nur, solange die Tafel gewischt wird; breit heißt sie „Neue Karte“.
- ZEI-13: In „Über“ folgt auf den Kopf die Absenderzeile „Ein Werkzeug von“ mit dem Markenschild, dann die Fakten.
- STR-03, ZEI-01: Jeder Schritt der Einführung hat sein eigenes Bild; der Einstieg hat keine Produktfläche.
- ICO-07: Ein Produkt zeichnet die Bilder seiner Einführung selbst, im Stil der Spots; sonst bleibt es bei den vier
  Spots des Sets.
- EBE-07, DSK-08: Ein Menü schließt sich, wenn die Seite scrollt.
- EBE-05: Eine Taste „Kopieren“ zeigt 2 s „Kopiert“ in sich selbst; die Kurzmeldung gibt es nur, wo keine Taste
  sichtbar bleibt.
- BEL-10, BEL-05: Mit veralteten Fakten entfällt der erzeugte Hinweis unter der Aktion; die Zusammenfassung zählt in
  der Folge bestanden, offen, übersprungen, nicht bestanden.
- STR-01, HAL-07: Den Start in der Produktfarbe haben nur Apps (Handy, Web-App, Desktop); eine Website ist sofort
  lesbar.
- TEC-06: `CHECKS.md` eines Produkts ist kurz: nur, was keine Prüfung sieht, und jede Ausnahme mit ihrem Grund, kein
  Protokoll der Läufe.
- TEC-09, WEB-03: Ein Produkt liefert die Lizenztexte dessen mit, was es enthält: Eine App führt aus „Über“ zur
  Lizenzliste, eine Website verlinkt „Lizenzen“ im Fuß. Der Anbietertext der Startvorlage ist ein markierter
  Platzhalter, der jedes Release aufhält.
- NAV-06: Eine Produkt-Website trägt ihre eigenen wenigen Wörter im Kopf; die vier Wörter gehören der Website der
  Familie. Eine Web-App ohne Fenster hat den App-Rahmen mit drei bis fünf Orten; Hell oder Dunkel, Farbton und
  Sprache wählt sie im Menü „Mehr“.
- TEC-02: „Ohne Skript richtig, klassische Skripte“ gilt für die Skripte der Kopie und für Websites; ein Produkt aus
  einem Framework rendert durch dieses.
- DSK-10: Eine leere Sammlung sagt auch dort, wo Dokument-Reiter stehen, „Noch keine …“ und wie sie sich füllt.
- Kernregel 25: In der oberen Leiste steht die Kachel neben dem Titel der Ansicht.
- ZEI-06, WEB-10: Der Wortlaut folgt dem: Die Kachel steht neben dem Namen oder, in der oberen Leiste einer App,
  neben dem Titel der Ansicht; DE / EN als Auswahl gilt für Websites mit einer Hülle, eine Web-App wählt die Sprache
  in „Mehr“.
- Zuordnung (`rules/home.json`): FOR-05 und STA-08 haben auch in Compose ein Bauteil.

## Frühere Versionen

Die Versionen bis 3.0.0 stehen im Archiv.
