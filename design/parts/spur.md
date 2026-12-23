# Spur

`sb-spur` · `SbSpur`

The thin line under the one main number of a view. It shows how much of a fixed whole the number is. It is the one
place in a product, besides the app icon, that carries the app colour.

## States

- Part: the filled part starts at the start edge and is as long as the number's share of the whole.
- Full: the whole line is filled.
- Over the whole: the line is empty and the words say it („12,40 € über dem Budget“).
- No whole, or no value yet: no Spur, only the number or the sentence.

## Behaviour

- 4 px high, 240 wide, centred under the number; in a narrower place as wide as the place. The filled part has the
  app colour, the rest is `track`.
- The number stands above in the largest type role with its unit; the sentence with the whole stands below the line:
  „von 1.200 € übrig“, „von 8 Gläsern“.
- The line changes only together with the number. Under reduced motion it jumps.
- It is decoration for a screen reader: number and sentence say the same.
- At large text the number shrinks to stay on one line; the line keeps its size.

## Rules

- At most one per view, only where the product says „x of y“ and y is fixed. [K4]
- It shows the same quantity as the number above it. When the number says what is left, the line shrinks. [K4]
- It never changes colour, never judges and is no control. [K4]
- The app colour comes from the product's kit; never set it by hand. [K4]
- Every other share, bar or chart is blue and grey: [chart](chart.md), [progress](progress.md). [DAT-04]
