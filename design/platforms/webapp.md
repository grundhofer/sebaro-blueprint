# Web app

What holds for a web app beyond the core rules and the view types. A web app with a window (title bar, sidebar,
inspector) follows [desktop.md](desktop.md); the rest of this page is the web app without a window.

## The frame

- An app with places has the [app frame](../parts/app-frame.md): the bar with „Menü“ and at most three places when
  narrow, the rail from 840 px. An app that is one process shows its phases at the top instead
  ([steps](../parts/steps.md)). No website navigation, no theme button. [K14, K15, NAV-06]
- Tools stand at the top or at the selection, the main action at the bottom end. [K10]
- „Mehr“ in the top bar holds two groups of rows with one choice each: „Hell oder Dunkel“ („Wie das System“, „Hell“,
  „Dunkel“) and „Sprache“. The language is stored, and the app switches without a reload. [NAV-06]
- „Einstellungen“ holds „Bewegung immer reduzieren“, „Licht am Hauptknopf“, what the app does with data, and „Über“,
  without an action zone. [NAV-06, K13]
- ⌘K (Ctrl+K) opens the command palette here too. [NAV-09]
- The first focus stop is the skip link „Zum Inhalt“. [ZUG-06]
- Every view ends with the footer and its links „Impressum“ and „Datenschutz“. [WEB-03]

## Layout

- Two page breakpoints, 640 and 1024 px; parts adapt to their own place, not to the page. [RAU-03]

## Print and sharing

- Paper is always light, and print shows only the content. [WEB-11]
- An app with one shell and private access links needs only the share image of its start page. An access link gets
  no image and no canonical address of its own. [WEB-09]
