---
name: game-feel
description: Give game actions weight - attacks, hits, explosions, landings, footsteps, big deaths - using Masahiro Sakurai's methods. Use when writing or changing a player action, combat, a weapon, a landing, a hit reaction, hit stop, impact frames, flashes or screen shake, and whenever someone says a game feels weak, light, floaty, stiff, lifeless or "off", or asks for impact, punch, juice or polish, even if they do not say "game feel" or "weight". Not for balance, level design or frame-rate problems.
---

# Game feel: weight

Nothing in a game has mass. A hammer that subtracts health is correct and still feels like paper.
Players believe in weight when every force has a visible cause and leaves a mark on something. A
longer freeze or a bigger shake does not do that alone: if the target never reacts, it still feels
light.

## 1. Read the action as four beats

Write the current timeline in frames, then find which beat is missing. It is often the third.

| Beat | Question | If it is missing |
|---|---|---|
| Effort | Could you see it coming from the pose alone? | Fast but weightless |
| Contact | Is there one instant when everything agrees? | Mushy |
| Reaction | Does the thing that was hit show it, every time? | Hitting a wall of paper |
| Aftermath | Does the force go somewhere before things settle? | Cut short |

Decide how heavy each thing is compared with the others, and keep that order everywhere. Keep the
game's speeds, reach and damage unless asked: weight can nearly always be added without them. Keep
the character art too. Pose, squash and mark what is there instead of redrawing it.

## 2. Effort

- Change to a clearly different pose on the first frame after the press, so it is responsive, then
  use the rest of the wind-up to load: pull back, lean, crouch, sink. Without a solid wind-up a
  strong attack loses its thud, so faster is not automatically better.
- Move heavy things unevenly: slow to start, fastest just before contact. An even swing looks
  weightless.
- Exaggerate. Small figures lose detail, so a realistic movement looks timid. Use the whole body,
  not only the arm or the barrel.

## 3. Contact

- **Stop** both sides for a few frames, longer for stronger hits. The pose held here must be the
  strongest one.
- **Shake** the drawing, never the real position, the victim more than the attacker. Start large
  and shrink to nothing by the end of the stop. On the ground shake sideways, so feet do not sink.
- **Mark** the exact point of contact, as showy as the hit deserves, without hiding the characters.
- **Flash** with light and dark together. Pure white vanishes on a bright scene, and adding one
  colour evenly flattens the figure.

**Impact frames** are for the decisive moment only: the last blow, the boss breaking, the direct
hit. For two or three frames replace the normal picture with a stark one, such as dark figures on
a pale field with lines from the contact point, then hold the stop. A short slow motion that snaps
back to full speed can follow. One picture, not a strobe: do not alternate full-screen flashes.
If ordinary hits get this too, the decisive one has nothing left.

## 4. Reaction

- Everything that can be hit reacts to every hit, including the ones that do not break it. A boss
  that ignores forty shots and then explodes has no weight until the last one.
- Scale it to the hit and to the target. Light things fly, heavy things rock, dent and settle. A
  heavy target that barely moves still needs a flinch, chips or a mark that stays.
- Make the hurt pose unlike idle, matching where the hit landed.
- Break things into pieces that keep the direction of the blow. Do not just remove them.
- Let the surroundings answer: dust, a dip in the ground, nearby loose things hopping, air pushed
  outward.

## 5. Aftermath

- Hold the finished pose. The follow-through is most of what the player sees, so do not blend
  evenly back to idle. Give control back once the figure looks able to act.
- Send the force somewhere: recoil through the body, a squash on landing, a slide, a slow rise.
- Give a heavy body a second, smaller settle after the first.
- Clear marks and dust quickly, but let one trace last: a crack, a scorch, tracks.

## 6. Keep it believable

- Nothing gains speed without a visible cause. A sudden change of speed in mid-air reads as light.
- A large blast made of a few big, slow shapes looks like a candle close up. Use many smaller,
  rougher, faster pieces, with short lives and staggered starts.
- Screen shake starts strong and dies away. Save it for big things and use different patterns for
  small and large, not one pattern scaled.
- Rise and fall need not match: a quick slowdown at the top and a faster fall give a jump snap.
- Sound: the loudest part comes first with a short tail. Rank volume by how much it matters to the
  player: a defeat, then hits, then special moves, then misses, then landings, then steps.

## 7. Check and hand over

Put the timings and strengths in one table with units. Run old and new on the same inputs and print
both timelines, one row per frame. Check that the first frame after the press changes, every
non-final hit changes the target's drawing, shake ends at zero without moving hit areas, a press
made during a stop is not lost, and the locked speeds and damage are the same.

Then look at real frames of effort, contact and aftermath, small, as the player sees them. If you
cannot tell which is which, exaggerate more.

Numbers show that the effects happen, not that they feel heavy. Say so. List what changed by beat,
name the two or three values worth trying first, and offer a setting to reduce shake and flashes:
some players are made ill by them.

---
Mostly from Masahiro Sakurai's videos, read from automatic captions. `references/sources.md` says
which video backs each rule and which rules are ours.
