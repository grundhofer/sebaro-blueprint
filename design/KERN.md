# sebaro core rules

The 24 rules for building or changing a sebaro screen. `[AKT-01]` points to its reason in `rules/rules.json`; this
file wins any conflict. A mark names what carries a rule: a part or a lint of the copy (L: `checks/lint-web.sh`,
A: `checks/lint-android.sh`); [du]: only you. The rule holds either way.

## The system

1. [du] Use the parts and tokens of your sebaro copy and never edit it. No raw colours, sizes or fonts, no second
   design system. A missing part is built beside the copy from tokens and existing parts and gets one line with its
   `[key]` in the project's gap list. A deviation is decided and recorded in the product. [HAL-07, TEC-01]
2. [du] Build every screen from a view type (`views.md`). Fill its slots; change its fixed points only for the one
   view that is the app's reason to exist.

## Colour and light

3. [Lint L1/L2/L4/A3/A5] Blue is the one family colour. Only the main action is filled in `primary-action`. The
   current place, a chosen option and today's date tile are filled in `place-fill`, progress and sliders in `bar-fill`.
   Links, focus and small glyphs use `accent`. Status colours: only as glyph plus word. Everything else is neutral;
   behind text no other coloured ground than the pale head and rule 4's one thing. [FAR-01, FAR-02, NAV-01]
4. [du] The app colour stands in part of the app icon and marks at most one thing per view: the filled part of the
   Spur or, on Android, what the view is about (the die); never a key, text or state, never beside a status colour.
   The Spur is the thin line under the one main number, only for „x of y“ with a fixed y. Other shares may have a calm
   `bar-fill` bar. On Android phones the one answer people open the app for stands in a pale head, „x of y“ as a
   framed band; no answer, no head. [ZEI-01, MOB-13]
5. [du] Every view works equally in light and dark; every product offers the choice „Hell oder Dunkel“.
   [FAR-09, AKT-09]
6. [Bauteil SbPrimaryAction] Blue means it works, light means now. The one light lies behind the main action: calm,
   ready when things can go on, done for a moment after success. It never covers tiles or text, pulses or says anything
   alone. It can be switched off; night views have none. No other gradient, glow or ornament. [FOR-03, HAL-06]

## Type, space, shape

7. [du] Two font families: sebaro Sans for everything, sebaro Mono for code, IDs and versions. Only the type roles of
   the tokens (12, 14, 16, 18, 24, 38, 60); 60 is for the one main number. Numbers use tabular figures, never mono.
   [SCH-01, SCH-03, SCH-04]
8. [du] Spacing only from the scale (4, 8, 12, 16, 24, 32), heights 48, 56 or 60, one density. Everything is
   start-aligned; only the one main number with its Spur may be centred. [RAU-01, RAU-04, RAU-05]
9. [Bauteil SbListRow] One shape separates layers: the tile, a lighter ground with round corners, never a line or a
   tint. A list stands in one tile, without lines between its rows; only what counts now may stand before it, in the
   head or a nearer tile. Only what floats has a soft shadow: bar, sheet, dialog, message, menu. Radii 4, 12, 17, 22,
   28; inner radius = outer radius minus the padding. [EBE-01, DAT-01, FOR-01]

## Actions

10. [Lint A8] At most one main action per view (two panes are one view): the lowest control, set apart at the bottom
    end, saying verb plus thing; a bare symbol only for „add“. None without a clear next step or in a dialog; on a
    detail view only the item's own next step, never editing. Everything else is quieter: at most one quiet key per area
    (`control-fill`), then text actions. [AKT-01, AKT-02, AKT-04, AKT-06, AKT-11]
11. [Bauteil SbPrimaryAction] While something is missing, the main action waits: a pale key whose own words name it
    („Erst Betrag eingeben“); a press leads there. It shows its own progress and result. No spinner over the view.
    [STA-03, AKT-05]
12. [Bauteil SbToast] One saved entry is deleted at once, and a message with „Rückgängig“ brings back all of it. A
    dialog asks only for several entries at once, a container with its contents, all data, an account, a restore that
    overwrites, or an entry the product cannot bring back completely. Discarding a form with unsaved input offers
    „Rückgängig“ too, or asks. A message never carries an error. [AKT-08, EBE-05]
13. [du] Where something leaves the device, one line at that action says where it goes. Data that stays gets none.
    [BEL-10]

## Navigation

14. [Bauteil SbNavigationBar] Phone: one floating bar with „Menü“ and at most three places, each with icon and word.
    „Menü“ lists only what the bar does not show. Fewer than two places: no bar. A sub-screen has „back“ instead. A tool
    that acts in place may be icon-only, a place never. [NAV-02, NAV-03]
15. [Bauteil SbAppFrame] Wide: an app shows a rail and two panes from 840 dp, list at the start, detail at the end. A
    website, and a process in the browser with its phases, has its navigation at the top. The top bar never carries
    the main action. [NAV-04, NAV-05]

## Content

16. [Bauteil SbStatus] Status is a glyph plus one of the fixed words, never colour alone. Disabled stays readable.
    [STA-01, STA-02]
17. [Bauteil SbTextField] Fields have a visible label above. An error is a red edge, a glyph and a sentence that says
    what is wrong and what to do. [EIN-01, EIN-02, TXT-07]
18. [du] Empty: „Noch keine <Ding>“ plus one sentence on how it fills; the action stays at the bottom. Loading: local
    work shows no spinner; past about 1 s, a short sentence where the result will stand („Wird gesichert …“). Remote
    work says „Wird geladen …“ then. [DAT-07, STA-06]
19. [Lint A6] Calm: no count badges, red dots or banners. Motion only answers an action (8 px from below, at most 200
    ms, dice 320) and follows the system's reduce-motion setting. [HAL-05, BEW-01, BEW-02, BEW-04]
20. [du] Icons only from the sebaro set, one function each, 20, 24 or 28. Filled only for the current place, an
    on-state and status. An app icon is never altered. [ICO-03, ZEI-07]

## Words

21. [du] German UI says „du“. Titles are short nouns. Numbers: U+00A0 between number and unit, „10.000“, „12,90 €“,
    „08:00–22:00“. Every string comes from the string table. Apps and websites ship in German and English from their
    first version; a site of articles keeps its one language. [TXT-01, TXT-03, TXT-04, TEC-10]
22. [Lint L6] Honest: no claim without proof, concrete facts instead of slogans, failures and missing values said in
    words, sample data marked „Beispieldaten“. Nothing loads from third-party servers. [HAL-03, HAL-04, HAL-09,
    BEL-01, BEL-09]

## Accessibility floor

23. [du] This floor is enough; add nothing that makes normal use worse. [ZUG-01 to ZUG-04]
    - Contrast comes from the tokens (4.5:1 for text, 3:1 for large text and shapes).
    - Touch targets 48 dp or px. Compact 32 px rows only in desktop windows used with a pointer.
    - Every control has a name. Focus is visible. On web and desktop the main flows work with the keyboard.
    - Text follows the system text size. Check each screen once at Android font scale 1.3, on the web at 200 % zoom
      at desktop width, above all bar, main number and choices. An ellipsis is fine.
    - On the web: headings, landmarks, the page language and alt texts.

## Done

24. [du] A screen is done when the project's checks ran green and you looked at it in light and dark, on the phone and
    wide. Say what you could not check. [TEC-06]
