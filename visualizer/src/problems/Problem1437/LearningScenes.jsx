import IndexedSequence from '../../components/shared/IndexedSequence'
import { EDGE_CASES, IMPLEMENTATION_KINDS, edgeRun, getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

// The array with every one marked. When a gap is shown, the previous one and the current one are named.
function ArrayView({ nums, active = -1, last = null, label }) {
  const roleAt = i => (last !== null && i === last ? 'last 1' : '')
  return <IndexedSequence label={label} length={nums.length} active={active} valueAt={i => nums[i]} roleAt={roleAt} />
}

function EdgeView({ sceneId }) {
  const edge = EDGE_CASES[sceneId]
  const trace = edgeRun(sceneId)
  return <div style={{ display: 'grid', gap: 8 }}>
    <ArrayView nums={edge.input.nums} label={`Example with k = ${edge.input.k}`} />
    <p style={{ color: 'var(--text)' }}>The solver returns <strong>{String(trace.result)}</strong> for this input.</p>
  </div>
}

function ImplementationView({ beat, run }) {
  const kinds = IMPLEMENTATION_KINDS[beat?.scene?.id ?? ''] ?? []
  const step = beat?.step ?? null
  if (!step) return <p style={{ color: 'var(--text-dim)' }}>This operation is not needed for the current input.</p>
  const { index, last, gap } = step.snapshot
  return <div style={{ display: 'grid', gap: 8 }}>
    <ArrayView nums={run.input.nums} active={index ?? -1} last={last} label={`Positions (k = ${run.input.k})`} />
    <p style={{ color: 'var(--text)' }}>
      {gap !== null && gap !== undefined ? `Zeros between the neighbours: ${gap}.` : (last !== null ? `Latest 1 so far: position ${last}.` : 'No 1 remembered yet.')}
    </p>
    {kinds.length > 0 && <small style={{ color: 'var(--text-dim)' }}>Frame kind: {step.kind}</small>}
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  if (EDGE_CASES[id]) return <EdgeView sceneId={id} />
  if (IMPLEMENTATION_KINDS[id]) return <ImplementationView beat={{ ...beat, scene }} run={run} />
  if (!run) return null
  return <div style={{ display: 'grid', gap: 8 }}>
    <ArrayView nums={run.input.nums} label={`Current input (k = ${run.input.k})`} />
    {id === 'input-output' && <p style={{ color: 'var(--text)' }}>Result for this input: <strong>{String(run.result)}</strong></p>}
  </div>
}
