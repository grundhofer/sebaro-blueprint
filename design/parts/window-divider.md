# Window divider

`sb-window__divider` · web and desktop

The edge between a pane and the content of a window. Dragging it changes the pane's width.

## States

- Docked pane: no line of its own; the two grounds meet there. The pointer changes over it, and keyboard focus shows the
  ring.
- Collapsed pane: its target stays at the window's edge.
- Pane as an overlay (narrow window): no divider.

## Behaviour

- Limits: the sidebar 200 to 360 px (start 240), the inspector 240 to 400 px (start 280). The content never gets
  under 480 px.
- Pointer: drag. Dragged well under the smallest width, the pane collapses; dragged out again, it opens. A double click
  gives back the start width.
- Keyboard: ← → move it in small steps, with Shift in larger ones; Home and End set the smallest and the largest width
  that fits; Enter collapses and restores.
- Without dragging: the menu „Darstellung“ has „Breite der Seitenleiste“ and „Breite des Inspektors“, each with „Schmal
  · Normal · Breit“.
- Widths are stored per window and pane. When the window narrows, the inspector gives way first, then the sidebar;
  giving way never overwrites the stored width.
- A screen reader hears the width in pixels („264 Pixel“) and „zugeklappt“ while the pane is hidden.

## Rules

- The pointer target is at least 8 px wide, and 48 under touch. [K23]
- Every width step is reachable without a drag. [DSK-04]
