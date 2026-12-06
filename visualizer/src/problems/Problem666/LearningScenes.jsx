// Scene renderer for the guided story. Every beat is one real frame from the trace in algorithm.js.
import { buildTrace, parseInput } from './algorithm.js'

const DEFAULT_INPUT = '["113","215","221"]'

const TITLES = {
  start: 'Index the nodes',
  visit: 'Walk down',
  leaf: 'Add a leaf',
  back: 'Backtrack',
  done: 'Total',
}

// Narration is written per phase from the fields of each frame, so every sentence matches the state shown.
function narrate(frame, count) {
  switch (frame.phase) {
    case 'start':
      return `Store the ${count} nodes by depth and position. Nothing has been added yet, so the total is 0.`
    case 'visit':
      return `Enter ${frame.path[0]}. Extending the number from its parent gives ${frame.value}.`
    case 'leaf':
      return `${frame.path[0]} has no children, so ${frame.value} is a complete root-to-leaf number. The total is now ${frame.total}.`
    case 'back':
      return `Return from the leaf at ${frame.path[0]} to its parent, which then checks its other child.`
    case 'done':
      return `Every branch has ended at a leaf. The answer is ${frame.result}.`
    default:
      return frame.message ?? ''
  }
}

// Returns one beat per trace frame, in trace order. The run is the output of buildTrace.
export function getLearningSteps({ scene, run } = {}) {
  if (!scene) return []
  const trace = run?.frames ? run : buildTrace(parseInput(DEFAULT_INPUT))
  const count = trace.input.length
  return trace.frames.map(frame => ({
    title: TITLES[frame.phase] ?? scene.title,
    narration: narrate(frame, count),
    frame,
  }))
}

export default function LearningScenes({ scene, beat, run }) {
  const beats = getLearningSteps({ scene, run })
  const current = beat ?? beats[0]
  const frame = current?.frame
  return <>
    <p>{current?.narration}</p>
    {frame && <p>Total so far: <code>{frame.total}</code>{frame.path?.length ? <> · Node: <code>{frame.path[0]}</code></> : null}</p>}
    {frame?.leaves?.length > 0 && <table className="guided-table">
      <thead><tr><th>Leaf number</th></tr></thead>
      <tbody>{frame.leaves.map((value, i) => <tr key={i}><td>{value}</td></tr>)}</tbody>
    </table>}
  </>
}
