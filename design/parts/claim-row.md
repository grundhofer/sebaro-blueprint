# Claim row and check list

`sb-claims-block`, `sb-claim-rows`, `sb-claim-row`, `sb-check-summary`, `sb-check-list`, `sb-stale-notice`,
`sb-facts-closing` · `SbClaimRows`, `SbClaimRow`, `SbCheckList`, `SbStaleNotice`

The full form of a product's facts in an app or on a facts page, for example in „Über“. Shared rules:
[Evidence](evidence.md).

## States

- Closed: the claim in strong weight („Keine Werbe-ID“); under it the check glyph and the result line („bestanden ·
  geprüft am 10.10.2026 für 1.4.0“); a chevron at the end.
- Open: the chevron turned, the note below in the same row.
- Unverified outflow: the result line starts with „nicht belegt“. Hidden: only the fact's label with „nicht belegt“,
  opening to the reasons. Stale: the notice in place of all rows.

## Behaviour

- The rows stand in one tile; the whole row is the target, at least 56 high.
- First comes „Auf diesem Gerät“: one plain row per place, each with „Bleibt auf diesem Gerät.“ (Android: „Bleibt auf
  deinen Geräten.“)
- Then a fixed order: account, tracking, remote places (with the pin icon), data paths, backup, permissions and
  libraries, licence and source.
- Below: the counts per check state („4 Prüfungen bestanden“, „1 Prüfung offen“), „Wie geprüft?“, and on the web the
  line „<Produkt> <Version> · Fakten geprüft am <Datum> · Nächste Prüfung fällig am <Datum>“.
- „Wie geprüft?“ opens the check list: every check in the order it ran, each with glyph and word, title, date and
  sender, the reason when it was skipped or failed, the limit and the evidence. It is a list at every width.

## Rules

- A view may show a subset of the rows; it never leaves out data that leaves. [BEL-05]
- Never a digit in an app, never a sheet for evidence. [BEL-03]
- Every check state that occurs is counted. [K22]
- All texts come from the generated notes. [BEL-06]
