---
name: roblox
description: Use when someone wants a short blocky toy-avatar 3D clip in the style of Roblox (not affiliated with it), or gives a one-line chaos idea such as "the floor is lava", "zombies at the sleepover" or "a tornado in the classroom" to turn into a looping 6 second vertical animation.
---

# roblox: Blocky avatars in a bright toy world

Makes a 6 second looping vertical animation from one line, like "The floor turns to lava during a test". If the
request is vague, pick the most visual version of it and go; don't ask questions first.

**Start from `reference/example.html`** (in this skill's folder): a finished, working three.js r128 clip in this style.
Read it before writing. Reuse its helpers (`rbox`, `tex`, `avatar`, `face`, `word`, `fit`, `pinned`, `seek`), and build
a new room, event and jokes for the person's idea. Reuse its lava classroom only if that is what they asked for.

## The look

- three.js, a perspective camera (fov about 44) from a high three-quarter angle above the front of the room, with a
  slow push-in for the whole clip. The avatars face the camera. The room is a stage set: a back wall and one side
  wall, open at the top and front. The floor and back wall run past the edges of the frame, so no bare background
  shows beside the floor.
- Bright warm daylight: a hemisphere light (cream sky, tan ground, about 0.55), one warm key light from the upper left
  casting soft shadows (`PCFSoftShadowMap`, a 2048 map, about 0.5), a weak fill from the right (about 0.15). If pale
  surfaces turn flat yellow or white, lower the lights. The background colour is the wall colour. A light CSS filter on
  the canvas (`saturate(1.12) contrast(1.07)`) gives the toy pop.
- Everything is smooth rounded plastic: `MeshStandardMaterial`, metalness 0, roughness about 0.4 for skin, clothes
  and toys, about 0.8 for walls. Almost every object is a rounded box with a small corner radius. Cache one material
  per colour.
- **The avatars are the cue that makes it read as this style.** About 1.4 units tall: a big rounded-box head (0.46 x
  0.42 x 0.40, nearly a third of the height), a box torso (0.44 x 0.47 x 0.24), arms as two boxes (a shirt sleeve
  over a skin forearm) hinged at the shoulder, legs 0.51 long as two boxes (trousers with a shoe block at the bottom)
  hinged at the hip. No elbows, no knees, no fingers. Each joint is a group, so a pose is just rotations. Hair is
  blocks and balls on top of the head: a cap with a brim, a beanie with a pompom, a bun, pigtails, curls, a messy
  fringe. Shirts get a flat print on the front (a number, a heart, a star, "A+").
- **Faces must be visible from the high camera.** Tilt heads back about 0.2 rad (0.4 for someone low in the event), and
  keep brims and fringes short and above the brows.
- Faces are canvas textures (about 256 x 232, transparent) on a plane on the front of the head, swapped per beat:
  happy (black oval eyes with a white glint, an open smile with a row of teeth and a pink tongue, pink blush), shock
  (big white eyes with a dark outline and small pupils, high curved brows, an open O mouth), scream, focus (eyes down,
  tongue poking out), and "oof" (X eyes). Glasses can be drawn on the same texture.
- Saturated toy colours: red #d8262e, pink #ff5fb0, green #2fbf5a, blue #3b8cff, yellow #ffc928, purple #8e5cf0, on
  cream walls (#f7e8c8) with a teal band (#3fa9b8) and white trim, warm wood (#f0c47e).
- A rich room, never empty: ten or more kinds of prop, each built from rounded blocks (for a classroom: rows of desks
  with chairs in rainbow colours, a green chalkboard with chalky words on a canvas texture, rainbow bunting triangles
  along the walls, a wall clock with a ticking red second hand, windows with a sunny sky texture, a bookshelf of
  coloured books, a globe, posters, backpacks, pencil cups). Leave the ceiling out: it would block the camera.
- **The event is one thing that travels through the room.**
  - A spreading surface (lava, flood, slime, ice) is a big plane with a `ShaderMaterial`. For lava, the fragment
    shader draws an animated Voronoi crust (dark red cells, orange in between, glowing yellow cracks along the cell
    edges, a few round orange blobs; search 5 x 5 neighbour cells, since 3 x 3 leaves seams) and the vertex shader
    lifts a glowing crest at the moving front, with a slow ripple behind it. Floor tiles just ahead of the front glow
    orange before it arrives. Instanced bubbles swell and pop on it and small embers rise. The glow comes from the
    bright cracks, additive glow sprites and a few orange point lights that switch on and follow the front, while the
    hemisphere's ground colour turns orange.
  - A crowd or object (zombies, a tornado) is modelled in the same blocky style and enters through a door, a window
    or the open edge of the set.
  - An invisible change (no gravity) is a line sweeping through the room: things lift off as it passes them.
- **The text on top** (a 1080 x 1920 2D canvas over the WebGL canvas, `ui-rounded, "Arial Rounded MT Bold",
  system-ui, sans-serif` at weight 900):
  - One huge word that names the event ("LAVA"): white capitals up to about 200 px, a thick black outline (a stroked
    copy behind, about 30 px), and a soft dark copy a little lower as a shadow, centred at y 1170 to 1280 so the
    outline stays above y 1400. Measure the outlined word and shrink the type until it fits x 100 to 980. It fades in
    while scaling from 0.88 to 1 over 0.1 s and then holds still.
  - One to three small reaction words ("oof", "MY TEST!"): white with a black outline, about 90 px, tilted a few
    degrees, each pinned just above a character's head by projecting the head's world position to the screen every
    frame, kept inside x 100 to 980 and y 300 to 1400. Give them to characters who stand well apart on screen, so the
    words never touch each other or cover a face.

## Any idea

- Use the place the idea names ("the floor is lava at a wedding", "zombies at the sleepover", "the gym loses its
  gravity"), filled with its real props in blocky form, and 3 to 6 avatars doing the normal thing there (sitting,
  dancing, shopping).
- The event starts at the far end of the room and travels toward the camera, so the change reads over time. Write its
  position as one function `frontZ(t)` with an inverse `arrival(z)`, and take every character's reaction time from
  `arrival`. Never type a reaction time.
- Escapes are physical: a character crouches, hops in an arc onto the nearest raised thing (a desk, a table, a
  shelf), lands with a small squash and throws both arms up. Loose things (papers, cake, shopping) fly up to the
  sides, clear of the faces, and flutter down.
- If the event isn't on the floor, change the escape to suit it: hide under a table, hang on to a pole, or drift up in
  a slow arc.
- Give it a joke: one character ignores it all and keeps doing the normal thing (the nerd still writing his test,
  standing on his desk), and one character gets the "oof" (caught by the event, X eyes; in lava he bobs up to the
  chest, unhurt).
- The big word is the event in one word, eight letters at most (LAVA, ZOMBIES, TORNADO, FLOOD).
- The avatars are your own generic designs. Never a real game's characters, logo, menus or health bars, and never the
  word "Roblox" in the clip or its title.

## The story (6 s)

These are the usual beats. The times for characters are what `arrival` gives when the front crosses the room in this
window; they are not numbers to type in.

- **0.0 to 0.4:** the calm room, everyone doing the normal thing, and the first sign of the event at the far end (the
  floor tiles by the back wall glowing orange).
- **0.4 to 1.6:** the event comes toward the camera. Each character reacts as it reaches them, papers fly. The big word
  fades in from 0.5 to 0.6. The faller sits in the back row, so he is first: he lands on the edge of his desk,
  windmills his arms for about 0.2 s, slips off and splashes about 0.25 s later (a ring and a burst of drops), and
  "oof" appears over him once he bobs up.
- **1.6 to 3.0:** everyone balancing above it, arms wobbling, shocked faces; the joke character still at it; the
  second reaction word appears by the one who lost something (about 1.8).
- **3.0 to 6.0:** it keeps living: bubbles and embers, papers drifting down, the clock ticking, small wobbles, the
  push-in still going.

At 6.0 it jumps straight back to the calm room and starts again. That jump is the only cut.

## Rules

- **Format:** a 9:16 stage, 1080 x 1920, scaled to fit the window with no cropping. 6 seconds, then it loops. No
  freeze, no fade to black. The camera never shakes.
- **Safe area:** every word and the key action stay inside x 100 to 980 and y 300 to 1400, so nothing is hidden when
  the clip is posted as a vertical video. The big word sits low over the floor, never over a face. Scenery runs to the
  edges.
- **It has to make physical sense.** People move by walking, hopping or being carried by the event, and end up on a
  surface or in the event. Joints only rotate: nothing comes apart. Nothing teleports or appears from nowhere, and
  things float only when the event makes them.
- **Something moves in every frame.**
- **Readable small:** big shapes, high contrast, few words. It should still read as a thumbnail about 190 px wide.
- **No springy pop-ins.** Text eases or fades in. Only physical things can land.
- **Every frame is a pure function of time.** Drive everything from one clock `t` in seconds, with no state carried
  from frame to frame. Use a seeded random number generator, only while building the scene; never `Math.random()`, and
  no CSS transitions or animations.
- **`window.DURATION = 6` and `window.seek(t)`**, so the file can be rendered frame by frame to an MP4 later. `seek`
  stops autoplay, wraps `t` into 0 to 6 and draws that frame before it returns. The page autoplays until `seek` is
  called; Restart plays from 0 again.
- **Numbers on screen are true:** sums add up, and a rough number says "about".
- **No real brand names or logos.** Real place names are fine.
- **No long dashes in on-screen text.** Words are spelled exactly as the person wrote them.

## three.js r128

- Load `https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js` with a plain script tag, and nothing else
  from the network; everything is on the global `THREE`. No import map, no add-ons.
- Not in that file: `RoundedBoxGeometry`, `CapsuleGeometry`, `EffectComposer` and every pass (so no bloom),
  `RoomEnvironment`, `mergeVertices`.
- Make rounded boxes with the example's `rbox(w, h, d, r)`, which rounds a subdivided `BoxGeometry` to the exact size
  with smooth normals. Don't use a bevelled `ExtrudeGeometry`: the bevel makes the box bigger than asked and its
  corners are shaded in facets.
- Colour: leave the renderer's output encoding at its default and don't set encodings on canvas textures, so hex
  colours come out as typed. `colorSpace` and `colorspace_fragment` don't exist in r128.
- Lights use the old units: hemisphere and directional lights add up to about 1.2 in total, and point lights are about
  1 to 3 with a distance and decay 1 to 2. Numbers copied from newer three.js code are about 3 times too bright.
- `renderer.setPixelRatio(1)`, `renderer.setSize(1080, 1920, false)`, then scale the stage to the window with CSS.
- Set `frustumCulled = false` on instanced meshes and on planes a vertex shader moves.

## Check before you answer

If you can run a browser, call `seek(t)` for 0, 0.5, 1, 1.5, 3.5 and 5.9, take a screenshot of each and look at them.
Otherwise work through the same times in the code. Fix anything that fails:

- 0.5 s is the opening, with the event only just arriving; at 1.5 s the change is happening; at 3.5 s the payoff is
  there and still moving. The three look clearly different.
- Every face can be seen, and no word covers a face or another word.
- Nothing runs off the stage and no bare background shows beside the floor.
- There are no console errors.

## Output

- One self-contained HTML file, shown as an artifact so it plays right in the chat (with no artifact tool, save the
  file and give its path). A small Restart button in a corner is the only UI.
- After the file, one short line: what to say to change it (slower, bigger, a new colour, a different payoff).
