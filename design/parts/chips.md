# Chips

`sb-chips`, `sb-chip`, `sb-chip--input` · `SbChips` (input chips: web only)

Filter chips switch filters on and off. Input chips show values the person entered and can remove.

## States

- Not chosen: `control-fill`, words in `text`. Chosen: filled in `place-fill` with a check icon and `on-place-fill`
  words.
- Hover, focus and disabled as every part.

## Behaviour

- The target is 48 high around a smaller drawn shape, which grows with the text.
- A group of chips has a name. Chips toggle independently; as a single choice exactly one is pressed.
- On Android a screen reader hears a single choice as radio buttons and a multiple choice as checkboxes.
- An input chip has a remove button with a full 48 target, named „<Wert> entfernen“.
- In a desktop window a chip is 32 high; under touch it is 48 again.

## Rules

- A single choice with chips is for more than four options, or for options that wrap. [EIN-03]
- Chips choose a value. They are not actions and do not count as quiet keys. [K10]
- Radius 17, never a pill. [K9]
