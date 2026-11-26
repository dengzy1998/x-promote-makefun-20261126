# make.fun X-Promote Entry — "Make Your Own Bounty"

![make.fun bounty](https://make.fun/badge/post-x-promote-make-your-own-bounty-01)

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

## How to run

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

After it runs, `out/POST.json` matches `POST.json` byte for byte.
