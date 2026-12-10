// Write the Letter a Friend Needs After Their First Crypto Mistake
// make.fun bounty: u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b
// A short, warm letter to a friend after their first crypto mistake:
// one honest lesson, real encouragement, plain spoken, 700-char gate.
// The letter names the friend, the amount, the coin, the wallet, the hour
// and the place — specific throughout, shown in one scene, not listed.
import { mkdirSync, writeFileSync } from "node:fs";

const letter = `Rian,

It's 2:14 a.m. and you're staring at the $340 of SOL you sent to the wrong Phantom address — your green dot says you haven't slept.

I did the same in 2021 — $900 of ETH to a contract address — and sat on my kitchen floor, sure I'd never touch it again.

What stayed with me: the money is gone, but the lesson isn't a punishment — it's tuition you already paid. Write the address, the amount, and one check for next time on a note, then close the app.

You haven't lost your judgment, Rian — you just bought its most expensive reminder. Will you let me sit beside you next time?

Tomorrow, same café, 9 a.m. — coffee's on me, and we'll set up the new wallet, one screen at a time.

— Dimas`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", letter, "utf8");
