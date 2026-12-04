// Scenes for the guided story. Edge-case scenes show their authored example; implementation scenes show the trace step.
export { getLearningSteps } from './learningSteps.js'

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' }
const current = { ...chip, border: '2px solid var(--text)', background: 'color-mix(in srgb, var(--primary) 28%, transparent)' }

// The array as a row of values, each with its position. The highlighted value is the one under study.
function ValueRow({ nums, highlight = null }) {
  return <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Array values">
    {nums.map((v, i) => <span key={i} style={i === highlight ? current : chip}>
      <small style={{ color: 'var(--text-dim)' }}>{i}: </small>{v}
    </span>)}
  </div>
}

const show = v => (Number.isFinite(v) ? String(v) : v < 0 ? '-∞' : '∞')

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const nums = run?.input?.nums ?? []

  if (id === 'input-output') return <>
    <p>Input: a JSON array of distinct integers. Output: how many values are guaranteed.</p>
    <ValueRow nums={nums} />
  </>
  if (id === 'expected-answer') return <output aria-label="Expected answer">{`Guaranteed count: ${run?.result ?? ''}`}</output>
  if (beat?.nums) return <>
    <ValueRow nums={beat.nums} />
    <output aria-label="Answer for this example">{`Guaranteed count: ${beat.result}`}</output>
  </>
  if (beat?.step) {
    const { i, leftMax = [], rightMin = [], phase } = beat.step
    const showSummary = phase === 'check' && i >= 0
    return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
      <ValueRow nums={nums} highlight={i >= 0 ? i : null} />
      {showSummary && <small aria-label="Sides of the highlighted value">
        {`max to left ${show(leftMax[i])} · min to right ${show(rightMin[i])}`}
      </small>}
    </div>
  }
  return <p>{beat?.narration ?? ''}</p>
}
