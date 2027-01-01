# Action zone of a window

`sb-bottom-block`, `sb-primary-action-bar__status`, `sb-primary-action-bar__counts`,
`sb-primary-action-bar__message` · web and desktop

The foot of the stage, under the content: the state sentence at the start, the one main action at the end.

## States

- State sentence: the total of what is open, once („1 Konflikt offen.“). With several rows selected it says „3
  ausgewählt“.
- Failure: the error glyph and a sentence replace the state sentence.
- Counter line: a grey line before the state sentence (words, characters, line and column).

## Behaviour

- A sentence of several parts joins them with „ · “: first the state of the document („Nicht gesichert“), then the
  counts. A glyph stands only before a part that warns.
- The counter line is not announced. A view with nothing to count keeps the line's place, so the zone does not jump.
- A command that fails without a field (a menu command, a drop, an autosave) states its reason here. The sentence stays
  until the next key, press or Escape; one that no action of the person caused stays at least 10 s.
- A message with „Rückgängig“ floats directly above the zone.
- The light lies behind the main action; the content fades out over 32 px above the zone.
- Below 480 px of window width the sentence stands above a full-width action.

## Rules

- The total of the states appears exactly once, here, never at the foot of the sidebar. It speaks only about what
  is open. [STA-07]
- The zone stands in the stage with the content, never under a side pane. In a window without side panes it spans the
  width. [EBE-08]
- One main action, last and at the end. [K10]
