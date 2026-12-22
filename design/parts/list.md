# List

`sb-list`, `sb-list-row`, `sb-list-header`, `sb-list-end`, `sb-day-summary` · `SbListRow`, `SbListHeader`,
`SbListEnd`, `SbEndPartRow`

Rows of one kind in one tile.

## States

- A row that opens something: the whole row is the target, `hover-fill`, the focus ring inside the row.
- Current row beside its detail: filled in `control-fill`, its title in `link`.
- Done row: `text-muted`, the success glyph in its icon tile, the time at the end, no visible status word.

## Behaviour

- A row has an icon tile (40, radius 12, `control-fill`), a title, one muted line and a value at the end. A row of
  plain words may leave the icon tile out.
- No lines between the rows; the icon tiles and the row height keep them apart.
- The head stands above the tile: the group word and its count („Offen 2“) or a short sentence („2 Notizen · 1
  Karte“). An empty list under its head shows „Noch keine …“ as a sentence.
- The day summary says the state in one strong sentence: „3 von 5 erledigt. Noch 2 offen.“
- In a narrow column or at large text the value moves under the title.
- On the phone a row's own menu is the ⋮ button at its end, named „Mehr zu <Zeile>“.
- An entry inside a form that is not saved yet is removed with a close button „<Eintrag> entfernen“, then the message
  with „Rückgängig“.

## Rules

- One tile per group, never a tile per row. No endless scrolling, no count badges. [K9, K19]
- Say the state as one sentence above. „Erledigt“ stands once, in the group head; a done row carries the word only for
  screen readers.
- Long names wrap. Only a virtualised list may cut a name, with the full name in the row's title. [TXT-09]
- Deleting one entry happens at once, with „Rückgängig“. [K12]
