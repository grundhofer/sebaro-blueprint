# Segmented control

`sb-segmented` · `SbSegmented`

Two to four short options that switch a view or a value, side by side: „Woche · Monat · Jahr“.

## States

- Chosen: filled in `place-fill`, words in `on-place-fill` and the strong weight. The others stand on the shared
  `control-fill`.
- The focus ring stands inside the option.
- One option disabled: its word in `text-muted`; arrow keys skip it.

## Behaviour

- It is one named group with a legend. Arrow keys move the choice; on Android ← → choose and ↑ ↓ leave the row.
- At large text the words wrap and the options grow.
- Once an option does not fit its column on two lines, the control becomes a select with the same words and the legend
  as its label. The form's value does not change. [EIN-03]

## Rules

- Only for two to four short options. More or longer ones are chips, radio rows or a select. [EIN-03]
- For a setting with a sentence-like label use the choice row.
- Segments are one choice, not actions; they do not count as quiet keys. [K10]
