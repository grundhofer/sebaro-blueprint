# Visual check

Before a production release a subagent walks these points on the contact sheet: the CI artifact with the pictures
of every view in light and dark, narrow and wide, and at large text. Only what a picture shows is here; the
product's lints and tests check the rest. „K12“ is core rule 12 of `design/KERN.md`.

It writes `docs/abnahme.md`: for each view a table with every point, the verdict „erfüllt“, „verletzt“ or „nicht
sichtbar“, and one sentence naming the picture. At the end it names what no picture shows (behaviour, keyboard,
motion, screen reader, a real device) as unchecked.

| ID | Question |
|---|---|
| S01 | Primary action: at most one lime action, at the bottom of the area it acts on, verb plus thing, last in its group; none on a detail view or without a clear next step; a dialog has no lime and may show two or three outlined actions? (K12, K13) |
| S02 | Empty: does every list, overview and search show „Noch keine …“ with one sentence on how it fills, the action still at the bottom? (K22) |
| S03 | Error: does every error say in words what happened and what to do, where it happened, never in a toast? (K14, K21) |
| S04 | Busy and result: does the primary action show its own progress and result, with no spinner over the view? (K14, K22) |
| S05 | Words: „du“, short noun titles (a form's title may be a verb group: „Kauf bearbeiten“, „Import prüfen“), numbers and dates in the page's language, no text of the other language left in a picture? (K26) |
| S06 | Honest: no claim without proof, missing values said in words, invented data marked „Beispieldaten“? (K27) |
| S07 | Light and dark: does every view work in both, nothing lost on either ground, a code a machine reads dark on light? (K7) |
| S08 | Wide: does the view take the form of its kind at width (rail and two panes on a phone app from 840 dp), start-aligned? (K9, K18) |
| S09 | Narrow and large text: nothing scrolls sideways, nothing overlaps or is cut except by „…“, or at the edge of a board or table that scrolls sideways in its own box, which shows that it scrolls? (K30) |
| S10 | Colour: product colour only in the tile, the start and at most one product area; cobalt only for place, link, focus and the selected mark; no tinted ground? (K4, K5, K6) |
| S11 | Place: does every navigation mark the current place with the cobalt line and a second cue? (K17) |
| S12 | Layers and lists: layers set off by the layer line, no shadow; lists as flat rows with hairlines; cards only to group? (K10) |
| S13 | Status: glyph plus word, never colour alone? (K20) |
| S14 | Data path: under every action that stores or sends, the line that says where the data goes? (K16) |
| S15 | Fixed places: „Hell oder Dunkel“ with „Farbton“ where the kind puts it; „Über“ with tile, name, version and „Ein Werkzeug von“, in a game too? (K28, K29) |
