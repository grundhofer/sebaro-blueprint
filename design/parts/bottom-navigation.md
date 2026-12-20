# Bottom navigation

`sb-bottom-block`, `sb-bottom-nav` · `SbScreen`, `SbNavigationBar`

The main navigation of a phone app and of a web app without a window: three to five top-level places at the bottom
edge. It stands in the bottom block, the sticky foot of a view, under the primary action bar.

## States

- Current place: a 3 px `accent` line, 32 wide, centred on top; filled icon, `link` colour and title weight.
- Other places: outline icon and word in `text-muted`; hover turns them to `text`.

## Behaviour

- The items are equally wide while every word fits whole, each with its icon above its word. The word is always
  visible.
- Else each item gets the room of its widest word and the rest is shared equally: „Einstellungen“ stays whole
  beside four others. At large text all words of the bar get smaller, never below their size at text size 1.0; a
  word that does not fit its item wraps, and the bar grows. Only as a last resort is a word hyphenated. Five items
  keep this form.
- The web part keeps equal items and hyphenates a word too long for its item until Foundry v4.2.0.
- From 840 dp of width the same navigation becomes a rail at the start edge (see the app frame).

## Rules

- Three to five places, top level only. A sub-screen gets „back“ and shows no bottom navigation. [K18]
- Every place shows icon and word. [K17]
- The current place is the line plus a second cue, never a fill, a pill or a tint. [K17]
- No hamburger menu on phones. [K18]
- No count badges and no red dots on an item. [K23]
