# Top bar

`sb-top-bar`, `sb-top-bar--sub` · `SbTopBar`, `SbBackButton`

The head of an app view: it names the view and holds the way back and a few tools. A desktop window has a title bar
instead.

## States

- The title at the start. In a main place the app's icon stands before it, unless a rail shows it; on a sub-screen a
  back or close button.
- Search view: the search field stands in place of the title and takes its width; the view then gets its name for screen
  readers.

## Behaviour

- Tools stand at the end as icon buttons. An app without a bar has „Menü“ here.
- Large text: once a word of the title would break beside the buttons, the title moves to its own line under them. The
  reading order stays the same.
- In an app frame that shows list and detail side by side, the detail's back button is not shown.

## Rules

- Never the main action or „Sichern“ in the top bar. In a phone editor „Sichern“ stands at the bottom, and only while
  something is unsaved. [K15]
- The bar stands on `bg`, above an [answer](answer.md) on its pale head: no line, no shadow. On Android
  what scrolls under the plain bar fades out. [K4, K9]
- The title is a short noun. It wraps and is never cut with an ellipsis. [K21, SCH-06]
