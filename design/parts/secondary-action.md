# Quiet key

`sb-secondary-action` · `SbSecondaryAction`

The one other thing an area offers: „Bearbeiten“, or „Abbrechen“ in a dialog. A further action in the same area is a
text action.

## States

- Rest: `control-fill`, words in `text`, no outline. Beside the main action `surface-raised` and the same height.
- Hover, pressed and focus as every part. Disabled: `text-muted`.
- Busy: the turning loader icon replaces the leading icon, the words stay. Only for remote work over 1 s. [K18]

## Behaviour

- 48 or 56 high, 66 beside the main action.
- Work on the device that takes longer than about 1 s shows no spinner; its sentence stands where the result will
  appear („Wird exportiert …“). [K18]

## Rules

- At most one per area. A dialog has no main action and may show two or three. [K10]
- Never filled in `primary-action`, never lit. [K3, K6]
- In a group it stands before the main action. [K10]
