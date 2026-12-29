# Meta list

`sb-meta-list`, `sb-meta-list--labels` · `SbMetaList`

The properties of one thing as pairs of label and value: „Erinnerung · alle 2 Stunden“.

## Behaviour

- One row per pair in one tile. The label is small and `text-muted`, the value in body size with tabular figures.
- The labels form has a fixed label column and gives the rest to the value. Use it for long values.
- At large text or in a narrow place the label stands above the value, on Android also where a date would break beside
  it.
- A file name breaks only after - . _ / and without a hyphen. An identifier such as „1.4.0“ never breaks.

## Rules

- One tile for all pairs, no frame per pair. [K9]
