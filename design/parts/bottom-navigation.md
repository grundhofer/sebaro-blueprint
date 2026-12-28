# Bar

`sb-bottom-block`, `sb-bottom-nav` · `SbScreen`, `SbNavigationBar`

The main navigation of a phone app and of a web app without a window: one floating bar with „Menü“ and at most three
places. The main action stands set apart beside it.

## States

- Current place: filled in `place-fill`, filled icon and word in `on-place-fill`. On a change the fill glides there in
  160 ms.
- Other places: outline icon and word in `text-muted`.
- Menu open: „Menü“ keeps its place in the bar, the menu lies over the view.

## Behaviour

- The bar is 60 high on `surface-raised` with a soft shadow, „Menü“ first. Each place is at least 48 wide, the icon
  above its whole word.
- „Menü“ opens a side sheet from the left edge, flush with top, bottom and left. It lists only the places and entries
  the bar does not show, „Einstellungen“ and „Über“ among them. Escape, back, a press outside or the choice closes it;
  the focus returns to „Menü“.
- The content scrolls under the bar and fades out over 32 px above it.
- An app with fewer than two places has no bar; „Menü“ then stands in the top bar.
- With the main action on the left, bar and key swap sides.
- Where places and main action do not fit side by side, the main action stands above the bar, so every place keeps its
  48 px and its word.
- From 840 dp the places become a rail at the start edge ([app-frame](app-frame.md)).

## Rules

- At most three places, top level only. A sub-screen gets „back“ and shows no bar. [K14]
- Every place shows icon and word. [K14]
- No place twice: what stands in the bar does not stand in „Menü“. [K14]
- No count badges and no red dots. [K19]
