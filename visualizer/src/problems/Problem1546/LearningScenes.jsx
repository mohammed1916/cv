// Scenes for the guided story. Every picture is drawn from the same trace the walkthrough uses.
import { buildTrace } from './algorithm.js'
import { edgeExamples, IMPLEMENTATION_IDS, getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, marginRight: 6 }
const cell = { minWidth: 40, textAlign: 'center', border: '1px solid var(--border)', borderRadius: 4, padding: 4, fontFamily: 'monospace' }

function NumberRow({ nums, target }) {
  return <div aria-label="Example numbers" style={{ display: 'grid', gap: 6 }}>
    <div style={{ display: 'flex', gap: 6 }}>{nums.map((v, i) => <span key={i} style={chip}>{v}</span>)}</div>
    <small style={{ color: 'var(--text-dim)' }}>Target {target}</small>
  </div>
}

// Cells for each number, with the running prefix sum under it. The window of the current
// candidate subarray (after the last cut) is shaded, so overlap with a taken subarray is visible.
function Strip({ nums, step }) {
  const { index, lastCut, need, matched } = step.snapshot
  let running = 0
  const prefixes = nums.map(v => (running += v))
  return <div aria-label="Number cells" style={{ display: 'grid', gap: 6 }}>
    <div style={{ display: 'flex', gap: 6 }}>
      {nums.map((v, i) => {
        const inWindow = i > lastCut && i <= index
        const current = i === index
        return <div key={i} style={{ ...cell, background: inWindow ? 'var(--surface2)' : 'transparent', borderWidth: current ? 2 : 1 }}>
          <div>{v}</div>
          <small style={{ color: i <= index ? 'var(--text)' : 'var(--text-dim)' }}>P {prefixes[i]}</small>
        </div>
      })}
    </div>
    {need !== undefined && <small>Current prefix minus target: <strong>{need}</strong>{matched !== undefined && (matched ? ' (remembered, so a subarray closes here)' : ' (not remembered, so no subarray ends here)')}</small>}
  </div>
}

function Snapshot({ step, nums }) {
  const { prefix, count, seen, need, matched } = step.snapshot
  return <div aria-label="Trace state" style={{ display: 'grid', gap: 6 }}>
    {nums && <Strip nums={nums} step={step} />}
    <p>Prefix sum: <strong>{prefix}</strong> · Subarrays taken: <strong>{count}</strong></p>
    <p aria-label="Remembered prefixes">Remembered prefixes: {seen.map(v => <code key={v} style={{ marginRight: 6, fontWeight: matched && v === need ? 700 : 400, outline: matched && v === need ? '1px solid var(--text)' : 'none' }}>{v}</code>)}</p>
  </div>
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id
  if (IMPLEMENTATION_IDS.includes(id)) {
    return beat?.step ? <Snapshot step={beat.step} nums={run?.input?.nums} /> : <p>This phase does not run for the current input.</p>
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
