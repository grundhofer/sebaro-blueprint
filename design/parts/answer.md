# Answer in the head

Android only · `SbAnswer` under `SbTopBar(answer = true)`

The app's face: the one number, word or state people open the app for, large at the top.

## States

- Head: title bar and answer on one ground, `head-fill`, from the window's top edge, only the lower corners round (28).
  Title, number and word in `place-fill`, in dark in `text`; a note in `text-muted`.
- Calm: from 600 dp width, or where the height divided by the text scale is under 480 dp (200 % on a phone, landscape),
  the same words without the head, with a date sheet in the one nearer tile.

## Behaviour

- Every Android app sets `SebaroAppTheme(face = AppProduct.tile)` at its root.
- The value stands with its word („42 min Schnarchen“) or over a title („heute“, „Herbstfest“), then a quiet note:
  centred, the view's one main number. With a date sheet the words stand at the start, the sheet at the end; in the calm
  tile it comes first. [K7, K8]
- „x of y“ (`share`): under the number a dark band, 14 high, filled in the app colour, then the note („von 550,00 €“).
  It counts as the [Spur](spur.md) does and replaces it. [K4]
- At most 224 high, 280 with a long name.
- What the view is about takes the app colour (`sbAppColor`): the die, the date sheet, the band. A sign on it is dark
  in both modes (`SbOnAppColor`), your own band stands on `sbHeadBand()`.
- Without the head `share` is a blue bar, `SbDateSheet` a small tile. In your own drawing switch the sign to
  `on-place-fill`, the band to `track`.

## Rules

- At most one view per place of the bar, and the detail of the same thing. An app may have no head. [K4]
- None on a list, settings, a form, an editor or the camera. Make up no number, repeat no word. [K4]
- The app colour marks one thing, or none. Where a warning, an error or a success can stand in the same view, the thing
  stays blue. [K4]
