// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeCases, answerFor } from './learningSteps.js'
export { getLearningSteps } from './learningSteps.js'

const chip = (active = false) => ({
  fontFamily: 'monospace', padding: '3px 8px', border: active ? '2px solid var(--text)' : '1px solid var(--border)',
  borderRadius: 6, background: active ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : 'var(--surface2)', color: 'var(--text)',
})

// The array with one position highlighted and, optionally, its prefix maxima and suffix minima.
function ValueRow({ values, index = -1, prefixMax, suffixMin }) {
  return <table aria-label="Values" style={{ borderCollapse: 'collapse', fontFamily: 'monospace', color: 'var(--text)' }}>
    <tbody>
      <tr>{values.map((v, i) => <td key={i} style={{ ...chip(i === index), margin: 2 }}>{v}</td>)}</tr>
      {prefixMax && <tr><th style={{ textAlign: 'left', padding: '2px 6px' }}>max left</th>{prefixMax.map((v, i) => <td key={i} style={{ padding: '2px 6px' }}>{v}</td>)}</tr>}
      {suffixMin && <tr><th style={{ textAlign: 'left', padding: '2px 6px' }}>min right</th>{suffixMin.map((v, i) => <td key={i} style={{ padding: '2px 6px' }}>{v}</td>)}</tr>}
    </tbody>
  </table>
}

// The two tests for one interior index, shown as the comparisons the code actually makes.
function Checks({ nums, index, prefixMax, suffixMin }) {
  if (index < 1 || index > nums.length - 2) return null
  const v = nums[index]
  const leftMax = prefixMax[index - 1]
  const rightMin = suffixMin[index + 1]
  const left = nums[index - 1]
  const right = nums[index + 1]
  const globalOk = leftMax < v && v < rightMin
  const localOk = left < v && v < right
  const row = (label, text, ok) => <tr>
    <th style={{ textAlign: 'left', padding: '2px 8px' }}>{label}</th>
    <td style={{ fontFamily: 'monospace', padding: '2px 8px' }}>{text}</td>
    <td style={{ padding: '2px 8px' }}>{ok ? 'pass' : 'fail'}</td>
  </tr>
  return <table aria-label="Tests for this index" style={{ borderCollapse: 'collapse', color: 'var(--text)' }}>
    <tbody>
      {row('global: max left', `${leftMax} < ${v} < ${rightMin} (min right)`, globalOk)}
      {row('neighbours', `${left} < ${v} < ${right}`, localOk)}
    </tbody>
  </table>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  if (beat?.step) {
    const { snapshot, message } = beat.step
    const { nums, index, prefixMax, suffixMin, beauty } = snapshot
    return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
      <ValueRow values={nums} index={index} prefixMax={prefixMax} suffixMin={suffixMin} />
      {index >= 0 && <Checks nums={nums} index={index} prefixMax={prefixMax} suffixMin={suffixMin} />}
      {beauty !== null && beauty !== undefined && index >= 0 && <output aria-label="Beauty for this index">{`Beauty of index ${index}: ${beauty}`}</output>}
      <p><strong>{message}</strong></p>
    </div>
  }
  if (id === 'input-output') return <>
    <p>Input: whole numbers from 1 to 100, given as a JSON array. Output: one number.</p>
    {run && <ValueRow values={run.input} />}
  </>
  if (id === 'expected-answer') return <>
    <p>The answer for the current input:</p>
    <output aria-label="Expected answer">{run ? `Sum of beauty: ${run.result}` : ''}</output>
  </>
  const edge = edgeCases.find(c => c.id === id)
  if (edge) return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <ValueRow values={edge.input} />
    <output aria-label="Answer for this example">{`Sum of beauty: ${answerFor(edge.input)}`}</output>
  </div>
  return null
}
