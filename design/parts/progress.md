# Progress and loading

`sb-progress`, `sb-progress-ring`, `sb-loading`, `sb-skeleton` · `SbProgressBar`, `SbProgressRing`, `SbSkeleton`

Shows that remote work runs and, where known, how far it is.

## Behaviour

- Bar: `bar-fill` on `track`, under a head that says what happens and the value („60 %“).
- Ring: the value stands as text in its middle and never touches it.
- Without a value: the turning loader icon and „Wird geladen …“. After 10 s a longer sentence that says what happens
  replaces the words in the same line.
- A lone loading line in an empty area is start-aligned, in the middle of the height.
- Skeleton: static grey bars, always together with „Wird geladen …“.
- Under reduced motion the loader icon stands still.

## Rules

- Only for remote work over 1 s. Local work shows nothing; when it takes longer than about 1 s, its sentence stands
  where the result will appear, without a spinner. [K18]
- The main action shows its own progress. No spinner over the view. [K11, K18]
- No shimmer on a skeleton. [K18]
- A countdown needs only its number and sentence („noch 61 Tage“).
- The ring is for loading only; a goal uses the goal ring of the charts.
- Never in the app colour: a progress bar is no Spur. [K4]
