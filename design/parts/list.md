# List

`sb-list`, `sb-list-row`, `sb-list-header`, `sb-list-end` · `SbListRow`, `SbListHeader`, `SbListEnd`,
`SbEndPartRow`

Rows of one kind in one tile.

## States

- A row that opens something: the whole row is the target, `hover-fill`, the focus ring inside the row, a chevron at
  its end, never on a line of its own; none beside a value.
- Current row beside its detail: filled in `symbol-fill`, its title in `link`.
- Done row: `text-muted`, the success glyph in front without a tile, the time at the end.

## Behaviour

- An entry has its sign in front (40, radius 12, `symbol-fill`): an icon, a first letter or the date, today's in
  `place-fill`; then a title, one muted line and a strong value at the end. Only settings and menus may leave the sign
  out.
- The head stands above the tile: the group word and its count („Offen 2“) or a short sentence („2 Notizen · 1
  Karte“).
- The day summary says the state in one strong sentence: „3 von 5 erledigt. Noch 2 offen.“
- Once title and value do not fit in one line, the value stands under the title; the same holds for the second line and
  its end part.
- A setting names its choice in the muted line („Deutsch“ under „Sprache“), not as a value, and keeps its chevron.
  So does a word for „nothing“ („Kein Budget“).
- A share of a fixed whole may have a 4 px blue bar (`bar-fill`) under its value; it says the same.
- On the phone a row's own menu is the ⋮ button at its end, named „Mehr zu <Zeile>“.
- An unsaved entry inside a form leaves by a close button „<Eintrag> entfernen“, then the message with „Rückgängig“.

## Rules

- One tile per group, never a tile per row. No endless scrolling, no count badges. [K9, K19]
- „Erledigt“ stands once, in the group head; a done row carries the word only for screen readers.
- Long names wrap. Only a virtualised list may cut a name, with the full name in the row's title. [TXT-09]
