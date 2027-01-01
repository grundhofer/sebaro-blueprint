# Visual check

Before a production release a subagent walks these points on the contact sheet: the CI artifact with the pictures
of every view in light and dark, narrow and wide, and at large text. Only what a picture shows is here; the
product's lints and tests check the rest. „K10“ is core rule 10 of `design/KERN.md`.

It writes `docs/abnahme.md`: for each view a table with every point, the verdict „erfüllt“, „verletzt“ or „nicht
sichtbar“, and one sentence naming the picture. At the end it names what no picture shows (behaviour, „Rückgängig“,
keyboard, motion, screen reader, a real device) as unchecked.

| ID | Question |
|---|---|
| S01 | Main action: at most one shape in the action blue, for what people do most in the view or to go on with what is begun, the lowest control, verb plus thing (a bare symbol only for „add“), last in its group; none in a dialog or without a clear next step, on a detail view only the item's own next step („Abspielen“), never editing? (K10) |
| S02 | Light: only behind the main action, never over tiles or text, none while it waits and none where no main action is? (K6) |
| S03 | Waiting: where something is missing, is the key pale and do its words name what is missing? (K11) |
| S04 | Empty: does every list, overview and search show „Noch keine …“ with one sentence on how it fills, the action still at the bottom? (K18) |
| S05 | Error: does every error say in words what happened and what to do, where it happened, never in a message? (K12, K17) |
| S06 | Busy and result: does the main action show its own progress and result, with no spinner over the view? (K11, K18) |
| S07 | Words: „du“, short noun titles (a form's title may be a verb group: „Kauf bearbeiten“), numbers and dates in the page's language, no text of the other language left in a picture? (K21) |
| S08 | Honest: no claim without proof, missing values said in words, invented data marked „Beispieldaten“? (K22) |
| S09 | Light and dark: does every view work in both, nothing lost on either ground, a code a machine reads dark on light? (K5) |
| S10 | Wide: does the view take the form of its kind (rail and two panes from 840 dp), start-aligned, only the main number centred? (K8, K15) |
| S11 | Narrow and large text: nothing scrolls sideways, nothing overlaps or is cut except by „…“, or at the edge of a board or table that scrolls in its own box? (K23) |
| S12 | Colour: the current place, every choice and today's date tile in the dark place blue, no other coloured ground behind text than the pale head and the one thing in the app colour; the app colour only in the app icon and on at most one thing (the Spur, or on Android what the view is about), never on a key, text or state and never beside a status colour? (K3, K4) |
| S13 | Bar: „Menü“ and at most three places with icon and word, the current one filled, the main action apart? (K3, K14) |
| S14 | Tiles and lists: every list in one tile without lines, a sign before every entry (settings and menus need none), before the list at most one answer or entry, in the head or in a nearer tile, a shadow only under what floats? (K9) |
| S15 | Status: glyph plus word, never colour alone? (K16) |
| S16 | Data: where something leaves the device, the line that says where it goes; none where nothing leaves? (K13) |
| S17 | Fixed places: „Hell oder Dunkel“ where the kind puts it; „Über“ with app icon, name, version and „Ein Werkzeug von“, in a game too? (K5) |
| S18 | Head (Android phone): does the view with the one answer people open the app for show it in the pale head, at most one such view per place of the bar, nothing made up and nothing said twice, „x of y“ with a framed band under the number instead of the Spur, its rest pale, its share said in words, blue where a warning or an error can stand beside it? No head on a list, settings, a form, an editor or the camera, and at 200 % text the calm form? (K4) |
| S19 | After saving: what stands there then: the place one came from with a short message, the new thing itself, or a tile with one next step where the result usually leaves the app? (K10) |
