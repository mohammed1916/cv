// Scenes for the guided story. Every picture is drawn from the trace frames of the run the walkthrough uses,
// or from an authored sample tree for the edge scenes. The tree picture is the same one the normal view draws.
import FindModeInBSTScene from './FindModeInBSTScene'
import { buildTrace, parseInput } from './algorithm.js'

// Stage layout for the guided tutorial. The shared wiring reads these ids.
export const GUIDED_STAGES = [
  { id: 'problem', label: 'Problem', title: 'Understand the problem', scenes: ['input-output', 'expected-answer'] },
  { id: 'requirements', label: 'Requirements', title: 'Understand the requirements', scenes: ['req-in-order', 'edge-single-node', 'edge-all-tied', 'edge-repeat-branch'] },
  { id: 'intuition', label: 'Intuition', title: 'Develop intuition', scenes: ['intuition-equal-adjacent'] },
  { id: 'selection', label: 'Selection', title: 'Select an approach', scenes: ['chosen-strategy'] },
  { id: 'implementation', label: 'Implement', title: 'Build the solution', scenes: ['impl-start', 'impl-descend', 'impl-count', 'impl-raise', 'impl-finish'] },
]

// Authored sample trees for the edge scenes, written as level-order arrays. None of them is taken from a problem statement.
export const EDGE_EXAMPLES = {
  'edge-single-node': { label: 'One node', tree: '[3]' },
  'edge-all-tied': { label: 'Every value appears once', tree: '[2,1,3]' },
  'edge-repeat-branch': { label: 'Repeats on both branches', tree: '[4,2,6,2,null,6,null]' },
}

// Implementation scenes show the trace frames that match one phase of the algorithm.
export const IMPLEMENTATION_PHASES = {
  'impl-start': 'init',
  'impl-descend': 'traverse',
  'impl-count': 'count',
  'impl-raise': 'max_update',
  'impl-finish': 'done',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is a binary search tree written level by level, with null for a missing child. The output lists every value that occurs most often, in increasing order.',
  'expected-answer': 'For the tree in this workspace, the answer is every value whose count reaches the final maximum. Values that fall short are left out.',
  'req-in-order': 'Walking the tree in order visits its values from smallest to largest. Each value is counted at the moment it is visited, so the count never has to go back to the tree.',
  'edge-single-node': 'A single node is the only value, so it is the only mode with a count of 1.',
  'edge-all-tied': 'When every value appears once, every value is a mode. The maximum stays at 1 and nothing is dropped.',
  'edge-repeat-branch': 'The same value can appear on both sides of the root. Its count adds up across the branches, and two values can reach the same count, so both are returned.',
  'intuition-equal-adjacent': 'Equal values sit next to each other in the in-order sequence. A run of equal values can therefore be counted in one pass, and the running maximum never needs the whole tree again.',
  'chosen-strategy': 'Use one in-order walk with a count map and a running maximum. Every node is visited once, so the work grows linearly with the number of nodes.',
}

// Each scene returns one beat per matching trace frame, so the walkthrough can step through the run.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = IMPLEMENTATION_PHASES[scene.id]
  if (phase) {
    return run.frames.filter(frame => frame.phase === phase).map(frame => ({ title: scene.title, narration: frame.why, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

// The values in the order the walk visited them, each with the count it had at that moment.
function VisitTrail({ run }) {
  const visits = run.frames.filter(frame => frame.phase === 'count')
  if (!visits.length) return <p><em>no values are visited</em></p>
  return <ol aria-label="Values in visiting order" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', listStyle: 'none', padding: 0, margin: '8px 0' }}>
    {visits.map((frame, index) => <li key={index} style={{ fontFamily: 'monospace', padding: '4px 8px', border: '1px solid var(--border)', borderRadius: 6 }}>
      {frame.val} <small>count {frame.count[frame.val]}</small>
    </li>)}
  </ol>
}

// Sample run for an edge scene, drawn at its final frame so the answer is visible.
function EdgeExample({ id }) {
  const example = EDGE_EXAMPLES[id]
  if (!example) return null
  const sample = buildTrace(parseInput(example.tree))
  const last = sample.frames[sample.frames.length - 1]
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong>: tree <code>{example.tree}</code></p>
    <FindModeInBSTScene run={sample} step={last} />
    <p>Modes for this example: <output>[{sample.result.join(', ')}]</output></p>
  </section>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_PHASES[id]) {
    const frames = run.frames.filter(frame => frame.phase === IMPLEMENTATION_PHASES[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <FindModeInBSTScene run={run} step={frame} />
      <p>{frame.message}</p>
    </li>)}</ol>
  }

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <FindModeInBSTScene run={run} step={run.frames[run.frames.length - 1]} />
    <p>Modes for the current input: <output>[{run.result.join(', ')}]</output></p>
  </>

  if (id === 'req-in-order' || id === 'intuition-equal-adjacent') return <>
    <p>{SCENE_TEXT[id]}</p>
    <VisitTrail run={run} />
  </>

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample id={id} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
