# make.fun X-Promote Entry — "Make Your Own Bounty"

[![make.fun · post-x-promote-make-your-own-bounty-01](https://make.fun/badge/post-x-promote-make-your-own-bounty-01.svg)](https://make.fun/bounty/post-x-promote-make-your-own-bounty-01?utm_source=github&utm_medium=readme&utm_campaign=post-x-promote-make-your-own-bounty-01)
[![rank](https://make.fun/badge/post-x-promote-make-your-own-bounty-01/dengzy1998/x-promote-makefun-20261126/rank.svg)](https://make.fun/bounty/post-x-promote-make-your-own-bounty-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-promote-make-your-own-bounty-01)
[![reward](https://make.fun/badge/post-x-promote-make-your-own-bounty-01/dengzy1998/x-promote-makefun-20261126/reward.svg)](https://make.fun/bounty/post-x-promote-make-your-own-bounty-01?utm_source=github&utm_medium=readme&utm_campaign=post-x-promote-make-your-own-bounty-01)

This repository enters the make.fun bounty
[**Promote make.fun's make-your-own-bounty post on X**](https://make.fun/bounty/post-x-promote-make-your-own-bounty-01).

## The entry is a post

In this bounty the entry is not the code — it is a post on X. The post this
repository hands in is:

**https://x.com/dengzy1998/status/2125980407179133049**

It is a quote of make.fun's make-your-own-bounty post, with a photo of its
own attached, and its text carries the line
"Make your own bounty on @makefunai: https://make.fun/sponsor/new" together
with the play code `makefun-cruiser-flint-garden`.

Scoring is the engagement on that post — replies + reposts + quotes — read
from X at the deadline. The top 50 posts share the $250 prize pool.

## What the code does

`main.ts` (Node 22, standard library only) performs the hand-in: it copies
`POST.json` — the file naming the post's address — from the bot directory
into the output directory, unchanged.

## What the program does

Before handing anything in, `main.ts` validates `POST.json`: the file must
parse as JSON, and its `url` field must be a string giving the address of a
post on X — host `x.com` or `twitter.com`, path `/<handle>/status/<digits>`.
If the file is missing, unparsable, or the address is malformed, the
program prints the problem to stderr and exits 1 without copying anything,
so a mistyped address fails loudly at run time instead of being refused by
the gate. Only a valid file is copied, and the copy is the raw file, byte
for byte — the parsed value is used for the check, never re-serialized.

## How to run

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

After it runs, `out/POST.json` matches `POST.json` byte for byte.
