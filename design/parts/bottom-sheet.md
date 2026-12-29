# Bottom sheet

`sb-sheet` · `SbBottomSheet`, `SbChoiceSheet`

A layer from the bottom edge for choosing one of a few options. A question is a dialog.

## Behaviour

- It rises from below over the scrim and is joined to the bottom edge: `surface`, radius 28 at the top only. On the
  web it fades out on closing; on Android a press on the scrim sends it back down in 200 ms. The page behind does not
  scroll and takes no input.
- The head shows the title and „Schließen“; under it stand radio rows or a list. There is no drag handle.
- At most 85 % of the window high; the content scrolls inside. On phones full width, from 640 px at most 560 px wide
  and centred.
- Focus starts on the chosen option, else on the first control, and stays inside. Escape, „Schließen“ and a press on
  the scrim close it; focus returns to the opener.
- On Android the sheet styles the system bars of its own window.

## Rules

- Only for choosing, never a form and never evidence. On Android pass `title`, so the head with „Schließen“ appears.
  [EBE-04]
- No main action inside. [K10]
- A long list of options opens from a select, not from a key of another look.
- On Android the app overrides the screen-reader name of the scrim; the system's German word is wrong („Tabelle
  schließen“).
