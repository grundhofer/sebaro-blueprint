# Select

`sb-select` · `SbSelectField`; select keys: `SbPickTile`, `SbPickGrid` (Android only)

One choice from a list that is too long for segments or radio rows, shown as a field with a chevron at its end.

## States

- The chosen option stands in the field. Label, focus ring, error and disabled as the text field.
- Several short choices of one task are select keys instead, two per row; where a word would break, the two of that row
  stand under each other: 56 high, `choice-fill`, the small muted name inside, above the value, and a chevron. [K17]

## Behaviour

- On the web the platform's own list opens.
- On Android the field opens the menu with a check on the chosen row, or, for a long list, a titled sheet that
  scrolls.
- A pick closes the list and updates the value. Dismissing keeps the value.
- A segmented control that no longer fits at large text becomes a select with the same words. [EIN-03]

## Rules

- A select always has a value, so it carries no „(optional)“. It is voluntary only when „none“ is one of its
  options.
- The chevron is an icon, never a character. [K20]
