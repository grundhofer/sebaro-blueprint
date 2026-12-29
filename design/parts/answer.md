# Answer in the head

Android only · `SbAnswer` under `SbTopBar(answer = true)`

The app's face: the one number, word or state people open the app for, large at the top of its view.

## States

- Head: title bar and answer on one ground, `head-fill`, from the window's top edge, only the lower corners round (28).
  Title, number and word in `place-fill`, in dark in `text`; a note in `text-muted`.
- Calm: from 600 dp width, or where the height divided by the text scale is under 480 dp (200 % on a phone, landscape),
  the same words stand without the head, as the main number or in the one nearer tile.

## Behaviour

- Every Android app sets `SebaroAppTheme(face = AppProduct.tile)` at its root. That alone changes no view.
- The value stands with the word that explains it („42 min Schnarchen“), or over a title („heute“, „Herbstfest“). A
  quiet note, a band or a date sheet may follow. It is the view's one main number: centred, beside a date
  sheet at the start. [K7, K8]
- At most 224 high, 280 with a long name.
- What the view is about takes the app colour (`sbAppColor`): the die, the date sheet. A sign on it is dark in both
  modes (`SbOnAppColor`), a band in the head stands on `sbHeadBand()`.
- Without the head that thing is blue; switch what you draw yourself: the sign to `on-place-fill`, the band to `track`.

## Rules

- At most one view per place of the bar, and the detail of the same thing. An app may have no head. [K4]
- None on a list, settings, a form, an editor or the camera. Make up no number, repeat no word. [K4]
- The app colour marks one thing, never a key, text or a state; where nothing fits, none. [K4]
- Where a warning, an error or a success can stand in the same view, that thing stays blue. [K4]
- A [Spur](spur.md) stands on the plain ground, without a head. [K4]
- None on the web or the desktop.
