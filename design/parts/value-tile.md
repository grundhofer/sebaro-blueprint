# Value tile

Android only · `SbValueTile`

A value that is content and can be held or struck: a die after a roll, the value of a card. The one large figure of a
view is the [main number](numbers.md).

## States

- Plain: the number large on a tile; the line for the state is empty.
- Held: filled in `place-fill`, „behalten“ with the check glyph under the number.
- Struck: „gestrichen“ with the cross glyph under the number.
- For a screen reader a tile that can be held is a check box: „Würfel 3: 5, behalten, angekreuzt“.

## Behaviour

- A press holds the value, a second press lets it go. The tile keeps its size and place in every state.
- The tile grows with the text; at large text the tiles wrap onto further lines.
- A dice tile may roll: for about a third of a second the digit shows three interim values, slowing down. Only the digit
  fades. Held dice stay still. The sum shows once all have stopped, and another press settles the result at once. The
  screen reader hears the end value only; one short haptic marks the end. Under reduced motion there is only a short
  fade.

## Rules

- Held is a choice and filled like one; never the app colour, never `primary-action`. [EIN-03]
- Only a dice tile may roll. No other motion may cite this exception.
- In a list a struck value shows the same word in `text` beside the struck title.
