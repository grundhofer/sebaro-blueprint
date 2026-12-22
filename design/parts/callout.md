# Callout

`sb-callout`, `sb-callout-area` · `SbCallout` (the callout area: web only)

A notice that stands in the content: „Hinweis“, „Achtung“, „Fehler“, „Erfolg“.

## States

- The four kinds are told apart by a filled glyph in the status colour plus the title word, on a tile; inside a tile on
  `control-fill`.

## Behaviour

- A callout of one sentence may drop the title when it starts with the kind's word in the strong weight and a colon
  („Achtung: …“).
- Actions wrap under the text. „Ausblenden“ comes last, hides the callout and moves the focus to the next control; the
  product keeps the choice.
- An error or a warning may carry one „Details“ after its text, for the system's own message.
- A callout that appears while the page is in use: one that asks for a decision is announced at once, any other
  politely.
- Callout area: notices over a document or a list go into one named region („Hinweise“) that scrolls in itself and is
  capped in height. A mark at its end shows that it holds more. A notice that asks for a decision never goes there.

## Rules

- No tinted ground and no coloured edge: a status colour lives on the glyph only. [K3, K16]
- Its actions are a quiet key or text actions, never the main action. [K10]
