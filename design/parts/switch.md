# Switch

`sb-switch`, `sb-switch-row` · `SbSwitchRow`

A setting that is on or off and takes effect at once.

## States

- Off: `control-fill` with a `border-strong` edge, thumb at the start. On: filled in `place-fill`, thumb at the end with
  a check, so „on“ never rests on colour alone.
- The focus ring stands on the track; disabled takes the weak edge.

## Behaviour

- The whole row toggles and is at least 48 high; the label names the switch.
- A help sentence may stand under the row, an icon before the label.
- When label and switch no longer fit on one line, the switch moves under the label and stays at the end.

## Rules

- On is `place-fill`, never `primary-action`. [EIN-03]
- It is the only pill in the system. [K9]
- A choice that waits for „Sichern“ is a checkbox.
