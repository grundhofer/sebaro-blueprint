---
name: sebaro
description: Build a new app, website, web app, desktop app or browser extension in the sebaro style, or convert an existing project to sebaro (design rules plus the technology plan of the product kind). Use when the user says "im sebaro-Stil", "sebaro style", "auf sebaro umbauen", "sebaro übernehmen", or starts a product of the sebaro family. Not for changing the sebaro system itself.
---

# sebaro: build or convert a product

The rules (what and why) are this skill's repository, the public Blueprint: two folders above this file, symlinks
resolved, or `https://github.com/grundhofer/sebaro-blueprint`; paths below start there. Starters, plans and parts
(with what and how) are in the private Foundry `grundhofer/sebaro-foundry`; read it with `gh`.

## 1 Name the kind

| The wish | Kind | Preferred base |
|---|---|---|
| phone app | `android-compose` | Kotlin, Jetpack Compose |
| site that informs | `website-astro` | Astro, static |
| application in the browser | `webapp-vite` | React, TypeScript, Vite |
| desktop program | `desktop-tauri` | Tauri 2, React, Rust core |
| browser extension | `browser-extension` | React, TypeScript, Vite |

Take the base without asking. When the wish does not fit (iOS, another framework, its own server), ask the owner
first. An existing project: [`convert.md`](convert.md).

## 2 Unpack the starter and follow its AGENTS.md

`gh release download -R grundhofer/sebaro-foundry -p 'sebaro-template-<kind>.tar.gz' && tar xzf sebaro-template-<kind>.tar.gz -C <folder>`

The starter's `AGENTS.md` is the one reading plan. Keep it ([`AGENTS-snippet.md`](AGENTS-snippet.md) is its sebaro
section) and the starter's frame, settings, „Über“, licences and backup (none without the person's content,
TEC-15); replace its sample area with the product's views. Ask the owner only what changes the build, at most five
questions, at once.

A rule such as `[AKT-01]`, never the whole catalogue:
`jq '.rules[] | select(.id=="AKT-01") | {rule, do, dont, check}' rules/rules.json`

## Always

- Never edit the sebaro copy (the folder with `sebaro-export.json`).
- A missing part is built beside it, with a line in `docs/sebaro-luecken.md` that starts with its `[key]` (core rule
  3). A deviation is decided with the owner ([`design-exception.md`](design-exception.md)).

## Done

Core rule 31: CI green, every changed view seen, the unchecked named. Before a production release also: CI has made
the contact sheet (the artifact with every view's pictures); a subagent checks each point of `design/checklist.md`
on it and writes `docs/abnahme.md`, per point and view „erfüllt“, „verletzt“ or „nicht sichtbar“, and what it could
not check. Fix a „verletzt“ or ask the owner.
