# Chart

`sb-chart`, `sb-sparkline`, `sb-goal-ring` · `SbBarChart`, `SbLineChart`, `SbSeriesChart`, `SbShareRows`,
`SbHistogram`, `SbDeviationChart`, `SbSparkline`, `SbGoalRing`

Figures over time or across parts. Pick the form by the question. A colour scale is a heatmap.

## Behaviour

- Every chart has a caption (what, unit, period; „(Beispieldaten)“ on sample data) and its values as text: labels at
  the shapes or the table „Werte als Tabelle“.
- A target is a dashed line with its word („Ziel 8“).
- Line: the latest point is marked, its value at the line's end. A missing value leaves a gap, never bridged.
- Labels never overlap. Labels under the plot that would collide are dropped from the front, so the latest stay.
- When series names no longer fit at their line ends, the legend above names them and each end keeps only its value.

## Rules

- Charts are grey. `place-fill` marks only the current period or the latest point. Never the app colour, a status
  colour, a gradient, an area fill, 3-D or a number on a fill. [DAT-04]
- Several series: name each at the end of its line. From three series add the legend, with line styles, never colour
  alone. [DAT-04]
- Shares of a whole: labelled rows on `track`, in a fixed order, never a pie. A distribution: a dense histogram.
  Deviation from a middle: bars to both sides with arrow, sign and value as text; their tones never mean good or bad.
  A goal of up to 12 units: the ring with „5 von 8“ in its middle.
- Counts against an expected value: share rows with a line at that value, named once in a legend.
- A sparkline never stands without its number. The goal ring is no button and not the loading ring.
- The share under a view's one main number is the [Spur](spur.md), not a chart. [K4]
