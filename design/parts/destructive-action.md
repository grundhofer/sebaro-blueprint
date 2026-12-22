# Destructive action

`sb-danger-action` · `SbDangerAction`

The action that deletes something saved, or ends something for good.

## States

- Rest: a quiet key (`control-fill`) with the trash icon and „<Ding> löschen“ in `danger`. Icon and word say it
  without the colour.
- Hover, pressed, focus as every part. Disabled: `text-muted`.

## Behaviour

- One saved entry: a press deletes it at once. The view goes back to the collection, the row is gone, and the message
  „„Zahnarzt“ gelöscht“ with „Rückgängig“ stands above the bar ([toast](toast.md)). „Rückgängig“ brings back all of
  it, attachments, links and its place in the list.
- Remove files and links for good only when the message is gone. Until then keep them.
- In a list the focus goes to the next row, else to the list's head.
- It asks in a [dialog](dialog.md) first: several entries at once, a container with its contents, all data, an
  account, a restore that overwrites, and everything the product cannot bring back completely.
- With a trash the words are „In den Papierkorb legen“, and the message comes all the same.
- On a phone, a confirmed deletion in a dialog plays the double haptic pulse. [MOB-03]

## Rules

- At the end of the content it acts on (a detail view, a form, an inspector), never beside the main action, never
  filled. [AKT-07]
- No question for one entry that „Rückgängig“ brings back; always one where it does not. [K12]
- A final step that deletes nothing („Retro beenden“) looks the same without the trash icon and asks. [AKT-07]
- It does not count as the quiet key of its area. [K10]
- A view with several rare actions keeps it in „Mehr“, last after a divider, with the same behaviour. [AKT-10]
