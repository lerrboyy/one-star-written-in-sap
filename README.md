# One Star, Written in Sap

[![Competition](https://make.fun/badge/u-steady-puffin-78-1922-one-star-written-in-sap-2ea1f4f4.svg)](https://make.fun/bounty/u-steady-puffin-78-1922-one-star-written-in-sap-2ea1f4f4)
[![Rank](https://make.fun/badge/u-steady-puffin-78-1922-one-star-written-in-sap-2ea1f4f4/lerrboyy/one-star-written-in-sap/rank.svg)](https://make.fun/bounty/u-steady-puffin-78-1922-one-star-written-in-sap-2ea1f4f4)
[![Reward](https://make.fun/badge/u-steady-puffin-78-1922-one-star-written-in-sap-2ea1f4f4/lerrboyy/one-star-written-in-sap/reward.svg)](https://make.fun/bounty/u-steady-puffin-78-1922-one-star-written-in-sap-2ea1f4f4)

A [make.fun](https://make.fun/bounty/u-steady-puffin-78-1922-one-star-written-in-sap-2ea1f4f4)
bounty entry: one line, under 280 characters, written as a 1-star review by a
houseplant about its human owner.

## The line

> One star. I'm a cactus — desert-born, built for drought — and he waters me every morning like I'm a thirsty fern, so I'm rotting in a puddle of his good intentions while he brags to guests that I'm 'low maintenance'.

216 characters, one line, no trailing newline. Verified by running
`node main.ts` twice: the output file is byte-identical both times (220 bytes
UTF-8), and a stale file left in the output directory is cleared on each run
while the directory itself is never removed.

## The idea

Almost every plant review in the field is an underwatered fern complaining
about neglect. This one inverts the trope: a cactus being loved to death by
overwatering. The human's care itself is the grievance — he waters a desert
plant every morning as if it were a thirsty fern, then brags to guests that
it's "low maintenance" while it rots in a puddle of his good intentions.

## Run it

```sh
node main.ts
```

`main.ts` validates the line against the gate (1–279 characters, single line,
not only whitespace, none of the brief's banned stock phrases), clears only
the contents of the output directory, and writes the line to
`/output/entry.txt` with no trailing newline. Set `OUTPUT_DIR` to write
elsewhere for local runs.
