import { buildTrace } from './algorithm'
import { EDGE_INPUTS, IMPLEMENTATION_PHASES, SCENE_TEXT, getLearningSteps } from './learningSteps'

export { getLearningSteps }

const Chip = ({ label, tone }) => <span className="guided-learning__piece" data-tone={tone}>{label}</span>

// Requirement scenes: the fixed edge input, its sorted sums, and the window that is added.
function EdgeView({ id }) {
  const edge = EDGE_INPUTS[id]
  const trace = buildTrace(edge)
  const sorted = trace.frames.find(frame => frame.phase === 'sort').snapshot.sums
  return <>
    <p>Input values: {edge.nums.join(', ')}. Ranks {edge.left} to {edge.right} are added.</p>
    <div className="guided-learning__pieces" aria-label="Sorted sums">
      {sorted.map((value, i) => <Chip key={i} label={`rank ${i + 1}: ${value}`}
        tone={i + 1 >= edge.left && i + 1 <= edge.right ? 'kept' : 'skipped'} />)}
    </div>
    <output aria-label="Answer">Answer: {trace.result}</output>
  </>
}

// Implementation scenes: the sums this operation has produced so far, taken from the trace frame.
function OperationView({ phase, run, beat }) {
  const frame = beat?.step ?? run.frames.filter(f => f.phase === phase).at(-1)
  const sums = frame?.snapshot?.sums ?? []
  const rank = frame?.snapshot?.rank
  return <>
    <p role="status">{frame?.message ?? 'Nothing to show for this step.'}</p>
    <div className="guided-learning__pieces" aria-label="Sums list">
      {sums.map((value, i) => <Chip key={i} label={`${value}`} tone={i + 1 === rank ? 'current' : undefined} />)}
    </div>
  </>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  if (IMPLEMENTATION_PHASES[id]) return <OperationView phase={IMPLEMENTATION_PHASES[id]} run={run} beat={beat} />
  if (EDGE_INPUTS[id]) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeView id={id} />
  </>
  if (id === 'input-output' || id === 'expected-order') return <>
    <p>{SCENE_TEXT[id]}</p>
    <p>This visualizer's input: {run.input.nums.join(', ')} with ranks {run.input.left} to {run.input.right}.</p>
  </>
  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
