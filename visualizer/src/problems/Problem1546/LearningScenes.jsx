// Scenes for the guided story. Every picture is drawn from the same trace the walkthrough uses.
import { buildTrace } from './algorithm.js'
import { edgeExamples, IMPLEMENTATION_IDS, getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, marginRight: 6 }

function NumberRow({ nums, target }) {
  return <div aria-label="Example numbers" style={{ display: 'grid', gap: 6 }}>
    <div style={{ display: 'flex', gap: 6 }}>{nums.map((v, i) => <span key={i} style={chip}>{v}</span>)}</div>
    <small style={{ color: 'var(--text-dim)' }}>Target {target}</small>
  </div>
}

function Snapshot({ step }) {
  const { prefix, count, seen } = step.snapshot
  return <div aria-label="Trace state" style={{ display: 'grid', gap: 6 }}>
    <p>Prefix sum: <strong>{prefix}</strong> · Subarrays taken: <strong>{count}</strong></p>
    <p>Remembered prefixes: {seen.map(v => <code key={v} style={{ marginRight: 6 }}>{v}</code>)}</p>
  </div>
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id
  if (IMPLEMENTATION_IDS.includes(id)) {
    return beat?.step ? <Snapshot step={beat.step} /> : <p>This phase does not run for the current input.</p>
  }
  if (edgeExamples[id]) {
    const example = edgeExamples[id]
    const result = buildTrace(example).result
    return <div style={{ display: 'grid', gap: 8 }}>
      <NumberRow nums={example.nums} target={example.target} />
      <output aria-label="Example answer">Answer: {result}</output>
    </div>
  }
  return <div style={{ display: 'grid', gap: 8 }}>
    <NumberRow nums={run.input.nums} target={run.input.target} />
  </div>
}
