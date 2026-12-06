// Guided-story scenes for the 24 Game. Each scene is one stage of the pair-combining search.
// Beats are taken from the frames of the run passed in (algorithm.js buildTrace), so every
// narration line is tied to a real frame: the starting pool, each pair combination, each
// single-value check against 24, and the final answer.

// No storyGuide.json exists for this problem, so scene ids are defined here and follow the
// phases the trace reports: start, combine, check, done.
const SCENES = [
  { id: 'line-3-start', phase: 'start', title: 'Lay out the four cards as a pool' },
  { id: 'line-13-combine', phase: 'combine', title: 'Merge two numbers into one' },
  { id: 'line-4-check', phase: 'check', title: 'Compare the last number with 24' },
  { id: 'line-18-done', phase: 'done', title: 'Report whether any path reached 24' },
]

const SCENE_BY_ID = Object.fromEntries(SCENES.map(scene => [scene.id, scene]))
const SCENE_BY_PHASE = Object.fromEntries(SCENES.map(scene => [scene.phase, scene]))

// Narration for each scene, written for this visualizer.
export const SCENE_TEXT = {
  'line-3-start': 'The search keeps a pool of numbers. It begins with the four cards, and every move shrinks the pool by one, so at most three moves lead to a single value.',
  'line-13-combine': 'An ordered pair is taken out of the pool and one operator joins them; the result goes back in. Order matters for subtraction and division, so both orders are tried, and division by zero is skipped.',
  'line-4-check': 'With a single number left, the branch is judged. A tiny tolerance absorbs rounding from division. A miss sends the search back to try the next pair or operator.',
  'line-18-done': 'The first success stops every level of the recursion at once. If no branch ever succeeds, all pairs and operators have been exhausted and the answer is false.',
}

// Limits the list for the combine scene, which can contain hundreds of frames.
const MAX_LISTED = 40

function resolveScene(scene) {
  if (!scene) return null
  return SCENE_BY_ID[scene.id] ?? SCENE_BY_PHASE[scene.phase] ?? SCENE_BY_PHASE[scene.id] ?? null
}

// Returns one beat for every run frame that belongs to the scene's stage.
export function getLearningSteps({ scene, run }) {
  const info = resolveScene(scene)
  if (!info || !run || !Array.isArray(run.frames)) return []
  const title = scene?.title ?? info.title
  return run.frames
    .filter(frame => frame.phase === info.phase)
    .map(frame => ({ title, narration: `${SCENE_TEXT[info.id]} ${frame.message ?? ''}`.trim(), frame }))
}

function poolText(pool) {
  return (pool ?? []).map(v => Number(Number(v).toFixed(3))).join(', ')
}

export default function LearningScenes({ scene, run }) {
  const info = resolveScene(scene)
  if (!info) return <p>{scene?.title}</p>
  if (!run) return <p>No valid input.</p>
  const steps = getLearningSteps({ scene, run })
  if (!steps.length) return <p>This stage does not run for the current input.</p>
  const shown = steps.slice(0, MAX_LISTED)
  return <>
    <p>{SCENE_TEXT[info.id]}</p>
    <ol>
      {shown.map((step, index) => {
        const f = step.frame
        return <li key={index}>
          <p>{f.message}</p>
          <p><em>Pool at depth {f.depth}: [{poolText(f.pool)}]</em></p>
          {f.phase === 'combine' && f.combine && <p><code>{f.combine}</code></p>}
          {f.phase === 'check' && f.combine && <p>Path: <code>{f.combine}</code> {f.found ? '(reaches 24)' : '(misses 24)'}</p>}
          {f.phase === 'done' && <p><strong>Answer: {f.result ? 'true' : 'false'}</strong></p>}
        </li>
      })}
    </ol>
    {steps.length > shown.length && <p>{steps.length - shown.length} more frames of this stage follow in the run.</p>}
  </>
}

export { SCENES as LINE_SCENES }
