# Text field

`sb-field` · `SbTextField`, `SbPasswordField`

Typed text, on one line or several, with a visible label above.

## States

- Empty (the placeholder in `text-muted`) and filled: `surface` with a `border-strong` edge.
- Focus: the focus ring around the whole control.
- Error: a `danger` edge, the error glyph and a sentence under the field. [K17]
- Disabled: value and label `text-muted`, edge `border`.

## Behaviour

- Under the field stands a help sentence, with an optional counter at the end, or the error. A unit may stand as a
  suffix inside the field.
- Two fields in one row: when the wide one gets too narrow, the short one moves under it.
- A value too long for a one-line field runs on sideways inside it and shows its start again without the focus. A
  read-only value that must be read whole is a sentence, not a field.
- A password field masks its value, stays on one line, takes no suggestions. „Passwort zeigen“ as a checkbox row under
  it shows the value, starts off and keeps focus; a backup password always has it.
- The error leaves with the field's first change.
- A live preview of what the fields make stands under them, before the actions, never as a control.
- Leaving a form with unsaved input offers „Rückgängig“ or asks. [K12]

## Rules

- Always a visible label above. The placeholder is a hint, never the field's only name. [K17]
- The error says what is wrong and what to do. No red fill. [K17]
- Required is the norm and carries no mark. A field that may stay empty ends its label in „(optional)“. A field that
  always has a value carries neither. [K17]
- On Android use the wrapper, not Material's text field with its floating label. [MOB-02]
