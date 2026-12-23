# Action hint

`sb-action-hint` · `SbActionHint`

One line at an action that sends data out of the device: where it goes.

## Behaviour

- The form is „Ziel: <Ziel>.“, for example „Ziel: Server · Helsinki (FI).“ or „Ziel: Ordner deiner Wahl.“, before it
  the trigger where it is not plain („Nur auf deinen Befehl.“). A place that cannot be shown reads „<Name> · Ort nicht
  belegt“.
- Where an automatic path to a remote place starts, the line names it once per screen.
- It stands directly at its action in caption and `text-muted`, one line, centred under a full-width action, else at
  the start.
- An action in a menu row has no room for it. The row ends in „…“ („Teilen …“) and opens a dialog or sheet of the app;
  the line stands there at the key that sends. The system's share sheet comes only after it.

## Rules

- Every action that sends something out of the device carries the line, also in a product that shows no other
  evidence. [K13]
- Data that stays on the device gets no line in the views. „Bleibt auf diesem Gerät.“ (Android: „Bleibt auf deinen
  Geräten.“) stands in „Über“ and in the data section of the settings. [K13]
- Say only what can be shown. A reassuring word („verschlüsselt“, „anonym“) never stands in a hand-written line. [K22]
- While the facts are stale, a line generated from them is withheld with the claims. [K22]
- Never in a tooltip, never as the second line of a menu row. [K13]
