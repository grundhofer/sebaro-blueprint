# Message („toast“)

`sb-toast`, `sb-toast__action` · `SbToast`, `SbToastHost`

One short sentence for a result that can be taken back, with the action „Rückgängig“: „„Zahnarzt“ gelöscht“,
„Eingaben verworfen“, „Nach „Ideen“ verschoben“. An error stays next to what failed.

## Behaviour

- It floats above the bar, in a window above the action zone, and covers neither the bar nor the main action.
- It stays at least 10 s; the time stops while the pointer or the focus is on it. With TalkBack or VoiceOver in
  an app it stays until it is dismissed; a browser cannot tell. It is announced politely and takes no focus.
- „Rückgängig“ restores everything, closes the message and puts the focus on what came back.
- A second deletion while it stands: one message for both („2 Einträge gelöscht“), and „Rückgängig“ brings back both.
- When it is gone, the deletion is final. Leaving the view does not end it; closing the app does.
- Escape closes the topmost layer first, so one press closes only the message.
- Large text: the sentence wraps, the action goes under it at the end. A long file name breaks inside it.
- It enters from below.

## Rules

- Only for a result that can be taken back, with exactly one action. [K12]
- Never for an error, for the result of the main action, for what the view already shows, or for something the person
  did not do. [K12]
- The one message without „Rückgängig“ says „In die Zwischenablage kopiert“ after a copy from the palette or a menu.
  A copy key shows „Kopiert“ in itself. From Android 13 the system confirms a copy: no message. [K12]
