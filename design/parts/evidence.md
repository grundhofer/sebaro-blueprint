# Evidence

Rules shared by the parts that show evidence: [note digit](note-digit.md) (websites), [claim row](claim-row.md)
(apps), [facts line](facts-line.md), [action hint](action-hint.md).

A claim about data, privacy or licence carries a note that says what was checked, when, by whom, and what was not.
Showing evidence is optional; a product that shows it follows all of this.

## States

Each fact has one of four states.

- Shown: the check passed and is current. The claim is written with its result.
- Unverified outflow: data leaves, the proof is missing. The claim is still written, with „nicht belegt“.
- Hidden: a reassuring claim without proof. It is not written. The full form shows only the fact's label with „nicht
  belegt“; the compact line counts it („1 nicht belegt“).
- Stale: checked for another version, or a product with a live remote path has passed the day of its next check. A
  notice replaces every claim and action hint: the warning glyph and „Nicht für diese Version geprüft (geprüft für
  1.4.0 am 10.10.2026)“. The check list stays.

A check has one of four words with its own glyph: „bestanden“ (`success`), „offen“ (`warning`), „übersprungen“
(`info`), „nicht bestanden“ (`danger`); English „passed“, „open“, „skipped“, „failed“. The word stands in `text`.

## Rules

- A reassuring claim appears only with a passed, current check. Data that leaves always appears. [K22]
- Failed, open and skipped checks are said, with the reason, never dropped. [K22]
- Note text is generated from the product's facts, never typed; a claim states exactly the value of its fact. [BEL-06]
- A note reads in this order: result line with the check glyph, method, proof or reasons, outflows, limits („Nicht
  geprüft: …“), sender („Eigene Prüfung, automatisch“ or „von Hand“), link to the check list. Caption size, all in
  `text`, the sender `text-muted`; no internal ids. Never „zertifiziert“ or „unabhängig geprüft“. [BEL-05]
- All forms say the same, and none leaves data that leaves out. [BEL-05]
- Websites use digits, apps never do. Evidence never opens in a modal sheet. [BEL-02, BEL-03]
- Name the facts: „ohne Analyse-Skripte, ohne Werbe-IDs, ohne Cookies“ instead of „ohne Tracking“; „Keine Werbe-SDKs ·
  Keine Werbe-ID“ instead of „werbefrei“. [K22]
- Sample data carries „Beispieldaten“ in every form. Never ship invented facts. [K22, BEL-06]
