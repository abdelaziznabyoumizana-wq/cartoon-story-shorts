# Shot lists and production specs

## Episode 1 shot list (as built in ep1/scene.js)
| Time | Shot | Camera and why |
|---|---|---|
| 0.0 | Search result: deleted, yet 1 playing | Push in on the impossible fact |
| 2.3 | Kai lit by the screen | Close-up, leans in: curiosity |
| 3.6 | "1 PLAYING", cursor to JOIN | Tight push, decision |
| 5.2 | SERVER AVAILABLE | Rapid push in, hold |
| 6.4 | The lobby | Wide crane down: he is tiny |
| 11.6 | Kai and the counter | Slow orbit until the 1 stands beside him |
| 16.6 | Lights come on one by one | Behind Kai, narrowing to the far end |
| 20.0 | "You finally came." | Low angle on the Administrator |
| 22.2 | "Do I know you?" | Kai, eye level |
| 24.3 | "Not yet… Kai." | Long lens, then a push into the glasses |
| 27.8 | Kai's reaction | Tight, light handheld: fear |
| 30.2 | Flicker, gone | Same angle, held: only one thing changes |
| 33.0 | The door draws itself | Slow dolly |
| 36.0 | YOU HAVE TWO MINUTES, 2:00 | Rapid push, then hold |
| 39.6 | Toward the door | POV with footsteps |
| 41.9 | Glowing footprints | Low tracking shot |
| 45.8 | Corridor, then elevator | Whip pan between the two choices |
| 49.0 | The doors open | Slow dolly to the shape |
| 51.6 | He moves, it moves | Over the shoulder, 0.55 s delay |
| 53.7 | Kai sees it | Close-up |
| 55.1 | Two routes, A and B | Symmetrical wide, slow push, freeze at 62.3 |

## Episode 2 shot list (from ep2/timeline.md, which has the exact cues)
| Time | Shot | Camera and why |
|---|---|---|
| 0.0 | Eli slams the glass, cracks it | Extreme close-up, then a sudden pull back at 1.3: danger first |
| 2.05 | The Administrator, right behind Kai | Whip pan right |
| 4.1 | Kai turns, then his face | Looming two-shot, push in at 5.6 |
| 7.0 | Cell, Kai, Administrator | Three-way shot: who stands where |
| 9.4 | Eli points, Administrator answers | Through the glass, close-up at 11.0, over the shoulder at 13.9 |
| 15.6 | ACCOUNT STATUS: DELETED | Close on the monitor, push on Kai at 16.5 |
| 17.0 | The recording, 3 YEARS AGO | Slow push, Kai's eyes at 21.7 |
| 23.2 | Eli, quiet, then the shout | Through the glass, hard cut at 25.1 |
| 28.0 | Red, three locks | Wide |
| 31.0 | CONTAINMENT PURGE, 00:20 at 28.0, 00:17 here | Fast push |
| 33.5 | Fists on the glass | Eli's point of view |
| 35.4 | "Leave him." Kai looks at both | Close, calm in red light |
| 39.4 | Kai decides | Tight, heartbeat |
| 43.6 | Kai runs | Tracking shot |
| 45.9 | The button | Extreme close-up, slam at 46.1 |
| 46.6 | The glass lifts, Kai catches Eli | Side view, slow motion 47.9 to 49.5 |
| 49.5 | The three quiet lines | Close two-shot, alarm dead |
| 53.2 | From behind the still Administrator: Kai and Eli on the floor | Wide, he watches |
| 54.1 | Eli looks past Kai, whispers | Over the shoulder, extreme close-up at 55.9 |
| 57.9 | Kai turns, COPY DETECTED | Locked camera from 59.0 |
| 61.3 | Black, then WHO SHOULD I TRUST? | Cards at 62.1 and 62.5 |

**The badge in Episode 2 is on the left of the picture when he faces the camera, in every shot.** It is a clue, not a
mistake. Mirror his badge only, never the finished frame. His footprints do not glow.

## Planned shots, Episodes 3 to 5 (common parts; the branch openings are in the scripts)
| Ep | Shots in order |
|---|---|
| 3 | Slow orbit in the round room. Push to each monitor in turn. Kai's back, seen on the third monitor. Eli steps out of the dark (low angle), NAME: UNKNOWN beside him. The shutter window with the copy, one wall of screens with the real one, both badges in one frame (static, 2 s). Doors left and right (pan). Hand near the handle (close). The other door opens (static) |
| 4 | Vertical crane over the racks, INPUT: OUTSIDE readable for 1 s. Tracking between racks. The giant face, blinking with him. Administrator (screen on A, over the shoulder on B). Black for two seconds. Open elevator (A only), push to the single computer. Two buttons (extreme close-up). Hard cut |
| 5 | Hand or shape (close). Hall coming apart (wide). Glasses off (close, hold). Wall lifts (wide, slow). Kai sees his room (close). Bedroom rebuilt from Ep 1's first frame. The four choices on the monitor (push). Slow orbit. The turn to camera (static) |

## Camera rules
Curious: slow moves. Discovery: a push, then hold. Fear: tighter lens and at most 0.035 units of handheld drift. Surprise:
a cut, never a shake. Kai looks and moves away from the camera toward the far end in every lobby and fork wide, so
left and right never swap.

## Animation rules
Legs use two-bone inverse kinematics from distance walked, so planted feet don't slide on a straight path. Walking is
about 2 steps a second, step length 0.4. Everyone breathes, shifts weight and blinks, except the Administrator, who is
almost still and never blinks. His copy never blinks either, but it hurries. Mouths follow the word timings. The head leads a turn and the chest follows at about a quarter.

## Captions
One word at a time, Poppins ExtraBold, white, thick black outline, centre at 67% of the height (y 1286), no animation.
Times come from the voice model's own durations. Long words shrink to 860 px wide.

## Sound
All synthesised in `engine/audio.py`; nothing to license. Voice is ducked under by music and beds. Target -14 LUFS, true
peak under -1 dB. Planned silences in Ep 1: before the lights (16.5), on the name "Kai" (26.2), after he vanishes (31.0),
and as the shape is first seen (51.0). Dialogue echoes like a hall; narration is close and dry.

## Output
1080 x 1920, 50 fps, H.264, 65.00 s. `python engine/voice.py ep1`, `python engine/audio.py ep1`, `bash engine/build.sh ep1`.
