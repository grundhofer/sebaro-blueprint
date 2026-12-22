# Table

`sb-table`, `sb-table-wrap` · web only

Values in rows and columns that are compared across.

## Behaviour

- The table stands in one tile. `border` lines divide the rows, column and row heads are strong. Numbers are
  end-aligned in tabular figures.
- In a narrow place the table scrolls sideways inside its own named, focusable box. The page never scrolls
  sideways, and rows are not stacked into blocks. [DAT-14]
- A column cut at the box's edge without „…“ shows that the table scrolls. [DAT-14]
- A generated table without a caption is named after the heading before it: „Tabelle unter „<Überschrift>““.

## Rules

- No zebra stripes. [DAT-14]
- The sum is the last row. With a missing value the row is called „Summe der
  bekannten …“ and the cell says „keine Angabe“, never 0. [DAT-14]
- Cells wrap. Only a virtualised table of fixed row height may cut a value with an ellipsis, with the full content
  in the cell's title. [TXT-09]
