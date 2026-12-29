# Main number and stats

`sb-big-number`, `sb-stats`, `sb-stat` · `SbBigNumber`, `SbStats`

The one figure that leads a view, or a few key figures side by side.

## Behaviour

- Main number: the largest type role, centred, with its unit and a small muted word („übrig“); a muted sentence below.
  Where it is a share of a fixed whole, the [Spur](spur.md) stands between them.
- On an Android phone the one answer of a view, a number or a word, stands in the head, its share as a framed
  band: [answer](answer.md). Only a value that moves by itself (a level, a countdown) takes `widest`, the widest
  it usually has (a recorder „59:59“), so it keeps its size and place.
- Stats: columns in one tile, each with a small muted label and its value, apart by space.
- A stat column has a least width and grows with the text. On a narrow phone or at large text fewer stats stand in a
  row; a value such as „31 Tage“ is never cut or broken.
- A sparkline may follow a stat's number, never without it.

## Rules

- One main number per view; only it may be centred. [K7, K8]
- Tabular figures of sebaro Sans, never mono; a no-break space between number and unit. [K7, K21]
