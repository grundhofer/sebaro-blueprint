# sebaro: die Kernregeln

Die 31 Regeln, die du im Kopf haben musst, wenn du einen Bildschirm in sebaro baust oder änderst. `[AKT-01]`
verweist auf den Grund im Katalog `rules/rules.json`; wo er etwas anderes sagt, gelten diese Regeln. Eine Marke
nennt, was eine Regel trägt: ein Bauteil oder Lint der Kopie (L: `checks/lint-web.sh`, A: `checks/lint-android.sh`)
oder der Starter; [du]: nur du. Die Regel gilt so oder so. Sie sagen dasselbe wie die englische Fassung
[KERN.md](KERN.md).

## Das System

1. [du] Nimm die Bauteile und Tokens deiner sebaro-Kopie. Keine rohen Farben, Größen oder Schriften, kein zweites
   Designsystem. Ändere die Kopie nie. [HAL-07, TEC-01]
2. [du] Bau jeden Bildschirm aus einem Ansichtstyp. Füll seine Plätze; seine festen Punkte änderst du nur für die eine
   Ansicht, für die es die App gibt.
3. [du] Fehlt ein Bauteil, bau es neben der Kopie aus Tokens und vorhandenen Bauteilen und trag es in die Lückenliste
   des Projekts ein. Eine Abweichung wird im Produkt entschieden und festgehalten. Nach sebaro kommt sie, wenn ein
   zweites Produkt sie braucht: Eine Lückenzeile beginnt mit `[kennung]`, ein Werkzeug der Foundry zählt sie, ein
   Release nennt `closes: [kennung]`.

## Farbe

4. [Lint L1/L4/A3] Eine Farbe, eine Aufgabe. Kobalt: der aktuelle Ort, Link, Fokus, Auswahlmarke. Lindgrün: der eine
   nächste Schritt und das Markenschild von sebaro. Statusfarben: nur als Glyphe mit Wort. Alles andere ist grau mit
   Haarlinien. [FAR-01, FAR-03, EIN-03]
5. [Lint L3/A1/A2] Die Produktfarbe steht in der Zeichenkachel der App, auf dem Startbildschirm und in höchstens einer
   Produktfläche je Ansicht, und nur auf Übersicht (ein Wert), Detail mit einem Wert, Ergebnis und leerem Zustand. Nie
   hinter Bedienelementen oder Links. [ZEI-01]
6. [Lint L2/A5] Keine farbige Fläche hinter Text außer der Hauptaktion. Die Gründe sind die vier Grautöne der Tokens.
   [FAR-02, FAR-05]
7. [du] Hell und Dunkel sind gleichwertig. Jede Ansicht funktioniert in beiden und in den Farbtönen „Kühl“ und „Warm“.
   Eine Ausnahme: Ein Bild, das eine Maschine liest (ein QR- oder Strichcode), bleibt auch im Dunkelmodus dunkel auf
   hell, in den Farben des hellen Modus und mit hellem Rand. [FAR-09, FAR-15]

## Schrift, Raum, Form

8. [du] Zwei Schriftfamilien: sebaro Sans für alles, sebaro Mono für Code, Kennungen und Versionen. Nur die
   Schriftrollen der Tokens. Zahlen mit Tabellenziffern, nie in Mono. [SCH-01, SCH-03, SCH-04]
9. [du] Abstände nur aus der Skala. Das Layout richtet sich am Anfang aus, nie mittig. Feste Zeilenhöhen, eine Dichte.
   [RAU-01, RAU-04, RAU-05]
10. [Bauteil SbCard/SbListRow] Ebenen trennt die 2 px breite Ebenenlinie, nie Schatten, Tönung oder Höhe. Karten
    fassen nur Einstellungen oder Kennzahlen zusammen. Eine Liste besteht immer aus flachen Zeilen mit Haarlinien, in
    jeder App und bei jeder Breite. [EBE-01, EBE-02, DAT-01, FOR-02]
11. [du] Keine Verläufe, kein Leuchten, keine Texturen, kein Schmuck. Ein Radius je Klasse (4, 8, 16, 24). Die
    45°-Kante heißt „endgültig“ und steht nur auf Aktionen, die sich nicht rückgängig machen lassen.
    [FOR-01, FOR-03, FOR-04, HAL-06]

## Aktionen

12. [Lint A8] Höchstens eine lindgrüne Hauptaktion je Ansicht (ein Rahmen mit zwei Spalten ist eine Ansicht), unten in
    dem Bereich, auf den sie wirkt, beschriftet mit Ding und Verb („Eintrag anlegen“), als letzte ihrer Gruppe. Keine,
    wo es keinen klaren nächsten Schritt gibt; eine Detailansicht hat keine. [AKT-01, AKT-02, AKT-04, AKT-11]
13. [du] Drei Stufen: Lindgrün für den nächsten Schritt, höchstens eine umrandete Aktion je Bereich, alles andere ist
    eine Textaktion. [AKT-06]
14. [Bauteil SbPrimaryAction/SbToast] Die Hauptaktion zeigt ihren eigenen Fortschritt und ihr Ergebnis. Kein Ladekreis
    über der Ansicht. Eine Kurzmeldung nur für ein umkehrbares Ergebnis, mit „Rückgängig“; die einzige ohne bestätigt
    eine Kopie, wo keine Taste „Kopieren“ sichtbar bleibt. Eine Taste „Kopieren“ zeigt 2 s lang „Kopiert“ in sich
    selbst. Ab Android 13 bestätigt das System die Kopie: keine Kurzmeldung. [AKT-05, EBE-05]
15. [du] Wer etwas Gespeichertes löscht, wird immer in einem Dialog gefragt, der sagt, was verloren geht.
    [AKT-07, AKT-08]
16. [du] Unter einer Aktion, die Daten verschickt, sagt eine Zeile, wohin. Nur lokal: „Bleibt auf diesem Gerät.“, in
    einer Android-App „Bleibt auf deinen Geräten.“
    [BEL-10]

## Navigation

17. [Bauteil SbNavigationBar] Der aktuelle Ort ist eine 3 px breite Linie in Kobalt und ein zweites Merkmal (gefülltes
    Icon, Schriftstärke). Was einen Ort öffnet, zeigt Icon und Wort; nur Werkzeuge, die an Ort und Stelle wirken,
    dürfen allein ein Icon sein. [NAV-01, NAV-02, NAV-10]
18. [Bauteil SbAppFrame] Handy: Navigation unten mit drei bis fünf Hauptzielen, Unteransichten bekommen „Zurück“. Ab
    840 dp: eine Leiste am Rand und zwei Spalten, die Liste am Anfang, das Detail am Ende. Die Kopfleiste trägt nie
    die Hauptaktion. [NAV-03, NAV-04, NAV-05]
19. [Bauteil SbLinkText] Ein Linkstil: das Wort in Textfarbe, 2 px breit in Kobalt unterstrichen. Ein Link, der die
    App verlässt, endet mit dem Icon für externe Links. [LNK-01, LNK-02]

## Inhalt

20. [Bauteil SbStatus] Status ist eine Glyphe mit einem der festen Wörter, nie nur Farbe. Deaktiviertes bleibt lesbar.
    [STA-01, STA-02, STA-03]
21. [Bauteil SbTextField] Felder haben eine sichtbare Beschriftung darüber. Ein Fehler ist eine rote Linie, eine
    Glyphe und ein Satz, der sagt, was falsch ist und was zu tun ist. [EIN-01, EIN-02, TXT-07]
22. [du] Leer: „Noch keine <Dinge>“ und ein Satz, wie es sich füllt; die Aktion bleibt unten. Laden: Arbeit auf dem
    Gerät zeigt keinen Ladekreis; dauert sie länger als etwa 1 s, steht ein kurzer Satz dort, wo das Ergebnis stehen
    wird („Wird gesichert …“). Arbeit über das Netz sagt nach 1 s „Wird geladen …“. [DAT-07, STA-06]
23. [Lint A6] Ruhig: keine Zähler auf Icons, keine roten Punkte, keine Banner. Bewegung antwortet nur auf eine Aktion
    (8 px von unten, höchstens 200 ms) und folgt der Einstellung „Bewegung reduzieren“ des Systems.
    [HAL-05, BEW-01, BEW-02, BEW-04]
24. [Bauteil SbBarChart/SbLineChart] Diagramme und Kennzahlen sind grau; nur der aktuelle Zeitraum steht in Kobalt.
    [DAT-04]
25. [du] Icons nur aus dem sebaro-Satz, jedes für eine Funktion. Pfeile und Winkel sind Icons, keine Schriftzeichen.
    Gefüllt nur für den aktuellen Ort, einen eingeschalteten Zustand und Status. Ein Zeichen wird nie verändert und
    steht immer neben dem Namen der App oder, in der Kopfleiste, neben dem Titel der Ansicht.
    [ICO-03, ICO-05, ICO-06, ZEI-06, ZEI-07]

## Wörter

26. [du] Deutsche Oberflächen sagen „du“. Titel sind kurze Substantive. Zahlen: ein geschütztes Leerzeichen (U+00A0)
    zwischen Zahl und Einheit, „10.000“, „12,90 €“, „08:00–22:00“. Kein Text wird im Code zusammengesetzt; jede
    Zeichenkette kommt aus der Texttabelle. Jede App und jede Website erscheint ab der ersten Version auf Deutsch und
    Englisch: je Sprache eine Datei oder ein Ordner, die Sprachen an einer Stelle benannt, so dass eine weitere
    Sprache ihre Dateien und ein Eintrag sind; eine Prüfung schlägt fehl, wenn einer Sprache ein Text fehlt. Eine
    Inhaltsseite mit Artikeln bleibt in ihrer einen Sprache, Deutsch oder Englisch.
    [TXT-01, TXT-03, TXT-04, TXT-12, TEC-10]
27. [du] Ehrlich: keine Behauptung ohne Beleg, konkrete Fakten statt Werbesätzen, Fehler und fehlende Werte in Worten,
    Beispieldaten als „Beispieldaten“ markiert. Nichts lädt von fremden Servern.
    [HAL-03, HAL-04, HAL-09, BEL-01, BEL-09, TXT-02]

## Feste Orte

28. [Starter SettingsScreen/More.tsx] Die Wahl des Erscheinungsbilds heißt „Hell oder Dunkel“, daneben steht „Farbton:
    Kühl · Warm“. Handy-App: in den Einstellungen. Website: ein Knopf im Kopf. Web-App und Optionsseite einer
    Erweiterung: im Menü „Mehr“. Desktop: im Menü „Darstellung“. [AKT-09]
29. [Starter AboutScreen/start.ts] Start: die ganze Fläche in der Produktfarbe mit dem weißen Symbol, dann die App;
    eine Website und das Popup einer Erweiterung haben keinen. „Über“ zeigt Kachel, Name, Version und den Absender:
    „Ein Werkzeug von“ (englisch „A tool by“), dann das Markenschild von sebaro. [STR-01]

## Boden der Barrierefreiheit

30. [du] Dieser Boden reicht. Leg nichts darauf, wo es die normale Bedienung schlechter macht. [ZUG-01 bis ZUG-04]
    - Der Kontrast kommt aus den Tokens (4,5:1 für Text, 3:1 für großen Text und Formen).
    - Tippziele 48 dp oder px. Kompakte Zeilen mit 32 px nur in Desktop-Fenstern, die mit einem Zeiger bedient werden.
    - Jedes Bedienelement hat einen Namen.
    - Der Fokus ist sichtbar. Im Web und auf dem Desktop gehen die Hauptwege mit der Tastatur.
    - Text folgt der Schriftgröße des Systems. Prüf jeden Bildschirm einmal bei großer Schrift (Android Stufe 1,3, Web
      200 % Zoom bei Desktop-Breite). Er muss benutzbar bleiben; „…“ ist erlaubt.
    - Im Web: Überschriften, Bereiche, die Sprache der Seite und Alternativtexte.

## Fertig

31. [du] Ein Bildschirm ist fertig, wenn die Prüfungen des Projekts grün gelaufen sind und du ihn in Hell und Dunkel
    angesehen hast, auf dem Handy und breit. Sag, was du nicht prüfen konntest. [TEC-06]
