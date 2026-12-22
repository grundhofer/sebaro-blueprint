# Form result

`sb-form-result`, `sb-form-grid__message`, `sb-form-grid--measure` · web only

A website form whose result takes its place after sending, for a contact form or a sign-up. A form in an app view
saves through the main action at the bottom instead.

## States

- Sending: the submit button shows its own progress and reads „Wird gesendet …“, then for a moment the check and
  „Gesendet“.
- Result: a heading of success glyph and word („Nachricht gesendet“), one sentence on what happens now, optionally a
  summary of what was sent, and the next step as a text link („Noch eine Nachricht schreiben“).
- Missing entry: under each empty required field „<Beschriftung> fehlt.“; focus moves to the first of them.
- Failure: every field keeps its value, the button names its thing again („Nachricht noch mal senden“), never a bare
  „Noch mal versuchen“, and the reason stands on its own line right before it: „Senden hat nicht geklappt. Deine
  Eingaben sind noch da.“ Offline: „Keine Verbindung. Deine Eingaben sind noch da; versuch es gleich noch einmal.“

## Behaviour

- The result replaces the form at the same place and its heading takes focus. Nothing can be sent twice.
- Server first: the form posts, and the server answers with a page that shows the result. So the result survives a
  reload, and the pattern works without scripts.
- While required fields are empty the submit button waits with its words („Erst Nachricht schreiben“); a press then
  sends nothing, marks the empty fields and leads to the first. Without scripts it is an ordinary button.
- On a page the form keeps the reading measure.

## Rules

- No main action in the result, no message, no tinted box. [WEB-05]
- Required is the norm and unmarked; a voluntary field ends its label in „(optional)“. [K16]
- The submit button is the view's main action, last in its group. [K10]
- Other field errors are the server's and stand at their fields. [K17]
