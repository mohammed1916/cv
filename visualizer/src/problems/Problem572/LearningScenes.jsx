// Guided story scenes for Subtree of Another Tree. Every beat comes from the real trace in algorithm.js,
// so the pictures always match the frames the solver produced.
import { buildTrace, parseInput } from './algorithm.js'
import SubtreeScene from './SubtreeScene'

// Small original example, used only when no run is supplied.
const SAMPLE_INPUT = JSON.stringify({ root: [5, 3, 8, 2, 4, null, 9, 3, 4], sub: [3, 2, 4] })

// Scene id -> the trace phases it covers, in trace order.
const SCENE_PHASES = {
  start: ['init'],
  check: ['check'],
  match: ['match'],
  mismatch: ['mismatch'],
  empty: ['empty'],
  result: ['done'],
}

// Original narration for each phase. The frame's own message is appended so the text names the actual values.
const PHASE_REASON = {
  init: 'The search begins at the root of the main tree, and every node will be tried in turn.',
  check: 'Each node is a possible starting point. The whole subtree there must match, not just the value at the top.',
  match: 'The two trees agree at every position, so this node is the answer and the search can stop.',
  mismatch: 'The shapes or values differ somewhere below this node, so it is not the answer. The search continues into its children.',
  empty: 'A missing child cannot match subRoot, because subRoot has at least one node.',
  done: 'The result is true if any node matched, and false if every node was tried without a match.',
}

export function getLearningSteps({ scene, run } = {}) {
  if (!scene) return []
  const source = run ?? buildTrace(parseInput(SAMPLE_INPUT))
  const frames = source.frames ?? []
  const phases = SCENE_PHASES[scene.id]
  const chosen = phases ? frames.filter(frame => phases.includes(frame.phase)) : frames
  if (!chosen.length) return [{ title: scene.title, narration: 'This part of the trace does not occur for this input.', frame: null }]
  return chosen.map(frame => ({
    title: scene.title,
    narration: `${PHASE_REASON[frame.phase] ?? frame.why ?? ''} ${frame.message ?? ''}`.trim(),
    frame,
  }))
}

function CompareRow({ compare }) {
  return <table className="guided-table" aria-label="Value comparison">
    <tbody>
      <tr><th>{compare.left.label}</th><td><code>{compare.left.value}</code></td></tr>
      <tr><th>{compare.right.label}</th><td><code>{compare.right.value}</code> <span aria-label="comparison result">{compare.op}</span></td></tr>
      <tr><th>Verdict</th><td>{compare.verdict}</td></tr>
    </tbody>
  </table>
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame ?? beat?.step
  const narration = beat?.narration ?? getLearningSteps({ scene, run })[0]?.narration
  const sceneRun = run ?? buildTrace(parseInput(SAMPLE_INPUT))
  return <>
    <p>{narration}</p>
    {frame && <div style={{ height: 320, overflow: 'auto' }}>
      <SubtreeScene run={sceneRun} step={frame} />
    </div>}
    {frame?.compare && <CompareRow compare={frame.compare} />}
    {frame?.why && <p>{frame.why}</p>}
  </>
}
