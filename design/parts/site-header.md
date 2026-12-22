# Site header

`sb-site-header`, `sb-keymark` · web only

The head of every website: the start link, the site's words, the language and the theme button. A web app has the app
frame or the window's title bar instead.

## States

- The current page and the current language in „DE / EN“ are filled in `place-fill`.

## Behaviour

- The start link is the sebaro key mark alone on the sebaro website. A product website shows its app icon and its name.
- A product's website carries its own few words; „Apps“, „Projekte“, „Über“, „Kontakt“ are the words of the sebaro
  website alone.
- Order in the markup: start link, words, language, theme button. From 1024 px everything stands in one row, below that
  in two, the words in the second. At phone width everything stays visible.
- „Hell oder Dunkel“ is a labelled button ([theme-button](theme-button.md)); the new mode is announced.
- A long one-word product name breaks at large text where the product has set a soft hyphen in its name.

## Rules

- No menu button on a website: all words stay visible. [NAV-06]
- The main action never stands in the header. [K15]
- „DE / EN“ leads to the same page in the other language, never to a start page. A missing page shows its code grey and
  unlinked. No flags, no redirect by browser language. [WEB-10]
