// Guided-story scenes for 633. Every beat is taken from a frame of the real trace in algorithm.js,
// so the pictures always show the pointers and sum that the solver actually produced.

const PHASE_OF_SCENE = {
  start: 'start',
  inspect: 'inspect',
  update: 'update',
  done: 'done',
  'impl-start': 'start',
  'impl-inspect': 'inspect',
  'impl-update': 'update',
  'impl-done': 'done',
}

const NARRATION = {
  start: 'Place one pointer on the smallest square, 0, and the other on the largest square that does not pass the target. Every candidate pair lies between them.',
  inspect: 'Add the two squares under the pointers and compare the total with the target. The comparison decides which pointer has to move.',
  update: 'A total below the target needs a bigger left square, so the left pointer steps up. A total above it needs a smaller right square, so the right pointer steps down.',
  done: 'The search ends either with a matching total or when the pointers cross. Both outcomes come from the frames of this run.',
}

const SCENE_NARRATION = {
  'input-output': 'The input is one integer c. The output is true when c can be written as a squared plus b squared for whole numbers a and b, including zero.',
}

// Renders the two pointers as squares, with the running total against the target.
function Pointers({ frame }) {
  const { left, right, c, sum } = frame
  const hasSum = sum !== null && sum !== undefined
  return <>
    <div role="img" aria-label="Pointers on squares" style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <div style={{ padding: '6px 12px', fontFamily: 'monospace', border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)' }}>
        <div>left: {left}² = {left * left}</div>
      </div>
      <div style={{ padding: '6px 12px', fontFamily: 'monospace', border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)' }}>
        <div>right: {right}² = {right * right}</div>
      </div>
    </div>
    <p role="status">{hasSum ? `${left}² + ${right}² = ${sum} against target ${c}` : `Target c = ${c}`}</p>
  </>
}

// Picks the frames for one scene. Phase scenes use the matching frames; other scenes show the first frame.
export function getLearningSteps({ scene, run }) {
  if (!run || !Array.isArray(run.frames) || run.frames.length === 0) return []
  const phase = PHASE_OF_SCENE[scene.id]
  if (!phase) {
    const narration = SCENE_NARRATION[scene.id]
    return narration ? [{ title: scene.title, narration, frame: run.frames[0] }] : []
  }
  return run.frames
    .filter(frame => frame.phase === phase)
    .map(frame => ({ title: scene.title, narration: `${NARRATION[phase]} ${frame.message}`, frame }))
}

export default function LearningScenes({ scene, beat, run: sceneRun }) {
  const run = beat?.run ?? sceneRun
  if (!run) return <p>Enter valid input to see this scene.</p>
  const frame = beat?.frame ?? run.frames?.[0]
  if (!frame) return <p role="status">Nothing to show for this step.</p>
  const phase = PHASE_OF_SCENE[scene.id]
  if (!phase) return <p role="status">{SCENE_NARRATION[scene.id] ?? beat?.narration ?? 'Nothing to show for this step.'}</p>
  if (phase === 'done') {
    return <>
      <p role="status">{frame.result ? `${frame.c} = ${frame.left}² + ${frame.right}²` : `${frame.c} is not a sum of two squares.`}</p>
      <Pointers frame={frame} />
    </>
  }
  return <>
    <Pointers frame={frame} />
    {frame.compare && <p>{frame.compare.verdict}</p>}
    <p role="status">{beat?.narration ?? frame.message}</p>
  </>
}
