# Guided migration tracker

`tracker.csv` lists every problem folder (4,089) with its guided status:

| status | meaning | count |
|---|---|---|
| `new` | uses the new 8-stage pipeline (`GuidedProblemWorkspace`) | 16 |
| `old` | uses the older walkthrough (`withProblemStory`, `storyGuide.json`, `StepModeWorkspace`) | 2,016 |
| `none` | no guided walkthrough yet | 2,057 |

## Order of work

1. **Migrate `none` first.** These have no guided version, so they go straight to the new pipeline. Work through them in folder order, in batches.
2. **Then migrate `old` to `new`.** Each keeps its narration and visuals; the old scenes are ported into the new stage visuals.
3. **Later:** a full-mode view that hides the stage bar and plays the narration on its own, so the user only presses play and sees the visual that matches each line.

Status is derived from each folder's `index.jsx`. Re-generate the CSV after each batch rather than editing it by hand.
