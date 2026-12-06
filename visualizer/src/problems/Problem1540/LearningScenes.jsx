// Scenes for the guided story. Each picture is drawn from the trace frame that the narration describes.
import { getLearningSteps, edgeExamples } from './learningSteps'
import { buildTrace, parseInput } from './algorithm'

export { getLearningSteps }

const LETTER_STYLE = (active, dim) => ({
  minWidth: 28, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
  border: '1px solid var(--border)', fontWeight: active ? 700 : 400, opacity: dim ? 0.5 : 1,
  background: active ? 'var(--primary)' : 'var(--surface)', color: active ? 'var(--on-primary, #fff)' : 'var(--text)',
})

// Two rows of letters with a pointer under position i. Positions that already match are dimmed.
function Strings({ s, t, at }) {
  return <div aria-label="Strings s and t" style={{ display: 'grid', gridTemplateColumns: 'auto repeat(' + Math.max(s.length, 1) + ', auto)', gap: 4, margin: '8px 0', alignItems: 'center' }}>
    <span>s</span>{[...s].map((c, i) => <span key={'s' + i} style={LETTER_STYLE(i === at, s[i] === t[i])}>{c}</span>)}
    <span>t</span>{[...t].map((c, i) => <span key={'t' + i} style={LETTER_STYLE(i === at, s[i] === t[i])}>{c}</span>)}
    <span aria-hidden="true" />{[...s].map((_, i) => <span key={'p' + i} style={{ textAlign: 'center', fontFamily: 'monospace' }}>{i === at ? '^ i' : ''}</span>)}
  </div>
}

// One lane per shift. Each claimed move is a chip; the budget line marks k, and a move above k is flagged.
function Lanes({ counts, k, current }) {
  const shifts = Object.keys(counts).map(Number)
  if (current && !shifts.includes(current.shift)) shifts.push(current.shift)
  if (!shifts.length) return <small aria-label="Move lanes">No shift lanes are in use yet.</small>
  return <div aria-label="Move lanes" style={{ margin: '8px 0' }}>
    {shifts.sort((a, b) => a - b).map(shift => {
      const used = counts[shift] ?? 0
      const pending = current && current.shift === shift && current.move !== null ? current.move : null
      return <div key={shift} style={{ display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap', marginBottom: 4 }}>
        <span style={{ fontFamily: 'monospace', minWidth: 80 }}>shift {shift}</span>
        {Array.from({ length: used }, (_, j) => <span key={j} className="guided-learning__piece" style={{ fontFamily: 'monospace' }}>{shift + 26 * j}</span>)}
        {pending !== null && <span style={{ fontFamily: 'monospace', border: '1px dashed var(--primary)', borderRadius: 6, padding: '2px 6px', color: pending > k ? 'var(--danger, #b00020)' : 'inherit' }}>next: {pending}{pending > k ? ' > k' : ''}</span>}
      </div>
    })}
  </div>
}

function Budget({ k, move }) {
  const max = Math.max(k, move ?? 0, 1)
  const pct = Math.min(100, Math.round(((move ?? 0) / max) * 100))
  return <div aria-label="Budget" style={{ margin: '8px 0' }}>
    <small>Budget k = {k}{move !== null && move !== undefined ? `, current move ${move}` : ''}</small>
    <div style={{ height: 8, background: 'var(--surface2)', borderRadius: 4, overflow: 'hidden' }}>
      <div style={{ width: pct + '%', height: '100%', background: move > k ? 'var(--danger, #b00020)' : 'var(--primary)' }} />
    </div>
  </div>
}

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  const input = run?.input
  const step = beats.find(b => b.step)?.step ?? null
  const snap = step?.snapshot
  const visual = input && (snap || scene.id === 'different-lengths' || scene.id === 'equal-strings')
  const example = edgeExamples[scene.id]
  return <section aria-label={scene.title}>
    {beats.map((beat, index) => <p key={index}>{beat.narration}</p>)}
    {visual && input.s.length === input.t.length && <>
      <Strings s={input.s} t={input.t} at={snap?.i ?? -1} />
      {snap && <>
        <p><small>Shift at i: {snap.shift ?? 'none (position already matches)'}</small></p>
        <Lanes counts={snap.counts ?? {}} k={input.k} current={snap.shift !== null && snap.shift !== undefined ? { shift: snap.shift, move: snap.move } : null} />
        <Budget k={input.k} move={snap.move} />
      </>}
    </>}
    {visual && input.s.length !== input.t.length && <p><small>Lengths {input.s.length} and {input.t.length} differ, so the strings cannot line up.</small></p>}
    {!input && example && <small>Example: {JSON.stringify(example)}</small>}
    {input && <p><small>Input: s = {JSON.stringify(input.s)}, t = {JSON.stringify(input.t)}, k = {input.k}.</small></p>}
  </section>
}
