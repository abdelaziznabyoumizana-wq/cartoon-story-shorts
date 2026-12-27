# SERVER ZERO: story, character and continuity bible

## The truth (known to us; the audience gets it in pieces until Episode 5)
- Three years ago a player called Kai deleted his account. Server Zero kept a recording of him.
- Something inside the server (**the Entity**) learned to copy people from recordings. A copy can carry it out of the
  server only if the copy **believes it is real**.
- So it builds Kai again and again: a bedroom, a computer, a search result, a memory of clicking JOIN. The bedroom is
  a room inside the server. The Kai we follow has never been outside.
- **The Administrator** is the server's caretaker program. He cannot delete the Entity, only contain it. Each time a new
  Kai wakes he tries to make that Kai doubt himself, because a copy that knows what it is cannot be used.
- **The swap**, between Episodes 1 and 2: at the bottom of the stairs the elevator opens in front of him. He looks at the
  shape, so it copies him, like a mirror. **The copy steps out. He is shut inside.** Kai arrives and follows the copy.
- **Meanwhile the real one** stands in the sealed elevator, hands folded. He can speak through the screens (Ep 3).
- **The copy** hides the screen and starts the purge because Kai must not learn what he is. It cannot leave the server as
  the Administrator, who is a program and was never a player.
- **Eli** is the first copy that found out (Player 000). The real Administrator kept him asleep behind glass, safe,
  until the copy's arrival woke him. His warnings make each Kai doubt, and the Entity cannot take a Kai who doubts.
- **The two minutes** is how long the Entity needs to finish a copy. Then the server resets and a new Kai searches.
- **How the server knows his next move:** his choices are made from outside. The audience votes. That is the last
  disturbing question: who is Player 002, and who has been choosing?

## What each episode reveals
| Ep | New fact | What Kai believes |
|---|---|---|
| 2 | The account was deleted, "they created you", the Administrator is a copy | Someone is lying to him |
| 3 | The real Administrator is on the screens. A recording runs ahead of Kai | "Someone made an avatar. I'm the one holding the mouse." |
| 4 | Everyone was copied. There were many Kais. His moves come from outside | The excuse fails: "Then who am I?" |
| 5 | The bedroom is a set. Why it needs a believer. The audience chose | He was created here, and he is calm |

## Rules of Server Zero (never break these)
1. The player counter counts real people plus the Entity's current host. It never goes up when Kai "joins".
2. The Entity copies whatever looks at it, **a little late**. The delay shrinks: 0.55 s in Ep 1, 0.2 in Ep 3, 0 in Ep 4.
   In Ep 5 it moves **first**. No delay is shown in Ep 2.
3. The Entity is only seen as a silhouette or as a copy of someone. It never speaks with its own voice. It takes Kai's
   full look only in Ep 5.
4. The real Administrator never blinks, never hurries, never shouts and never lies. He leaves things out.
   **His copy lies, shouts and hurries.** That is how you tell them apart, with the badge.
5. Screens tell the truth. People may not.
6. The clock runs from 2:00 in story time. Clocks inside the bedroom never move.
7. Nobody says the name "Eli" before Ep 5, and no caption shows it. Until then he is "the prisoner" or PLAYER 000.

## Characters
| | Kai (Player 001) | The Administrator | Eli (Player 000) | The Entity |
|---|---|---|---|---|
| Role | Hero and narrator | Seems the villain, is the jailer | Seems a danger, is the warning | The real threat |
| Look | Mustard hoodie with "01", navy trousers, red shoes, messy dark hair, black headset with cyan lights | Black coat, white shirt, red tie, white gloves, swept grey hair, round mirrored glasses, badge with a broken ring. 1.16 times Kai's height | Kai's exact body, paler. Longer messy dark hair with a white streak, torn open red jacket, pale grey shirt with a half scratched-off "00", headset with one dead light. Bright teal eyes with dark rings, a scar through one eyebrow, a plaster on the cheek | Kai's outline, flat black, headset lights off. In Ep 2 and 3: the Administrator |
| Personality | Curious, jokes when scared, trusts his own eyes | Calm, polite, tired | Fast, blunt, kind underneath | Patient. Learns |
| Wants | An answer, then his name back | One Kai who will listen | One Kai who gets to choose | Out |
| Voice | am_michael, 1.05 | bm_george, 0.82, slightly lowered | am_puck, 1.15 | Kai's line played back late. As the Administrator: bm_george, 0.95, up to 1.2 when it shouts |
| Moves | Leans in, looks around, breathes | Almost still, hands folded | Always checking behind him | Kai's own moves, late |

**The badge is a clue. Do not "fix" it.**
| | Seen in | Badge, when he faces the camera |
|---|---|---|
| Real Administrator | Ep 1, Ep 3 (screens), Ep 4, Ep 5 | **Right** side of the picture (his left chest), as built in `engine/cast.js` |
| Copy | All of Ep 2, Ep 3 behind the shutter | **Left** side of the picture (his right chest). The mark itself is mirrored too |

**Kai's arc:** 1 curious, 2 suspicious, 3 in denial, 4 angry, 5 calm. He stops asking "who are you?" and asks
"who am I?", then chooses anyway.

All characters share one skeleton in `engine/cast.js`, so head, torso, arm, leg and shoe sizes cannot drift.

## Places
| Place | Layout | Light | Sound |
|---|---|---|---|
| Bedroom | Desk faces the camera wall, posters behind | Monitor glow, purple strip, orange edge | PC hum |
| Lobby | Long hall, spawn pad near, big screen, door at the far end | Navy, white spotlights, cyan strips | Empty hall, low drone |
| The fork | Corridor left (red), elevator right (cyan), building plan between | Red against cyan | Mains buzz |
| Laboratory, floor -99 (Ep 2) | One room: glass cell on camera-left, big wall monitor in the middle, release panel beside the cell | White, then all red | Fans, relays, alarm |
| Monitor room (Ep 3) | Round wall of old monitors, two marked doors, a shutter with a window behind Kai | Flickering blue | Tape hiss, late echoes |
| Server hall (Ep 4) | Endless racks, one computer in the middle | Teal rows, then one lamp | Huge fans, sub bass |
| The dark room (Ep 5) | **The Episode 1 bedroom with one wall missing** | Monitor only | Nothing |

## Clue ledger
| Planted | What we see | Paid off |
|---|---|---|
| Ep 1, 0:00 | A three year old thumbnail already shows a figure in a yellow hoodie | Ep 5: he was always there |
| Ep 1, 0:02 | The bedroom clock has stopped and the window is black | Ep 5: the bedroom is a set |
| Ep 1, 0:05 | "connecting kai_001" | Ep 5: PLAYER 001 |
| Ep 1, 0:12 | The counter stays at 1 after he joins | Ep 5: he never joined |
| Ep 1, 0:21 | "You finally came." / "Not yet… Kai." He is calm, badge on the right of the picture | Ep 2: the copy is neither. Ep 4: he has met other Kais |
| Ep 1, 0:41 | The Administrator's glowing footprints | Ep 3 (B): they end at the elevator. Ep 4: old, faint ones cross the hall |
| Ep 1, 0:47 | The plan says STAIRS ONLY, floors 1 to 3 | Ep 2: floor -99 |
| Ep 1, 0:52 | The shape copies him late | Ep 3 to 5: the delay shrinks to nothing |
| Ep 1, hoodie | "01" | Ep 2: the prisoner wears "00" |
| Ep 2, all | **The Administrator's badge is on the other side**, and he shouts and lies | Ep 2, 0:59: COPY DETECTED. Ep 3, 0:43: both badges in one shot |
| Ep 2, 0:00 | "He's already replaced someone!" | Ep 3: the someone was the real Administrator |
| Ep 2, 0:20 | The recording: Kai's avatar in this laboratory, 3 YEARS AGO | Ep 4: he was copied here |
| Ep 2, 0:23 | "I remember when they created you." | Ep 3: Kai thinks it means an avatar. Ep 5: it meant him |
| Ep 2, 0:35 | "He's just a copy." It is true, and it could be about Kai | Ep 4 |
| Ep 2, 0:52 | "I'm the reason you're still alive." | Ep 5: doubt is what protects Kai |
| Ep 3, 0:19 | Kai's record: 1,095 DAYS, 0 GAPS. He never sleeps, eats or logs off | Ep 5 |
| Ep 3, 0:27 | The third monitor runs ahead of him | Ep 4: an earlier Kai made the same moves |
| Ep 4, 0:20 | One COPY COMPLETE entry is dated today | Ep 5 |
| Ep 4, 0:20 | Beside kai_001, small: INPUT: OUTSIDE | Ep 5: the audience chose |
