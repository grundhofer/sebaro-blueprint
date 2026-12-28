# sebaro: die Kernregeln

Die 24 Regeln, die du im Kopf haben musst, wenn du einen Bildschirm in sebaro baust oder änderst. `[AKT-01]`
verweist auf den Grund im Katalog `rules/rules.json`; wo er etwas anderes sagt, gelten diese Regeln. Eine Marke
nennt, was eine Regel trägt: ein Bauteil oder Lint der Kopie (L: `checks/lint-web.sh`, A: `checks/lint-android.sh`);
[du]: nur du. Die Regel gilt so oder so. Sie sagen dasselbe wie die englische Fassung [KERN.md](KERN.md).

## Das System

1. [du] Nimm die Bauteile und Tokens deiner sebaro-Kopie und ändere sie nie. Keine rohen Farben, Größen oder
   Schriften, kein zweites Designsystem. Ein fehlendes Bauteil baust du neben der Kopie aus Tokens und vorhandenen
   Bauteilen; es bekommt eine Zeile mit seiner `[kennung]` in der Lückenliste des Projekts. Eine Abweichung wird im
   Produkt entschieden und festgehalten. [HAL-07, TEC-01]
2. [du] Bau jeden Bildschirm aus einem Ansichtstyp (`views.md`). Füll seine Plätze; seine festen Punkte änderst du nur
   für die eine Ansicht, für die es die App gibt.

## Farbe und Licht

3. [Lint L1/L2/L4/A3/A5] Blau ist die eine Familienfarbe. Nur die Hauptaktion ist mit `primary-action` gefüllt. Der
   aktuelle Ort, eine gewählte Möglichkeit und die heutige Datumskachel sind mit `place-fill` gefüllt. Links, Fokus und
   kleine Zeichen nehmen `accent`. Statusfarben: nur als Glyphe mit Wort. Alles andere ist neutral, und keine weitere
   farbige Fläche steht hinter Text. [FAR-01, FAR-02, NAV-01]
4. [du] Die App-Farbe steht in einem Teil des App-Icons und im gefüllten Teil der Spur, sonst nirgends. Die Spur ist die
   dünne Linie unter der einen Hauptzahl einer Ansicht: höchstens eine je Ansicht, nur bei „x von y“ mit festem y. Sie
   zeigt dieselbe Größe wie die Zahl und urteilt nie. Jeder andere Anteil darf einen ruhigen blauen Balken haben.
   [ZEI-01]
5. [du] Hell und Dunkel sind gleichwertig: Jede Ansicht funktioniert in beiden, und jedes Produkt bietet die Wahl
   „Hell oder Dunkel“ an. [FAR-09, AKT-09]
6. [Bauteil SbPrimaryAction] Blau heißt: geht. Licht heißt: jetzt. Das eine Licht liegt hinter der Hauptaktion: ruhig,
   bereit, wenn es weitergehen kann, und kurz nach dem Erfolg geschafft. Es liegt nie über Kacheln oder Text, pulsiert
   nie und sagt nie etwas allein. Keine Hauptaktion, kein Licht. Man kann es abschalten; Nachtansichten haben keins.
   Sonst keine Verläufe, kein Leuchten, kein Schmuck. [FOR-03, HAL-06]

## Schrift, Raum, Form

7. [du] Zwei Schriftfamilien: sebaro Sans für alles, sebaro Mono für Code, Kennungen und Versionen. Nur die
   Schriftrollen der Tokens (12, 14, 16, 18, 24, 38, 60); 60 gehört der einen Hauptzahl. Zahlen mit Tabellenziffern,
   nie in Mono. [SCH-01, SCH-03, SCH-04]
8. [du] Abstände nur aus der Skala (4, 8, 12, 16, 24, 32), Höhen 48, 56 oder 60, eine Dichte. Alles richtet sich am
   Anfang aus. Mittig darf nur die eine Hauptzahl mit ihrer Spur stehen. [RAU-01, RAU-04, RAU-05]
9. [Bauteil SbListRow] Eine Form trennt Ebenen: die Kachel, ein hellerer Grund mit runden Ecken, nie eine Linie oder
   eine Tönung. Eine Liste steht in einer Kachel, ohne Linien zwischen den Zeilen; nur, was jetzt zählt, darf davor in
   einer näheren Kachel stehen. Nur Schwebendes hat einen weichen Schatten: Leiste, Blatt, Dialog, Meldung, Menü. Radien 4, 12,
   17, 22, 28; innerer Radius = äußerer Radius minus Innenabstand. [EBE-01, DAT-01, FOR-01]

## Aktionen

10. [Lint A8] Höchstens eine Hauptaktion je Ansicht (zwei Spalten sind eine Ansicht). Sie ist das
    unterste Bedienelement, steht abgesetzt unten am Ende, als letzte ihrer Gruppe, und sagt Ding und Verb („Eintrag
    anlegen“); ein bloßes Zeichen nur für „hinzufügen“. Keine, wo es keinen klaren nächsten Schritt gibt, und
    keine in einem Dialog; in einer Detailansicht nur der nächste Schritt der Sache selbst („Abspielen“), nie das
    Bearbeiten. Alles andere ist leiser: höchstens eine ruhige Taste je Bereich
    (`control-fill`), dann Textaktionen. [AKT-01, AKT-02, AKT-04, AKT-06, AKT-11]
11. [Bauteil SbPrimaryAction] Solange etwas fehlt, wartet die Hauptaktion: eine blasse Taste, deren eigene Wörter es
    nennen („Erst Betrag eingeben“); ein Druck führt dorthin. Sie zeigt ihren Fortschritt und ihr Ergebnis selbst.
    Kein Ladekreis über der Ansicht. [STA-03, AKT-05]
12. [Bauteil SbToast] Ein gespeicherter Eintrag wird sofort gelöscht, und eine Meldung mit „Rückgängig“ holt alles
    zurück, auch Anhänge und Verknüpfungen. Ein Dialog fragt nur bei mehreren Einträgen auf einmal, einem Behälter mit
    Inhalt, allen Daten, einem Konto, einer Wiederherstellung, die überschreibt, oder wo das Produkt einen Eintrag
    nicht vollständig zurückholen kann. Er nennt, was verloren geht. Wer ein Formular mit ungesicherten Eingaben
    verwirft, bekommt auch „Rückgängig“ oder wird gefragt. Eine Meldung trägt nie einen Fehler. [AKT-08, EBE-05]
13. [du] Wo etwas das Gerät verlässt, sagt eine Zeile bei dieser Aktion, wohin. Was auf dem Gerät bleibt, bekommt
    keine. [BEL-10]

## Navigation

14. [Bauteil SbNavigationBar] Handy: eine schwebende Leiste mit „Menü“ und höchstens drei Orten, jeder mit Icon und
    Wort, der aktuelle gefüllt. „Menü“ nennt nur, was die Leiste nicht zeigt. Weniger als zwei Orte: keine Leiste.
    Eine Unteransicht hat stattdessen „Zurück“. Ein Werkzeug, das an Ort und Stelle wirkt, darf allein ein Icon sein,
    ein Ort nie. [NAV-02, NAV-03]
15. [Bauteil SbAppFrame] Breit: Eine App zeigt ab 840 dp eine Leiste am Rand und zwei Spalten, die Liste am Anfang,
    das Detail am Ende. Eine Website und ein Ablauf im Browser mit seinen Phasen haben die Navigation oben. Die
    Kopfleiste trägt nie die Hauptaktion. [NAV-04, NAV-05]

## Inhalt

16. [Bauteil SbStatus] Status ist eine Glyphe mit einem der festen Wörter, nie nur Farbe. Deaktiviertes bleibt lesbar.
    [STA-01, STA-02]
17. [Bauteil SbTextField] Felder haben eine sichtbare Beschriftung darüber. Ein Fehler ist ein roter Rand, eine Glyphe
    und ein Satz, der sagt, was falsch ist und was zu tun ist. [EIN-01, EIN-02, TXT-07]
18. [du] Leer: „Noch keine <Dinge>“ und ein Satz, wie es sich füllt; die Aktion bleibt unten. Laden: Arbeit auf dem
    Gerät zeigt keinen Ladekreis; dauert sie länger als etwa 1 s, steht ein kurzer Satz dort, wo das Ergebnis stehen
    wird („Wird gesichert …“). Arbeit über das Netz sagt nach 1 s „Wird geladen …“. [DAT-07, STA-06]
19. [Lint A6] Ruhig: keine Zähler auf Icons, keine roten Punkte, keine Banner. Bewegung antwortet nur auf eine Aktion
    (8 px von unten, höchstens 200 ms) und folgt der Einstellung „Bewegung reduzieren“ des Systems. [HAL-05, BEW-01,
    BEW-02, BEW-04]
20. [du] Icons nur aus dem sebaro-Satz, jedes für eine Funktion, in 20, 24 oder 28. Pfeile und Winkel sind Icons,
    keine Schriftzeichen. Gefüllt nur für den aktuellen Ort, einen eingeschalteten Zustand und Status. Ein App-Icon
    wird nie verändert. [ICO-03, ZEI-07]

## Wörter

21. [du] Deutsche Oberflächen sagen „du“. Titel sind kurze Substantive. Zahlen: ein geschütztes Leerzeichen (U+00A0)
    zwischen Zahl und Einheit, „10.000“, „12,90 €“, „08:00–22:00“. Jede Zeichenkette kommt aus der Texttabelle. Apps
    und Websites erscheinen ab der ersten Version auf Deutsch und Englisch; eine Inhaltsseite mit Artikeln bleibt in
    ihrer einen Sprache. [TXT-01, TXT-03, TXT-04, TEC-10]
22. [Lint L6] Ehrlich: keine Behauptung ohne Beleg, konkrete Fakten statt Werbesätzen, Fehler und fehlende Werte in
    Worten, Beispieldaten als „Beispieldaten“ markiert. Nichts lädt von fremden Servern. [HAL-03, HAL-04, HAL-09,
    BEL-01, BEL-09]

## Boden der Barrierefreiheit

23. [du] Dieser Boden reicht. Leg nichts darauf, wo es die normale Bedienung schlechter macht. [ZUG-01 bis ZUG-04]
    - Der Kontrast kommt aus den Tokens (4,5:1 für Text, 3:1 für großen Text und Formen).
    - Tippziele 48 dp oder px. Kompakte Zeilen mit 32 px nur in Desktop-Fenstern, die mit einem Zeiger bedient werden.
    - Jedes Bedienelement hat einen Namen. Der Fokus ist sichtbar. Im Web und auf dem Desktop gehen die Hauptwege mit
      der Tastatur.
    - Text folgt der Schriftgröße des Systems. Prüf jeden Bildschirm einmal bei großer Schrift (Android Stufe 1,3, Web
      200 % Zoom bei Desktop-Breite), vor allem die Leiste, die Hauptzahl und die Auswahl. „…“ ist erlaubt.
    - Im Web: Überschriften, Bereiche, die Sprache der Seite und Alternativtexte.

## Fertig

24. [du] Ein Bildschirm ist fertig, wenn die Prüfungen des Projekts grün gelaufen sind und du ihn in Hell und Dunkel
    angesehen hast, auf dem Handy und breit. Sag, was du nicht prüfen konntest. [TEC-06]
