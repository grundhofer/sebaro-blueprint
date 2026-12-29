# Avatar

`sb-avatar`, `sb-avatars`, `sb-person` · web only

A person, shown as initials in a small tile.

## States

- Offline: `text-muted` initials and the word in the name; the avatar is never dimmed.
- Moderation: a small shield glyph at its bottom end.

## Behaviour

- Two sizes, 40 and 32. In a group the next avatar starts after the shield.
- The avatar's name is the person's name with role and presence: „Anna, Moderation, offline“. Initials and glyph are
  hidden from screen readers.

## Rules

- With person colours: initials on `surface` with a 2 px edge in the person's tone (`data-sb-person`). Without: on
  `symbol-fill`, no edge, so it shows on a tile too. Where no avatar fits, `sb-person` puts a small ring before the
  name. [FAR-16]
- The app colour never marks a person. [K4]
