# Empty state

`sb-empty`, `sb-empty--section` · `SbEmptyState`

A whole view or area that has nothing to show yet. An empty list under its head uses one sentence instead.

## Behaviour

- Start-aligned: an optional spot illustration, the title „Noch keine <Ding>“ and one `text-muted` sentence on how it
  fills.
- Alone in its area it stands in the middle of the height. When large text makes it taller than the area, its start
  stays in view and the area scrolls; the sentence is never cut.
- In a window's pane, or under a heading, it takes the small form: title and text one size down.
- A long word at large text shrinks the headline instead of widening the column.

## Rules

- A title and one sentence. The action stays at the bottom, never inside the empty area. [K18]
- Only the spots of the set; a product draws none of its own. No mascots, no jokes. [ICO-07]
- No Spur and no app colour: there is no number yet. [K4]
