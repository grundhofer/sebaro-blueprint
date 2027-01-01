# App frame

`sb-app-frame` · `SbAppFrame`

The frame of an app that adapts to its width: one or two panes and the one navigation. A desktop app with sidebar
and inspector uses the window instead.

## States

- Below 840 px (dp on Android) of its own width: one pane and the bar.
- From 840: the navigation is a rail at the start edge, the app's icon above its items. One pane fills the rest, or
  two: the list at the start, the detail at the end, apart by space and their tiles.
- Nothing chosen: the end pane shows only „Nichts gewählt. Wähle einen Eintrag aus der Liste.“
- Chosen row beside its detail: filled in `symbol-fill`. The phone form shows no mark.

## Behaviour

- Each pane is a whole view: top bar, content, bottom block.
- The way back to the list is the detail's leading button. It is not shown while the list stands beside the detail.
- A form stands alone in the wide form too, with no list and no navigation, so nothing leaves it past unsaved input.
- In the wide form the main action stands at the bottom end, its sentence at the start.
- „Bearbeiten“ on a detail is a quiet key at the start, never in full width.
- Keys go start pane, end pane, navigation; F6 walks the same way. Choosing a row never moves focus in the wide form.
- The app owns the phone's drill-in, the way back and the unsaved dialog. The system's back closes what lies on top, then
  the sub-screen, then leads to the bar's first place, and only from there out of the app. [K14]

## Rules

- One navigation only. [K15]
- Two panes are one view: at most one main action. One in the end pane hides the start pane's, but not its sentence.
  [K10]
- A detail's main action is the item's own next step, if it has one. [K10]
- The list stays one tile of rows at every width. [K9]
