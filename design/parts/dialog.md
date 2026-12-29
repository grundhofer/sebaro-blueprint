# Dialog

`sb-dialog` · `SbConfirmDialog`, `SbUnsavedDialog`

A modal question before a step that „Rückgängig“ cannot bring back. The same frame asks for one entry, asks about
unsaved input or shows something. Choosing from options is a sheet.

## States

- Deletion that asks: „Abbrechen“ first, the verb last with its word in `danger`.
- Final step that deletes nothing: the same; the text says what is no longer possible and what stays.
- Question that loses nothing: the verb is a quiet key without danger colour.
- Unsaved input: „Abbrechen“ · „Verwerfen“ · „Sichern“, in this order also when they wrap.
- Input (web only): the title names the task, one field with its label, the verb as a quiet key.
- Showing: the title names the thing; only quiet keys, „Schließen“ last.

## Behaviour

- It floats: a tile with a soft shadow, in dark with a fine light upper edge. [K9]
- Focus starts on „Abbrechen“, in an input dialog in the field, where Enter sends.
- Escape, back and a press on the scrim cancel; the scrim does not while a field has changed. Focus returns to the
  opener, or to what the action created.
- A failure without a field stands as glyph and sentence above the actions; a wrong entry answers at its field.
- Sending that takes over 1 s shows the busy state on the verb; the dialog stays open and keeps the entry.
- Large text: actions that do not fit side by side each take a full row, in their order; only the body scrolls.

## Rules

- The title is the question, the text the consequence, the confirm repeats the verb, never „OK“. No main action and
  no light inside. [EBE-03]
- It asks only where much is lost at once or nothing brings it back. The text names what is lost, with numbers, and
  ends „Das lässt sich nicht rückgängig machen.“ [K12]
- Where the confirmed action sends something out of the device, its line stands at that key. [K13]
