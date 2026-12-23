# Side navigation

`sb-side-nav`, `sb-side-nav__item`, `sb-side-nav__head`, `sb-side-nav__foot` · web only; a Compose app gets its rail
from `SbAppFrame`

The list of places at the start edge of a wide layout, above all the sidebar of a desktop window. Inside an app
frame the bar becomes the rail, so no second side navigation stands there.

## States

- Current place: filled in `place-fill`, filled icon, words in `on-place-fill`.
- Other places: icon and word in `text-muted`; hover shows the hover fill.

## Behaviour

- Rows are 48 high. In a window they are 32 with a smaller icon, and 48 again under touch.
- A group head labels a group of rows („Ordner“). It may carry compact tools that act on that group only („Neuer
  Ordner“).
- „Einstellungen“ stands in a foot that never scrolls. Everything else scrolls together above it.
- With no folder or collection open, the sidebar keeps only its foot. The content's empty state says what to do.

## Rules

- Use it from 840 dp on tablets and from 1024 px in windows. [K15]
- Every place shows icon and word. [K14]
- One filled place at a time: a place that only opens a document carries no mark while the tree shows that document's
  row. [K3]
- The foot holds only „Einstellungen“, never a total of states. [STA-07]
- A tool that does not act on the group stays the main action and is not repeated in a group head.
