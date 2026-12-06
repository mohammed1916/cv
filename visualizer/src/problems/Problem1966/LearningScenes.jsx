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
    const { i, leftMax = [], rightMin = [], phase, ok = null } = beat.step
    const n = nums.length
    // Only cells the sweep has already written are shown, so the table grows with the trace.
    const leftShown = phase === 'prefix' ? i : n - 1
    const rightShown = phase === 'suffix' ? i : 0
    const cell = (hot, extra = {}) => ({ textAlign: 'center', padding: '4px 8px', border: '1px solid var(--border)', background: hot ? 'color-mix(in srgb, var(--primary) 28%, var(--surface2))' : 'var(--surface2)', ...extra })
    const rowLabel = { textAlign: 'right', padding: '4px 8px', color: 'var(--text-dim)' }
    return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
      <table aria-label="Sweep for the current step" style={{ borderCollapse: 'collapse' }}>
        <tbody>
          <tr><th style={rowLabel}>value</th>{nums.map((v, j) => <td key={j} style={cell(j === i, { fontFamily: 'monospace' })}>{v}</td>)}</tr>
          <tr><th style={rowLabel}>max to left</th>{nums.map((_, j) => <td key={j} style={cell(phase === 'prefix' && j === i)}>{phase === 'check' || (phase === 'prefix' && j <= leftShown) || (phase === 'suffix' && j > 0) || j === 0 ? show(leftMax[j]) : ''}</td>)}</tr>
          <tr><th style={rowLabel}>min to right</th>{nums.map((_, j) => <td key={j} style={cell(phase === 'suffix' && j === i)}>{phase === 'check' || (phase === 'suffix' && j >= i) || (phase === 'prefix' && j === n - 1) ? show(rightMin[j]) : ''}</td>)}</tr>
          {phase === 'check' && <tr><th style={rowLabel}>guaranteed</th>{nums.map((_, j) => <td key={j} style={cell(j === i)}>{ok?.[j] === undefined || ok[j] === null ? '' : ok[j] ? 'yes' : 'no'}</td>)}</tr>}
        </tbody>
      </table>
      {phase === 'check' && i >= 0 && <small aria-label="Sides of the highlighted value">
        {`${nums[i]}: max to left ${show(leftMax[i])} must be below it, min to right ${show(rightMin[i])} must be above it.`}
      </small>}
    </div>
  }
  return <p>{beat?.narration ?? ''}</p>
}
