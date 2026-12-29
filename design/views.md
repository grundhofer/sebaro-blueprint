# sebaro view types

The 21 view types of core rule 2. Fixed points: main action, answer, way out.

An app keeps one main action in all main places where it is valid; the table names a view's own. From 840 dp `list` and
`search` show two panes. The `state-*` types replace a view's content and add no second main action. „Bar“: core rule 14.

„Answer“: the view's one number, word or state, on an Android phone in the pale head ([answer](parts/answer.md)), else
the main number, „x of y“ with the Spur. „No“: never a head.

| Key | Name | For | Main action | Answer | Way out |
|---|---|---|---|---|---|
| `entry` | Einstieg | introduce the app and the next setup step | „Weiter: <Ziel>“ | no; a picture per step | steps only, no bar |
| `overview` | Übersicht | the current situation and the usual next act | the app's most frequent act | if it has one | bar |
| `list` | Liste | scan and open a collection | create something new | no | bar; a row opens the detail or checks its item off |
| `detail` | Detail | look at one item | its next step, if any; „Bearbeiten“ quiet, „<Ding> löschen“ stands at the end | as `overview` | back to the collection |
| `form` | Formular | edit a draft, then save | „Sichern“; waits while something is missing | no | back; asks about unsaved input or offers „Rückgängig“ |
| `flow` | Ablauf in Schritten | a finite task, one step at a time | „Weiter: <nächster Schritt>“ | as `overview` | steps above the content; back through the steps |
| `tool` | Werkzeug | a repeatable act with visible input and output | the tool's one act | as `overview` | bar when it is a main place, else back |
| `result` | Ergebnis | confirm an outcome, offer the next act | what one does with the result | as `overview` | back to the list |
| `read` | Lesen | read content, tools stay quiet | none | no | back; tools in the head |
| `history` | Verlauf und Statistik | past activity and its distribution | none of its own | no | bar |
| `search` | Suche | find items without changing them | none | no | back closes the search |
| `settings` | Einstellungen | change lasting preferences | none | no | bar or „Menü“; back |
| `about` | Über und Rechtliches | app, sender, what it does with data, legal information | none | no | back |
| `state-empty` | Zustand: leer | say what is missing and the first step | the first step | no | as the containing view |
| `state-loading` | Zustand: lädt | content or act is still loading | stays in place | no | as the containing view |
| `state-error` | Zustand: Fehler | say what failed, offer recovery | the thing again („Gewohnheiten noch mal laden“); none for an unknown address or missing item | no | as the containing view |
| `state-permission` | Zustand: keine Erlaubnis | say what the permission is for, lead to the system choice | leads to allowing | no | back |
| `outside` | Außerhalb der App | widget, notification, share sheet | at most two actions | no | opens the fitting view |
| `account` | Anmeldung und Konto | sign in, look at the account | „Anmelden“; none on the account | no | back |
| `import` | Import und Teilen-Ziel | review incoming content before storing it | „Sichern in <Ziel>“ or „Importieren“ | no | back cancels, to the sending app |
| `help` | Hilfe und Rückmeldung | find an answer, send feedback | none on the list; „Senden“ on feedback | no | back |
