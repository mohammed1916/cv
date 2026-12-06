// Guided-story scenes for Problem 281. Each scene replays one operation of the code from the same run
// the walkthrough uses. The picture reuses ZigzagIteratorScene, driven by the frame for that operation.
import ZigzagIteratorScene from './ZigzagIteratorScene';

// One scene per code operation. The phase names the trace frames the scene replays.
export const learningScenes = [
  {
    id: 'ctor-queue', title: 'Queue the vectors', phase: 'init', line: 3,
    text: 'The constructor puts each non-empty vector into the queue once, with its cursor at 0. Empty vectors never enter the queue.',
  },
  {
    id: 'has-next', title: 'hasNext checks the queue', phase: 'check', line: 5,
    text: 'hasNext only looks at the queue. If the queue holds an entry, another value is waiting, so the loop continues.',
  },
  {
    id: 'next-take', title: 'next takes the front', phase: 'take', line: 7,
    text: 'next removes the front entry, which is a vector and the cursor into it. Taking from the front is what makes the vectors take turns.',
  },
  {
    id: 'next-requeue', title: 'Requeue or drop', phase: 'requeue', line: 8,
    text: 'If the cursor moved on and is still inside its vector, the entry goes to the back of the queue. If the vector is used up, nothing is pushed back.',
  },
  {
    id: 'next-return', title: 'Return the value', phase: 'emit', line: 9,
    text: 'next returns the value at the cursor it took. That value is the answer for this call, and it joins the returned list.',
  },
  {
    id: 'done', title: 'Queue empty', phase: 'done', line: 5,
    text: 'The queue is empty, so hasNext is false. Every value of both vectors has been returned in zigzag order.',
  },
]

export function getLearningSteps({ scene, run }) {
  const spec = learningScenes.find(item => item.id === scene.id)
  if (!spec || !run) return []
  const frames = run.frames.filter(frame => frame.phase === spec.phase)
  if (!frames.length) return [{ title: spec.title, narration: spec.text }]
  return frames.map(frame => ({ title: spec.title, narration: `${spec.text} ${frame.why}`, frame }))
}

function Comparison({ compare }) {
  if (!compare) return null
  return <p aria-label="Comparison">
    {compare.left.label} <output>{compare.left.value}</output> {compare.op} {compare.right.label} <output>{compare.right.value}</output>.
    {' '}{compare.verdict}
  </p>
}

export default function LearningScenes({ scene, beat, run }) {
  const spec = learningScenes.find(item => item.id === scene.id)
  const frame = beat?.frame ?? run?.frames.find(item => item.phase === spec?.phase)
  if (!spec || !frame) return <p>This step does not run for the current input.</p>
  return <div className="zz-learning">
    <p>{spec.text}</p>
    <ZigzagIteratorScene run={run} step={frame} />
    <Comparison compare={frame.compare} />
    <p><small>Code line {spec.line}</small></p>
  </div>
}
