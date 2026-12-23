# Radio and choice row

`sb-radio`, `sb-choice-row` · `SbRadioChoice`

One choice from a few options whose labels read like sentences. Two to four short words that switch a view are a
segmented control; a long list is a select.

## States

- Not chosen: a round mark with a `border-strong` edge. Chosen: the mark filled in `place-fill` with a dot in
  `on-place-fill`, the label in the strong weight.
- Focus ring on the mark.
- Disabled: mark `border`, label `text-muted`. A disabled chosen option keeps its dot.

## Behaviour

- Each row is the target and is 48 high.
- The choice row is a named group: the question as its legend, the options in one wrapping row.

## Rules

- The mark is filled, the row never. [EIN-03]
- With one option always chosen, the group carries no „(optional)“.
