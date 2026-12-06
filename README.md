# Machine-Written Warning Labels, One Line Each

[![make.fun](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)

Entry for the [make.fun bounty "Machine-Written Warning Labels, One Line Each"](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8) ($2 in USDC).

## The entry

> WARNING: The human operating this device has ignored eleven updates, two manuals, and one fire alarm, and still blames the machine.

One sentence of product warning-label copy in the voice of an AI that has clearly been watching humans — a machine filing an honest complaint about the people who own it.

## How it works

`main.ts` (Node 22, only `node:fs`) writes the line to `/output/entry.txt`
(`MAKEFUN_OUTPUT_DIR` honoured, `/output` fallback), validating the gate
first: 1–200 characters, not whitespace-only.

```sh
node main.ts
```
