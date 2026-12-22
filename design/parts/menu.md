# Menu

`sb-menu`, `sb-menu__item`, `sb-menu__sep`, `sb-menu__heading` · `SbMenu`, `SbOverflowMenu`

The rare actions of an area behind one button („Mehr“), and the choices of a window menu.

## States

- Item: a rounded hover fill inside the frame, focus ring inside the row. Without a target it is disabled in
  `text-muted`.
- Delete item: word and trash icon in `danger`, last after a divider.
- Check item: a check slot at the start, the check shown when chosen; the slot stays empty otherwise, so the
  words align.

## Behaviour

- It floats: `surface-raised`, radius 22, a soft shadow. It opens under its button, above it without room below,
  always inside the window.
- Opening focuses the first item. The arrow keys move and wrap, Home and End jump, typed letters jump to the next
  item starting with them. Escape closes and returns focus to the button, Tab closes and moves on, a press
  outside closes. A chosen item closes the menu first, then acts.
- A submenu opens on a press, → or Enter, never on hover; ← and Escape close it. It stands beside its parent; where
  no side has room it takes the parent's place with a back row „‹ <name>“ first.
- A resize or a scroll of the page closes every level.
- A shortcut ends its row, at large text it goes under the words.

## Rules

- A „Mehr“ menu needs several rare actions. Deleting alone stands at the end of the content. [AKT-10]
- Every menu has a name. [EBE-07]
- A delete row for one entry deletes at once, with „Rückgängig“. One that asks ends in „…“ and opens the dialog.
  [EBE-07, AKT-10]
- An item without a target is disabled, never hidden. [AKT-10]
- „Rückmeldung geben“ stands in the second last block, before „Hilfe“. [EIN-07]
- Group headings only where a divider alone does not explain the groups. A heading is text, never an item.
- On macOS a desktop app uses the native context menu: order, divider and „…“ hold, danger colour and icon do not.
  [AKT-10]
