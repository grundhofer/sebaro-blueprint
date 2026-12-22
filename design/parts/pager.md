# Pager

`sb-pager` · web only

The link to the next page at the end of a page, in documentation or a long text.

## States

- Rest: the label „Weiter“ small and `text-muted`, then a chevron icon and the next page's title in the strong
  weight with the link underline.
- Hover: the title turns `link`.

## Behaviour

- It is one link in a tile of its own with a generous height.
- Under page numbers it follows them.

## Rules

- It names its goal: the title of the next page, not „Weiter“ alone.
- A link, never the main action.
- Web only. An app that needs one builds it beside the copy. [K1]
