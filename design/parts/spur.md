# Spur

`sb-spur` · `SbSpur`

The thin line under the one main number of a view. It shows how much of a fixed whole the number is. It is the one
place in its view that carries the app colour. In the pale head of an Android app a framed band takes its place
([answer](answer.md)).

## States

- Part: the filled part starts at the start edge and is as long as the number's share of the whole.
- Over the whole: the line is empty and the words say it („12,40 € über dem Budget“).
- No whole, or no value yet: no Spur, only the number or the sentence.

## Behaviour

- 4 px high, at most 280 wide, centred with the number; in a wide view both may stand at the start. The filled part has
  the app colour, the rest is `track`.
- The number stands above with its unit and the word that explains it, small and muted („471,33 € übrig“); the whole
  stands below the line: „von 550,00 €“. Without room the word stands under the number, above the line.
- The line changes only together with the number. Under reduced motion it jumps.
- It is decoration for a screen reader: number and sentence say the same.
- At large text the number shrinks to stay on one line; the line keeps its size.

## Rules

- At most one per view, only where the product says „x of y“ and y is fixed. Never in a view with a head. [K4]
- It shows the same quantity as the number above it. When the number says what is left, the line shrinks. [K4]
- It never changes colour, never judges and is no control. [K4]
- The app colour comes from the product's kit; never set it by hand. [K4]
- Every other share, bar or chart is blue and grey: [chart](chart.md), [progress](progress.md). [DAT-04]
