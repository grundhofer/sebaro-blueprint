# Note digit and list „Belege“

`sb-note-ref`, `sb-note-refs`, `sb-claim-list`, `sb-notes`, `sb-note`, `sb-note-popover` · web only

The small digit after a claim on a website and the list of notes it leads to. Shared rules: [Evidence](evidence.md).

## States

- Digit: real text, small and raised, in the link style.
- Note that was jumped to: an `accent` line before its text, no fill.

## Behaviour

- The digit stands directly after the word, after the punctuation when the note covers the sentence. Several are
  divided by commas. A screen reader hears „Beleg n“; the target is at least 24 by 24, 48 under touch.
- A press jumps to the note and focuses it. Below 1024 px it may open the note at the bottom edge instead: not modal,
  with the claim, the note and „Schließen“; Escape, a press outside or back close it.
- A claim list shows several claims in one tile, one per row, each with its digit at the end.
- The list „Belege“ ends the section of its first digit: one note below the other, 1 to n, at most 70 characters wide.
  Each starts with its number, the way back („Zurück zur Aussage n“); a note cited twice has two („1“, „1b“).
- Print keeps the list and leaves out what floats.
- Markdown footnotes use the same digit and list, named „Fußnote n“ and „Fußnoten“.

## Rules

- One numbering per page in the order of first appearance; the same facts keep their number. [BEL-02]
- The list is always visible, never in columns; what opens at the digit is never the only place of a note. [BEL-02]
- Never a digit on a claim whose note may not be stated; when the facts are stale, digit and sentence are not written.
  [K22]
- Never in an app. [BEL-03]
