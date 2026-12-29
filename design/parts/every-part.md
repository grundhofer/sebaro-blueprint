# Every part

`sb-<block>`, `sb-<block>__<part>`, `sb-<block>--<variant>` · `Sb<Name>`

What holds for all parts. A part's own page adds what differs.

## Names

- A state lives in the platform's own state (ARIA or native on the web, semantics on Android), never in a parallel
  class; where the platform has no word for it, in `data-sb-state`. [TEC-02]

## States

- Default: `text` on `surface` or `bg`. A key stands on `control-fill`, an icon tile on `symbol-fill`, a field on
  `surface`. A control that its words do not show (field, checkbox, radio, switch) has an edge in `border-strong`;
  `border` only divides inside a tile. [FAR-07]
- Secondary text is `text-muted`; `text-subtle` only from 24 px (18.66 px bold) or for text nobody needs to read.
  [FAR-06]
- Hover: `hover-fill`, or the underline on links and text actions. Pressed: `pressed-fill`. A filled key and the head
  mix a little `link`, a deletion `danger`, into their ground instead. Never another tint, a shadow, ripple or motion.
  On Android your own clickable draws the fill itself (`indication = null`). [FAR-08]
- Focus: the one focus ring; a control inside a frame puts it on the frame. [K23]
- Disabled: `text` becomes `text-muted`, never opacity. A quiet key, chip or select key keeps only a `border` edge.
  [K11, K16, FAR-07]
- Busy (remote work over 1 s): the turning loader icon replaces the leading icon, the label stays. [K18]
- Current place, chosen, on: filled in `place-fill`, words on it in `on-place-fill`, plus a check, a filled icon or the
  thumb's place. [K3, EIN-03]
- Error: a `danger` edge, the error glyph and a sentence. Never a red fill. [K17]

## Sizes and targets

- Controls are 48, 56 or 60 high or have a 48 hit area. On pointer pages inline and breadcrumb links may be 24. [K23]
- In desktop windows rows are 32, 48 or 64 and tools 32; under touch all are 48. [K23]
- Radii: 4 for tags, the checkbox and bars; 12 for icon tiles and parts inside a tile; 17 for controls; 22 for the bar
  and the main action; 28 for tiles, sheets and dialogs. Inner = outer minus the padding. The pill only for the switch.
  [K9]

## Motion

- Only the three durations and three easings of the tokens; colour changes, the switch thumb and a chevron's turn take
  the shortest. [K19]
- What an action opens or inserts enters from below. Closing never moves; only Android's sheet goes back down. [K19]
- Under reduced motion (the system's setting or the app's „Bewegung immer reduzieren“) new content only fades and the
  spinner stands still. On Android your own animation enters with `sbEnter()` and asks `sbReduceMotion()`. [K19]
