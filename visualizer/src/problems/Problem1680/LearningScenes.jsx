import { getLearningSteps } from './learningSteps'

export { getLearningSteps }

const cell = (tone) => ({
  minWidth: 22, textAlign: 'center', fontFamily: 'monospace', padding: '3px 4px', borderRadius: 6,
  border: '1px solid var(--border)',
  background: tone === 'current' ? 'var(--primary)' : tone === 'done' ? 'var(--surface2)' : 'var(--surface)',
  color: tone === 'current' ? 'var(--on-primary, #fff)' : 'var(--text)',
})

// The tape: one block per number written so far, with its bits in order. The current number is highlighted.
function Tape({ step }) {
  const i = step?.snapshot?.i
  if (!i) return null
  return <div className="guided-learning__pieces" aria-label="Binary tape so far" style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
    {Array.from({ length: i }, (_, k) => k + 1).map(v => <span key={v} className="guided-learning__piece"
      data-tone={v === i ? 'current' : 'done'} title={`${v} = ${v.toString(2)}`} style={cell(v === i ? 'current' : 'done')}>{v.toString(2)}</span>)}
  </div>
}

// The width counter as cells. The current number's bits are right-aligned, so a power of two lights a new leftmost cell.
function WidthCells({ step }) {
  const { i, width, bits } = step?.snapshot ?? {}
  if (!width) return null
  const padded = bits ? bits.padStart(width, '0') : ''
  return <div aria-label="Width in bits" style={{ display: 'flex', gap: 3, alignItems: 'center', flexWrap: 'wrap', margin: '6px 0' }}>
    <span>width {width}:</span>
    {Array.from({ length: width }, (_, k) => {
      const ch = padded[k]
      const fresh = k === 0 && bits && (i & (i - 1)) === 0
      return <span key={k} style={cell(fresh ? 'current' : ch === '1' ? 'done' : 'idle')}>{ch ?? ''}</span>
    })}
  </div>
}

// The running result, with the shift and add described in one line that matches the code.
function ResultLine({ step }) {
  const snap = step?.snapshot
  if (!snap) return null
  const { i, width, result } = snap
  return <p style={{ fontFamily: 'monospace', margin: '6px 0' }}>
    result = {result}{i ? `, after shifting by ${width} and adding ${i}` : ''}
  </p>
}

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  return <>
    {beats.map((b, k) => <div key={k}>
      <p>{b.narration}</p>
      <Tape step={b.step} />
      <WidthCells step={b.step} />
      <ResultLine step={b.step} />
    </div>)}
  </>
}
