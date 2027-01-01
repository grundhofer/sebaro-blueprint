# Window

`sb-window`, `sb-window--fill`, `sb-window__stage`, `sb-window__stage--document` · web and desktop

The frame of a desktop app and of a web app with a window: title bar, sidebar, inspector and between them the
stage, the tile with the content and its action zone. A simple app without panes uses a wide view instead.

## Behaviour

- Title bar, sidebar and inspector stand on `bg` and run to the window's edge. The stage starts under the title bar with
  round corners and runs out at the bottom.
- An open document stands on a stage in `surface`. Boards, settings and lists of cards are tiles themselves: their stage
  stays on `bg`.
- The light of the main action lies on the stage behind the content.
- The window adapts to its own width, not to the screen. The content keeps at least 480 px: first the inspector, then
  the sidebar leaves the row and becomes a closed overlay at its edge. The smallest window is 480 × 400. [DSK-04]
- Every part that can hide has a tool in the title bar and an item in the menu „Darstellung“. A part that hides while it
  holds focus gives focus to its tool.
- An overlay pane opened by its tool takes focus; Escape or a press outside closes it. When the window is wide enough
  again, the pane returns as it was left.
- Several windows: each is a full view with its own action zone, panes and stored widths. „In neuem Fenster öffnen“ and
  ⇧⌘N open one, the menu „Fenster“ lists them.

## Rules

- No lines, tints or shadows between the parts. [K9, DSK-01]
- The app colour stands in the app icon, never on title bar, sidebar or controls. [K4]
- Scroll bars are the system's; draw none of your own.
- Lists about the open document (backlinks, the outline) stand in the inspector; there is no bottom panel.
- A window that is not in front has no light and mutes its place. Mode, light and reduced motion apply to every window
  at once. [DSK-12]
