# Steps

`sb-progress__steps` · `SbSteps`

Where the person stands in a fixed flow of two to nine steps, and the phases of a process at the top of a web app.

## States

- Done: a check and the word in `text`.
- Current: filled in `place-fill`.
- Next: the word in `text-muted`.

## Behaviour

- The head says „Schritt 2 von 3“.
- Segments of equal width on a quiet track. Two to four steps show their words on up to two lines. At large text the word goes under the check; it is never
  hyphenated.
- Once a word does not fit its segment whole, a done step shows its check, an open one its number, and only the current
  step's word stands below, start-aligned. The form does not change with the current step.
- Five to eight steps show their words while each stands whole on one line, else a check for a done step and the
  number for an open one. Below them stands „Schritt 3 von 7 · Vorstellen“.
- In every form a screen reader hears each step's word and state.

## Rules

- The current step is filled and named in words, never told by colour alone. [K3]
- A phase that people may go back to is a link; one they cannot reach yet is not.
