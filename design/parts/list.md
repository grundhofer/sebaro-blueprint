# List

`sb-list`, `sb-list-row`, `sb-list-header`, `sb-list-end` · `SbListRow`, `SbListHeader`, `SbListEnd`,
`SbEndPartRow`

Rows of one kind in one tile.

## States

- A row that opens something: the whole row is the target, `hover-fill`, the focus ring inside the row.
- Current row beside its detail: filled in `symbol-fill`, its title in `link`.
- Done row: `text-muted`, the success glyph in its icon tile, the time at the end, no visible status word.

## Behaviour

- An entry has its sign in front (40, radius 12, `symbol-fill`): an icon, a first letter or the date, today's in
  `place-fill`; then a title, one muted line and a strong value at the end. Only settings and menus may leave the sign
  out.
- The head stands above the tile: the group word and its count („Offen 2“) or a short sentence („2 Notizen · 1
  Karte“). An empty list under its head shows „Noch keine …“ as a sentence.
- The day summary says the state in one strong sentence: „3 von 5 erledigt. Noch 2 offen.“
- In a narrow column or at large text the value moves under the title. A share of a fixed whole may have a 4 px blue bar
  (`bar-fill`) under it; it shows what the value says.
- On the phone a row's own menu is the ⋮ button at its end, named „Mehr zu <Zeile>“.
- An entry inside a form that is not saved yet is removed with a close button „<Eintrag> entfernen“, then the message
  with „Rückgängig“.

## Rules

- One tile per group, never a tile per row. No endless scrolling, no count badges. [K9, K19]
- Say the state as one sentence above. „Erledigt“ stands once, in the group head; a done row carries the word only for
  screen readers.
- Long names wrap. Only a virtualised list may cut a name, with the full name in the row's title. [TXT-09]
- Deleting one entry happens at once, with „Rückgängig“. [K12]
