# Answer in the head

Android only · `SbAnswer` under `SbTopBar(answer = true)`

The app's face: the number, word or state people open it for, large on top.

## States

- Head: title bar and answer on one ground, `head-fill`, from the window's top edge, only the lower corners round (28).
  Title, number and word in `place-fill`, in dark in `text`; a note in `text-muted`.
- Calm: from 600 dp width, or where the height divided by the text scale is under 480 dp (200 % on a phone, landscape),
  the same words without the head, with a date sheet in the one nearer tile.

## Behaviour

- Every app sets `SebaroAppTheme(face = AppProduct.tile)` at its root.
- The value stands with its word („42 min Schnarchen“) or over a title („heute“, „Herbstfest“), then a quiet note:
  centred, the view's one main number. With a date sheet the words stand at the start, the sheet at the end; in the calm
  tile it comes first. [K7, K8]
- „x of y“ (`share`): under the number a band, 14 high: dark frame, app colour, dark line, pale rest. Then the note
  („von 550,00 €“): words say the share, the band is silent. It counts like the [Spur](spur.md) and replaces it. [K4]
- At most 224 high, 280 with a long name.
- What the view is about takes the app colour (`sbAppColor`): the die, the date sheet, the band. A sign on it is dark
  in both modes (`SbOnAppColor`), your own band stands on `sbHeadBand()`.
- Without the head `share` is a blue bar, `SbDateSheet` a small tile. In your own drawing switch the sign to
  `on-place-fill`, the band to `track`.

## Rules

- At most one view per place of the bar, and the detail of the same thing. An app may have no head. [K4]
- None on lists, settings, forms, editors or the camera. Make up no number, repeat no word. [K4]
- The app colour marks one thing, or none. Where a warning, error or success can stand in the same view, that
  thing stays blue. [K4]
