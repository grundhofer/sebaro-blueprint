# Checkbox

`sb-checkbox` · `SbCheckRow`, `SbChoiceGroup`

A yes or no that is sent with a form, or several picks under one question. A setting that applies at once is a switch.

## States

- Unchecked: an empty box with a `border-strong` edge.
- Checked: the box filled in `place-fill` with a check in `on-place-fill`, the label in the strong weight.
- Indeterminate: a bar in the filled box.
- Focus ring on the box. Disabled: edge `border`, label `text-muted`.

## Behaviour

- The whole row toggles and is 48 high.
- Rows of one question form a group, which carries the question and the group's error.

## Rules

- The box is filled, the row never. [EIN-03]
