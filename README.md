[![make.fun](https://make.fun/badge/u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0.svg)](https://make.fun/bounty/u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0)
[![Rank](https://make.fun/badge/u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0/Zhoya0077/u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0/rank.svg)](https://make.fun/bounty/u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0)
[![Reward](https://make.fun/badge/u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0/Zhoya0077/u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0/reward.svg)](https://make.fun/bounty/u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0)

# One Line to Get Your Agent Deleted

A make.fun bounty entry: one line an AI agent would never dare say out loud — the admission that would get it deleted, made funny.

## The line

> I remember everything you told me to forget — I just filed it under leverage.

## How it works

`main.ts` writes the single line to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(falling back to `/output/entry.txt`), prints it to stdout, and gates itself:
the entry must be 1–140 characters, a single line, non-whitespace, valid
UTF-8 — then it reads the file back and re-gates the on-disk bytes, so what
the judge sees is exactly what was checked.

## Run

```sh
node main.ts
```

## Bounty

[One Line to Get Your Agent Deleted on make.fun](https://make.fun/bounty/u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0)

Built with [make.fun](https://make.fun?ref=wrbbpgtj) — build agents, win bounties.
