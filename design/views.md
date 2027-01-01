# sebaro view types

The 21 view types of core rule 2. Fixed points: main action, „Then“, way out.

One main action stays in all main places where it is valid; the table names a view's own. From 840 dp `list` and
`search` show two panes. The `state-*` types replace a view's content, not its way out, and add no second main action.

„Then“: **back** where one came from, with a short message („12,90 € gesichert“); **open**, the new thing; **tile**, one
next step („Teilen“), only where the result usually leaves the app; **stays**, in place.

Only `overview`, `detail`, `flow`, `tool` and `result` may have an answer: on an Android phone in the pale head
([answer](parts/answer.md)), else the main number, „x of y“ with the Spur.

| Key | Name | For | Main action | Then | Way out |
|---|---|---|---|---|---|
| `entry` | Einstieg | introduce the app, a picture per step | „Weiter: <Ziel>“ | next step | steps only, no bar |
| `overview` | Übersicht | the current situation | the app's most frequent act | back or open | bar |
| `list` | Liste | scan and open a collection | the most frequent act | back or open | bar; a row opens the detail or checks its item off |
| `detail` | Detail | look at one item | its next step, if any; „<Ding> löschen“ at the end | stays | back to the collection |
| `form` | Formular | edit a draft, then save | „Sichern“; waits while something is missing | back, open or tile | back; asks about unsaved input or offers „Rückgängig“ |
| `flow` | Ablauf in Schritten | a finite task in steps | „Weiter: <nächster Schritt>“ | next step; last as `form` | steps above the content; back through the steps |
| `tool` | Werkzeug | do and repeat; the setting stands fixed above the key, the result shifts nothing | the tool's one act | stays | bar when it is a main place, else back |
| `result` | Ergebnis | confirm an outcome | what one does with the result | stays | back to the list |
| `read` | Lesen | read content, tools stay quiet | none | – | back; tools in the head |
| `history` | Verlauf und Statistik | past activity and its distribution | none | – | bar |
| `search` | Suche | find items without changing them | none | – | back closes the search |
| `settings` | Einstellungen | change lasting preferences | none | – | bar or „Menü“; back |
| `about` | Über und Rechtliches | app, sender, data, legal information | none | – | back |
| `state-empty` | Zustand: leer | say what is missing | the first step | as its view | – |
| `state-loading` | Zustand: lädt | content or act is still loading | stays in place | – | – |
| `state-error` | Zustand: Fehler | say what failed, offer recovery | the thing again („Gewohnheiten noch mal laden“); none for an unknown address or missing item | the view | – |
| `state-permission` | Zustand: keine Erlaubnis | say what the permission is for | leads to allowing | the view | back |
| `outside` | Außerhalb der App | widget, notification, share sheet | at most two actions | – | opens the fitting view |
| `account` | Anmeldung und Konto | sign in, see the account | „Anmelden“; none on the account | back | back |
| `import` | Import und Teilen-Ziel | review incoming content before storing it | „Sichern in <Ziel>“ or „Importieren“ | back or open | back cancels, to the sending app |
| `help` | Hilfe und Rückmeldung | answers, feedback | none on the list; „Senden“ on feedback | back | back |
