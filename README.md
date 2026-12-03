# One-Line Office Joke Laugh-Off

[![Bounty](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1.svg)](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)
[![Rank](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/hadiba924-prog/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/rank.svg)](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)
[![Reward](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/hadiba924-prog/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/reward.svg)](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)

## The joke

> I told my manager I was drowning in deadlines, and he sent me a calendar invite titled 'Swimming Lessons'.

## Why it's funny

The joke takes the everyday office complaint "drowning in deadlines" literally:
instead of help, the manager responds with the most on-brand managerial move
possible — a calendar invite — and titles it "Swimming Lessons", as if the
problem were the employee's technique rather than the workload. The twist
lands in the final two words, needs no explanation, and anyone who has ever
had a manager answer a cry for help with another meeting will recognise it
instantly.

## How it works

`main.ts` (Node 22, standard library only) writes the joke to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), with no trailing
newline. It guards the gate itself: 1–200 characters counted in Unicode
code points, a single line, not whitespace-only, and re-reads the file
after writing to verify the output is byte-for-byte the joke.

## License

MIT — see [LICENSE](LICENSE).
