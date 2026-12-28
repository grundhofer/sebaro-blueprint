# Board

`sb-board` · `SbBoard`

Columns of cards that people sort by hand, such as the steps of a workflow. Things that only stand under a group head
are a list.

## States

- Every column head shows its name and the count of its cards. An empty column says „Noch keine Karte.“
- The current card has a 2 px ring in `place-fill`. A card someone else is writing shows the pending glyph and „<Name>
  schreibt …“, no content.
- Dragging: a frame in `border-strong` on the card and an `accent` line where it would land. No ghost, no half opacity.

## Behaviour

- Columns are `surface-sunken`, cards are nearer tiles on them (`surface-raised`).
- A card shows its title, optionally a description that wraps in full, and a grey meta line. „Mehr“ ends its first
  line.
- Wide: the columns share the width and never get narrower than the column token. If they do not fit, the board scrolls
  inside itself.
- Narrow (below 640 of its own width, or at large text): one column at a time, the start of the next stays in view. A
  row says „Spalte 2 von 3: <Name>“ between „Vorige Spalte“ and „Nächste Spalte“, so no column needs a swipe.
- Every column head has „Mehr“, so Tab also reaches an empty column.

## Rules

- The page never scrolls sideways. A column cut at the board's edge shows that the board scrolls. [DAT-13]
- The main action names the column („Neue Karte in „<Spalte>““) only while one column shows. Else it reads „Neue
  Karte“, and the card lands in the column of the current card, else in the first.
- Always offer moving a card without dragging: „Mehr“, then „Verschieben nach …“. [DAT-13]
- An app whose main action is something else gives each column the quiet key „Neue Karte“ at its end.
