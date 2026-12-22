# Facts line

`sb-facts-line` · `SbFactsLine`

The compact form of a product's facts: one grey line on an app's tile on a website, in the footer of a product page
and under the about head. Shared rules: [Evidence](evidence.md).

## States

- With hidden values: one cell „n nicht belegt“, a link to the full form.
- Stale: only the name and the stale notice.
- Sample data: „Beispieldaten“ at the end.
- As a list: when a cell no longer fits on one line, the name and each cell stand on lines of their own, without „·“.

## Behaviour

- Caption in `text-muted`. „ · “ divides the cells, and screen readers skip it. The line wraps between cells only.
- Order: the product's name; each shown tracking claim („Keine Tracker“, „Keine Werbe-ID“); the account („Kein
  Konto“); the network level; every verified remote place as „<Stadt> (<Land>)“ after the pin icon; „n nicht belegt“.
- The network level is one of „verbindet sich mit keinem Server“, „verbindet sich nur auf deinen Befehl“, „verbindet
  sich selbst“.

## Rules

- „verbindet sich mit keinem Server“ stands only when every path that is said never to reach a remote place has a
  passed, current check. [K22]
- A reassuring cell shows only with a passed, current check; hidden values are counted, not dropped. [K22]
