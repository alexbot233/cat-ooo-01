# Context: Cat's Out-of-Office (make.fun bounty)

## Bounty
- Program: `u-geanvitor1-cat-s-out-of-office-aa7fccc5` ("Cat's Out-of-Office")
- Platform: make.fun, harness `program/v1`

## Entry contract
- Entrypoint: `main.ts` at repo root (run with `node main.ts` on Node 22).
- Write exactly ONE line (1-200 chars, UTF-8) to `${OUT_DIR:-/output}/entry.txt` (absolute path; honor `OUT_DIR` env, default `/output`).
- Create the output directory if needed. No trailing newline issues (write the line).
- Deterministic, stdlib only (node builtins ok), no network. Exit 0.

## Judge
A deadpan comedy editor compares entries and picks the funniest one-line out-of-office auto-reply a CAT sets up while its owner is away on vacation.

Weighting:
1. **On-subject** — clearly a cat OOO auto-reply (owner away on vacation).
2. **Genuinely funny** — makes the reader laugh/smirk.
3. **Sounds like a cat** — feline habits, priorities, self-importance (naps, knocking things off desks, fish/treats/cans, keyboard-walking, hairballs, contempt for humans) — not a generic office worker.
4. **Lands fast with clean payoff** — one line, tight setup/punch.
5. **Fresh** — not a stock cat joke or cliché.

## Brainstormed candidates (8)
1. "OOO: My human is on vacation. I've sat on your proposal and now only accept feedback in tuna."
2. "OOO: Owner on vacation. I knocked your email off the desk; consider it reviewed and rejected."
3. "Out of office: Human away. I'll answer your message after my 18-hour nap, so sometime never."
4. "OOO: My human's on vacation. I've rescheduled your urgent meeting to 3 a.m. and will attend by screaming."
5. "Auto-reply: Owner's away. I walked on the keyboard, approved everything, then threw up on the budget."
6. "OOO: Human on vacation. Your email was warm, so I slept on it. Case closed."
7. "Out of office: My human is away. I’m on the keyboard now, so every reply will be ddddddddddddddd."
8. "OOO: My human is vacationing. I've escalated your email to the floor, where I'll bat it under the fridge."

## Improved candidates (6)
1. "Out of office: my human is on vacation. I've usurped his job and delegated your deadline to the floor."
2. "OOO: my human is on vacation. I'm acting manager. Your priorities will be knocked off my desk on sight."
3. "OOO: my human is on vacation. I've seized his role; your priorities will be knocked off my desk on sight."
4. "OOO: my human is on vacation. I'm in charge now: all priorities will be knocked off my desk on sight."
5. "OOO: my human is on vacation. I took his job. Your urgent request has been promoted to toy and batted under the couch."
6. "OOO: my human is on vacation. I'm acting manager; your deliverables will be knocked off my desk on sight."

## Chosen line
**"OOO: My human is on vacation. I've seized the desk; your urgent request was sniffed, hissed at, and buried."**

Why: Explicit cat OOO with owner away on vacation. "Seized the desk" signals feline self-importance, while "sniffed, hissed at, and buried" delivers a clean three-beat cat verdict with contempt and litter-box finality.
