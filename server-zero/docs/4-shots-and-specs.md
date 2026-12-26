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

## Planned shots, Episodes 2 to 5 (common parts; the branch openings are in the scripts)
| Ep | Shots in order |
|---|---|
| 2 | Aisle reveal (wide). Dolly between screens. Push to LAST SEEN: TOMORROW, hold. Kai's eyes (extreme close-up). Whip pan to the glass. Eli's palms (close). Administrator on a monitor. Red wide, door falling. Locked frame for the choice |
| 3 | Slow orbit in the round room. Push to each monitor in turn. Kai's back, seen on the third monitor. Eli steps out of the dark (low angle). Doors left and right (pan). Hand near the handle (close). The other door opens (static) |
| 4 | Vertical crane over the racks. Tracking between racks. The giant face, blinking with him. Administrator over the shoulder. Black for two seconds. Push to the single computer. Two buttons (extreme close-up). Hard cut |
| 5 | Hand or shape (close). Hall coming apart (wide). Glasses off (close, hold). Wall lifts (wide, slow). Bedroom rebuilt from Ep 1's first frame. Slow orbit. The turn to camera (static) |

## Camera rules
Curious: slow moves. Discovery: a push, then hold. Fear: tighter lens and at most 0.035 units of handheld drift. Surprise:
a cut, never a shake. Kai looks and moves away from the camera toward the far end in every lobby and fork wide, so
left and right never swap.

## Animation rules
Legs use two-bone inverse kinematics from distance walked, so planted feet don't slide on a straight path. Walking is
about 2 steps a second, step length 0.4. Everyone breathes, shifts weight and blinks, except the Administrator, who is
almost still and never blinks. Mouths follow the word timings. The head leads a turn and the chest follows at about a quarter.

## Captions
One word at a time, Poppins ExtraBold, white, thick black outline, centre at 67% of the height (y 1286), no animation.
Times come from the voice model's own durations. Long words shrink to 860 px wide.

## Sound
All synthesised in `engine/audio.py`; nothing to license. Voice is ducked under by music and beds. Target -14 LUFS, true
peak under -1 dB. Planned silences in Ep 1: before the lights (16.5), on the name "Kai" (26.2), after he vanishes (31.0),
and as the shape is first seen (51.0). Dialogue echoes like a hall; narration is close and dry.

## Output
1080 x 1920, 50 fps, H.264, 65.00 s. `python engine/voice.py ep1`, `python engine/audio.py ep1`, `bash engine/build.sh ep1`.
