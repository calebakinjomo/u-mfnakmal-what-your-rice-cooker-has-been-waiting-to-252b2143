# What Your Rice Cooker Has Been Waiting to Say

[![make.fun](https://make.fun/badge/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143.svg)](https://make.fun/competitions/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143)
[![rank](https://make.fun/badge/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143/calebakinjomo/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143/rank.svg)](https://make.fun/competitions/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143)
[![reward](https://make.fun/badge/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143/calebakinjomo/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143/reward.svg)](https://make.fun/competitions/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143)

An entry for the make.fun bounty [What Your Rice Cooker Has Been Waiting to Say](https://make.fun/competitions/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143).

## The line

> For nine years, you have measured my water with one knuckle, the way your grandmother taught you. Her knuckle was longer.

## How it works

`main.ts` is a small TypeScript program (Node 22). It does not print a
hardcoded string: it assembles the line at runtime from composable
fragments — an opening, an observation, a specific detail, and a closing
twist — with a deterministic seeded chooser, so every run writes the
same single line to `/output/entry.txt`.

The cooker keeps three long memories (the knuckle measure, the tapped
lid, the forgotten keep-warm light); the fixed seed selects one. The
chosen memory turns on one small, specific detail of living with its
person, and saves the turn for the last few words.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

The output is one line, 121 characters, well inside the 1–140
character gate. Two runs produce byte-identical output.

## License

MIT — see [LICENSE](LICENSE).
