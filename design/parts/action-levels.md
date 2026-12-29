# Action levels

`sb-primary-action`, `sb-secondary-action`, `sb-text-action` · `SbScreen(primaryAction = …)`, `SbSecondaryAction`,
`SbTextAction`

How many actions of which weight an area may hold. Read it before you place a second key.

## Behaviour

- Several text actions in a row wrap as whole actions; an optional icon stands before the word.
- At large text labels wrap at spaces and the height grows; never an ellipsis, never a sideways scroll.
- A sort arrow stays after its sort key: it shows a state, it is no command icon.

## Rules

- Level 1 is the main action: at most one per view, the lowest control. An area never grants an extra one. [K10]
- Level 2 is the quiet key: at most one per area. Compact ones and the website's theme button count. [K10]
- Level 3 is everything else: text actions, or an icon button where a tool acts in place. [K10]
- An area is a unit with its own task: a view's head, a tool row, a section, a tile, a row, a dialog's actions, a
  window part. A nested area owns its controls. A wrapper, a line break or a spacer is no area.
- Do not split a task to gain more quiet keys.
- Not counted: chips, segments and select keys (they choose a value), fields, the destructive action, a dialog's
  „Abbrechen“, links, icon buttons and tags.
- A dialog has no main action and may show two or three quiet keys. [K10]
