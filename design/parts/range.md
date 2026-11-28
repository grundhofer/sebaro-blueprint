# Range

`sb-range` · React `Range` · `SbSlider`; two thumbs: Material `RangeSlider` with `SbControlColors.slider()`

A value, or a span between two values, on a continuous scale or in steps.

## States

- Rest: the rail in `border-strong`, the chosen part in `accent`, the thumb a ring in `accent`.
- Hover thickens the thumb's ring; the focus ring stands on the thumb.
- Disabled: rail, fill and thumb in `border`, the label in `text-muted`.
- Forced colours: the rail in the text colour, the chosen part in the highlight colour.

## Behaviour

- The label and the current value stand above the track as text, the value in tabular figures with its unit or sign
  („8 Gläser“, „+20“). At large text the value moves under the label. Captions may name the two ends.
- A step is a distance between two values. Arrow keys move one step, Page Up and Page Down a larger part, Home and
  End to the ends. A screen reader hears the label as the name and the value in words; its swipe moves one step.
- Work too heavy for every value, such as a new picture, waits for the end of a drag.
- A span has two thumbs, named „Beginn“ and „Ende“; each reads its value with the unit.
- The track is 48 high as a target.
- On Android the thumb is the platform's bar instead of a ring, in the same colours, and there are no tick marks.

## Rules

- The chosen part is the `accent` mark, never lime. [K4]
- The value always stands as text beside the control.
- On the web the thumb is round; rail and fill have square ends. [FOR-06]
