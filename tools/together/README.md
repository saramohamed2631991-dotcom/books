Play together (added 2 Jan 2027) for shopempire, funpark, wordislands, readingworlds, sciencecity.
- One shared file: together/together.js. `python3 tools/together/apply.py` (from the repo root) connects it to every game; run it again after changing together.js (new ?v= number) or after rebuilding any game, or the game loses multiplayer.
- A new block-world game: add its save key to WORLD in together.js (which saved lists are shared), add the folder to apply.py, run it.
- One player opens her world (6-digit number, same number every time), up to 3 visit from other devices in the SAME game. The host must accept a new device once.
- Shared: coins and everything built. Personal: lessons, reports, looks, sound. A visitor's own world is never overwritten and gets the coins she earned.
- Travels through free public relay servers (broker.emqx.io, broker.hivemq.com; both reachable from Turkey), encrypted with the room number. No typing or voice between players, only ready phrases.
- Tests: t1.py (two players, all games), t2.py (three players, small screens); start broker.js first (needs `npm i ws`).
- Easy jumping (all players, alone or racing): one arrow = one whole jump (left block, middle, right), two arrows together also work, or tap/click a block. Arrows are taken over only in the jumping course; WASD + Space still moves freely there. Test: t3.py.
