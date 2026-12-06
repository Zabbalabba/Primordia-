# Primordia: branching paths and save points

Dec 3, 2026 · @Gabriel

## Summary

Proposal: turn the single path to a colony into three energy branches (light, sulfur, eating) that carry through every stage. Players can switch branches, but switching costs time and leaves traces. A hard checkpoint at the start of each stage lets anyone replay from there in another direction they have unlocked.

This is a rough direction for discussion, not a spec. Nothing here is built yet.

## Where the game is now

Today every run ends at the same place, a colony of 4. The three starts (Sunlit Shallows, Hydrothermal Vents, Frigid Waters) already lean toward light, sulfur and absorbing, and AI species prove each one can live alone.

1. Simple cell: pili, absorbing, and photosynthesis or sulfur, depending on the start.
2. Endosymbiosis: an oxygen-breathing bacterium becomes a mitochondrion; a cyanobacterium can become a chloroplast.
3. Complex cell: bacterial pili and rotary flagella are lost; transporters stay; cilia, pseudopods, engulfing and eyes open up.
4. Colony: adhesion proteins keep daughters together; a colony of 4 ends the stage.

The weak spot is step 3. It acts as a reset, so most of what a lineage built as a bacterium stops mattering, and the three starts converge.

## Principle: momentum, not locks

Every choice should still matter in later stages. Two failure modes sit on either side:

- **Free switching (Spore's problem):** earlier stages shrink to a label and a small bonus, so they stop feeling important.
- **Hard forks:** one early choice locks a player in for hours, and regret means starting over.

The middle way is momentum: a lineage can change direction, but it takes time, costs strength, and its history stays visible. Real evolution works the same way. Lineages do switch strategies, slowly and with leftovers; the malaria parasite still carries a vestigial chloroplast from photosynthetic ancestors.

## The three branches

&#91;embedded content: three branches across four stages\]

Read each row left to right: what a lineage builds in one stage sets up its options in the next. Only the first column exists in the game today; the light row's chloroplast also exists, but nothing yet ties it to a light start.

## Switching rules

Switching is allowed, but three rules keep it meaningful:

1. **It costs time.** Moving to a new branch takes several divisions of investment, during which the lineage is weak at both the old and the new strategy.
2. **The past leaves traces.** A lineage keeps a lasting perk or quirk from each branch it has passed through, such as a former vent lineage staying more heat-tolerant.
3. **Specialising narrows the door.** Early on, switching is cheap; the deeper a lineage goes into one branch, the more a switch costs. A few doors close for real: a lineage that drops its chloroplast needs another lucky symbiosis to regain one.

### Hybrids

Investing in two or three branches is allowed. A hybrid runs each energy source less well and pays upkeep for all of them, but survives when one source fails: night, leaving the vents, or scarce food. The game already gives parts diminishing returns, so spreading DNA across branches works today; what is new is a threshold system on top.

DNA spent in a branch counts as that branch's depth, and abilities come in two tiers:

| Branch | Specialist ability (needs deep investment) | Shared ability (just unlocking the branch) |
| --- | --- | --- |
| Light | Bloom: fast division in strong light | Storage granules bank energy for the night |
| Sulfur | Live right on the vent, immune to its toxins | Heat tolerance |
| Eating | Engulf prey close to your own size | Chemoreceptors steer toward food |

The abilities are examples, and the depth thresholds are still open. A colony's role follows the lineage's deepest branch (option A in the comments); a hybrid with no clear leader would get a generalist colony.

## Save points

A hard checkpoint is written once at the start of each stage and never overwritten by the autosave. From any checkpoint, a player can start a new run in any branch that lineage has unlocked, so experimenting never costs the main run.

| Checkpoint | Taken when | Replay can change |
| --- | --- | --- |
| Cell stage | The first cell appears, after the opening | Start habitat and branch (light, sulfur, eating) |
| Complex cell | The division that accepts the mitochondrion | Which partner to keep: mitochondrion only, plus chloroplast, or plus sulfur symbiont |
| Colony | The first division with adhesion | Colony role: plant-like, vent-bound or hunter |
| Next stage | The stage after the colony begins | Whatever that stage's first fork turns out to be |

Notes for building it:

- The regular autosave (every 20 seconds, at divisions, on tab close) stays as it is; checkpoints sit beside it.
- A replay starts a separate lineage, so the main run's save is untouched.
- Each checkpoint is a full snapshot like today's save (about 28 KB gzipped in the save test), so three or four per lineage fit in localStorage and the claude.ai save.
- Adding checkpoints changes the save format, so `SAVE_VERSION` in `js/save.js` goes up.

## Rough build order

1. Balance the current stage first, so each of the three starts can reach a colony on its own (measured with `simtest` across several seeds).
2. Make the complex-cell jump keep the lineage's branch: a light lineage leans toward a chloroplast, a sulfur lineage gets a sulfur-bacteria symbiont option, an eating lineage gets cheaper engulfing.
3. Add lasting traces and the switching cost.
4. Add checkpoints and replay.
5. Give colonies a role based on their branch.

## Open questions for Zabbalabba

- [ ] Is a branching path the direction you want, or should the game stay one path with variations?
- [ ] What is the next stage after the colony?
- [ ] Should replay from a checkpoint be free, or unlocked by reaching that stage first?
- [ ] Is a sulfur symbiont at the complex-cell stage a good fit for the vent start?
