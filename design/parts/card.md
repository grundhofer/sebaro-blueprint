# Tile

`sb-card`, `sb-card--item` · `SbCard`, `SbItemCard`

The one shape that sets a layer apart („Kachel“): a lighter ground with round corners around things that belong
together: a list, settings of one group, figures.

## States

- Tile: `surface`, radius 28, no line and no shadow. Inside it `symbol-fill` for icon tiles, `control-fill` for quiet
  keys.
- A tile that is one link: the link sits in the title and covers the tile; hover is `hover-fill`, the focus ring stands
  on the tile.
- Item tile, for the cards of a board or a collection: smaller, on `surface-sunken` or `bg`; in a board it is
  `surface-raised`. The current one has a 2 px ring in `place-fill`.

## Rules

- Rows of a list are never tiles of their own. Item tiles only on a board or in a collection. [K9]
- Never tinted, never with a line or a shadow. At most one per view stands nearer, on `surface-raised`; only the
  cards of a board all do. [K9]
- Inner radius = outer radius minus the padding. No tile inside a tile of the same colour. [K9]
- A tile is an area of its own: at most one quiet key inside. [K10]
- Item tiles show only the grey „Mehr“ button all the time.
