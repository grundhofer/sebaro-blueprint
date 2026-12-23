# Text action

`sb-text-action` · `SbTextAction`

An action written as a word in the link style. Use it for every action below the one quiet key of an area. Going to
another place is a link, not a text action.

## States

- Rest: the label in `text` with the `link` underline. Hover: the label turns `link`. Pressed: `pressed-fill`. Focus
  ring.
- Disabled: `text-muted`, no underline.

## Behaviour

- The target is 48 high although the word is small.
- An optional icon stands before the word.
- At large text the label wraps at spaces and the underline stays on every line.

## Rules

- An area may hold several. [K10]
- It looks like a link and is a button, because it acts in place. [LNK-01]
- „Rückgängig“ in a message is the same word.
