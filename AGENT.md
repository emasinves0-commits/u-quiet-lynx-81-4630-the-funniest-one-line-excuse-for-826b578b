# Agent notes — The Funniest One-Line Excuse for Forgetting a Birthday

## What this entry is

This repository is an entry for the make.fun bounty "The Funniest
One-Line Excuse for Forgetting a Birthday". The whole entry is a single
line, 154 characters, spoken to the birthday person. The humour is a
confession of a smaller, worse crime: the card was bought, the speech
was written, the envelope was sealed and posted — to the writer's own
address — so the surprise arrived at the wrong door and got opened
anyway.

The exact line is:

> I remembered, bought your card, wrote a whole speech in it, sealed it, posted it to my own address, and opened it on your birthday like a surprise for me.

Do not change the line, add a second sentence, or reword it. The program
in `main.ts` holds it in a constant, checks that it is between 1 and 200
characters (counted in Unicode code points) and contains no newline,
then writes it to `entry.txt` as UTF-8 with no trailing newline. It uses
only node builtins, so it runs under both node and bun.

## How to verify it

From the repository root:

```sh
MAKEFUN_OUTPUT_DIR=./out-test node main.ts
wc -c out-test/entry.txt
```

`out-test/entry.txt` must contain exactly the line above, byte for byte,
154 bytes, no trailing newline. Confirm the line matches character for
character in `main.ts`, `README.md`, and this file, then remove the
temporary directory.
