# The Useless Invention Pitch Tank — Entry 3

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/c/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)

Entry for the [make.fun bounty "The Useless Invention Pitch Tank"](https://make.fun/c/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7): a single-line pitch (200 characters or fewer) selling a completely useless everyday invention.

## The pitch

> Investors, meet the Chair That Stands Up For You: the moment you sit, it rises politely, so you're always standing — and it still bills you for the seat.

## How it works

`main.ts` writes the pitch to `/output/entry.txt`. The sealed gate checks the file is UTF-8 text of 1 to 200 characters; the program refuses to write anything outside that window.

Run it with:

```sh
node main.ts
```
