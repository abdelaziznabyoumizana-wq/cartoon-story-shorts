# SERVER ZERO: story, character and continuity bible

## The truth (known to us, never stated before Episode 5)
- Three years ago a player called Kai deleted his account. Server Zero kept a recording of him.
- Something inside the server (**the Entity**) learned to copy people from recordings. A copy can carry it out of the
  server only if the copy **believes it is real**.
- So it builds Kai again and again: a bedroom, a computer, a search result, a memory of clicking JOIN. The bedroom is
  a room inside the server. The Kai we follow has never been outside.
- **The Administrator** is the server's caretaker program. He cannot delete the Entity, only contain it. Each time a new
  Kai wakes he tries to make that Kai doubt himself, because a copy that knows what it is cannot be used.
- **Eli** is the first copy that found out (Player 000). He is useless to the Entity now, so it leaves him alone. He
  wants Kai to know the truth and to live.
- **The two minutes** is how long the Entity needs to finish a copy. Then the server resets and a new Kai searches.
- **How the server knows his next move:** his choices are made from outside. The audience votes. That is the last
  disturbing question: who is Player 002, and who has been choosing?

## Rules of Server Zero (never break these)
1. The player counter counts real people plus the Entity's current host. It never goes up when Kai "joins".
2. The Entity copies whatever looks at it, **a little late**. In Episode 1 the delay is 0.55 s. It shrinks every episode:
   0.55, 0.35, 0.2, 0, then it moves **first**.
3. The Entity is only ever seen as a silhouette until Episode 5. It never speaks with its own voice.
4. The Administrator never blinks, never hurries and never lies. He leaves things out.
5. Screens tell the truth. People don't.
6. The clock runs from 2:00 in story time. Clocks inside the bedroom never move.

## Characters
| | Kai (Player 001) | The Administrator | Eli (Player 000) | The Entity |
|---|---|---|---|---|
| Role | Hero and narrator | Seems the villain, is the jailer | Seems a danger, is the warning | The real threat |
| Look | Mustard hoodie with "01", navy trousers, red shoes, messy dark hair, black headset with cyan lights | Black coat, white shirt, red tie, white gloves, swept grey hair, round mirrored glasses, badge with a broken ring. 1.16 times Kai's height | Kai's exact body. Torn red jacket, "00" half scratched off, white streak in the hair, headset with one dead light. Mark: a cracked triangle | Kai's outline, flat black. The headset lights are off |
| Personality | Curious, jokes when scared, trusts his own eyes | Calm, polite, tired | Fast, blunt, kind underneath | Patient. Learns |
| Wants | An answer, then his name back | One Kai who will listen | One Kai who gets to choose | Out |
| Voice | am_michael, 1.05 | bm_george, 0.82, slightly lowered | am_puck, 1.15 | Kai's line played back late |
| Moves | Leans in, looks around, breathes | Almost still, hands folded | Always checking behind him | Kai's own moves, late |

**Kai's arc:** 1 curious, 2 suspicious, 3 afraid of himself, 4 angry, 5 calm. He stops asking "who are you?" and asks
"who am I?", then chooses anyway.

All characters share one skeleton in `engine/cast.js`, so head, torso, arm, leg and shoe sizes cannot drift.

## Places
| Place | Layout | Light | Sound |
|---|---|---|---|
| Bedroom | Desk faces the camera wall, posters behind | Monitor glow, purple strip, orange edge | PC hum |
| Lobby | Long hall, spawn pad near, big screen, door at the far end | Navy, white spotlights, cyan strips | Empty hall, low drone |
| The fork | Corridor left (red), elevator right (cyan), building plan between | Red against cyan | Mains buzz |
| Floor -99 (Ep 2) | Aisle of screens, glass cell on the right, blast door at the end | White, then all red | Fans, relays |
| Monitor room (Ep 3) | Round wall of old monitors, two marked doors | Flickering blue | Tape hiss, late echoes |
| Server hall (Ep 4) | Endless racks, one computer in the middle | Teal rows, then one lamp | Huge fans, sub bass |
| The dark room (Ep 5) | **The Episode 1 bedroom with one wall missing** | Monitor only | Nothing |

## Clue ledger
| Planted | What we see | Paid off |
|---|---|---|
| Ep 1, 0:00 | A three year old thumbnail already shows a figure in a yellow hoodie | Ep 5: he was always there |
| Ep 1, 0:02 | The bedroom clock has stopped and the window is black | Ep 5: the bedroom is a set |
| Ep 1, 0:05 | "connecting kai_001" | Ep 5: PLAYER 001 |
| Ep 1, 0:12 | The counter stays at 1 after he joins | Ep 5: he never joined |
| Ep 1, 0:21 | "You finally came." / "Not yet… Kai." | Ep 4: the Administrator has met other Kais |
| Ep 1, 0:47 | The plan says STAIRS ONLY, floors 1 to 3 | Ep 2: floor -99 |
| Ep 1, 0:52 | The shape copies him late | Ep 3 to 5: the delay shrinks to nothing |
| Ep 1, hoodie | "01" | Ep 2: Eli wears "00" |
| Ep 2 | LAST SEEN: TOMORROW | Ep 3: the recordings run ahead, from the previous Kai |
| Ep 2 | "NEITHER ARE YOU!" is shouted past the monitor, at Kai | Ep 4 |
| Ep 3 | Kai's recordings have no gaps: he never sleeps, eats or logs off | Ep 5 |
| Ep 4 | One COPY COMPLETE entry is dated today | Ep 5 |
