# Main action

`sb-primary-action`, `sb-primary-action-bar` · `SbScreen(primaryAction = SbPrimaryActionModel(…))`

The next step of a view: the only shape filled in `primary-action` and the only lit one.

## States

- Calm: start pages, nothing presses; weakest light. Ready: everything is there, stronger light.
- Waiting: something is missing. `control-fill`, `text-muted` words that name it („Erst Betrag eingeben“), no light.
  A press leads there.
- Busy: the words say what runs („Wird gesichert …“), a bar runs along its foot.
- Done: a check and a word („Gesichert“) for about 1.2 s, with the strongest light.
- Failed: the words name the thing again („Gewohnheit noch mal anlegen“); the reason stands above, after the error
  glyph and „Fehler:“.

## Behaviour

- Three forms: a bare symbol, 66 by 66, only for „add“; verb and thing, with or without a symbol; full width, alone or
  with a second key above or beside it.
- Phone: set apart at the end of the bar, or in full width where the view has no bar. Web: at the bottom end.
- The light is a core in the shape of the key and a soft round spread, behind tiles and text. The scroll area fades out
  over 32 px above the bar, so no text stands on it.
- The setting „Licht am Hauptknopf“ turns the light off, another puts the key on the other side. At large text it may
  stand above the bar.
- A result that is there at once (a roll) shows neither busy nor done.

## Rules

- At most one per view, the lowest control; the same one in all main places where it is valid. None without a next
  step, in the top bar, a dialog or a sheet; in a detail only its own („Abspielen“). [K10, K15]
- The label is verb plus thing, never „OK“ or a bare „Weiter“. A step of a fixed flow reads „Weiter: <Ziel>“. [K10]
- The light never pulses, never lies over text and never says anything the words do not say. [K6]
- On Android pass it to the screen.
