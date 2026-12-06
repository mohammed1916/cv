// Scenes for the guided story. Every picture is drawn from the frame the walkthrough is showing.
import { buildTrace, parseInput } from './algorithm'

const SAMPLE = { s: 'abcxabc', words: ['abc', 'xab'] }

// One step per trace frame, so the walkthrough and the picture always name the same moment.
export function getLearningSteps(input = SAMPLE) {
  const { frames } = buildTrace(parseInput(typeof input === 'string' ? input : JSON.stringify(input)))
  return frames.map((frame, index) => ({ id: `s${index}`, phase: frame.phase, activeLine: frame.activeLine, message: frame.message, why: frame.why }))
}

const CHAR = {
  base: { display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 22, fontFamily: 'monospace', fontWeight: 700, borderRadius: 4, border: '1px solid var(--border)', padding: '2px 4px', color: 'var(--text)', background: 'var(--surface)' },
  window: { background: '#e0f2fe', color: '#0f172a' },
  word: { background: '#fbbf24', color: '#0f172a' },
  hit: { boxShadow: 'inset 0 -3px 0 #22c55e' },
}

// The string with the candidate window and the slice currently being read.
function StringStrip({ s, frame }) {
  const [winStart, winEnd] = frame.window ?? [-1, -1]
  return <div aria-label="String s" style={{ display: 'flex', flexWrap: 'wrap', gap: 2, margin: '8px 0' }}>
    {[...s].map((ch, index) => {
      const inWindow = index >= winStart && index <= winEnd
      const inWord = index >= frame.wordStart && index <= frame.wordEnd
      const hit = frame.result.some(r => index >= r && index < r + frame.total)
      const style = { ...CHAR.base, ...(inWindow ? CHAR.window : {}), ...(inWord ? CHAR.word : {}), ...(hit ? CHAR.hit : {}) }
      return <span key={index} style={style} title={`index ${index}`}>
        <small style={{ fontSize: '0.65em', fontWeight: 400 }}>{index}</small>{ch}
      </span>
    })}
  </div>
}

// Each word with the seen and needed counts, so the rejection rule is visible.
function CountTable({ frame }) {
  const words = Object.keys(frame.need)
  if (!words.length) return null
  return <table aria-label="Seen versus needed" style={{ borderCollapse: 'collapse', fontFamily: 'monospace', margin: '8px 0' }}>
    <thead><tr><th style={{ textAlign: 'left', paddingRight: 12 }}>word</th><th style={{ textAlign: 'right', paddingRight: 12 }}>seen</th><th style={{ textAlign: 'right' }}>needed</th></tr></thead>
    <tbody>{words.map(word => {
      const seen = frame.seen[word] ?? 0
      const over = seen > frame.need[word]
      return <tr key={word} style={over ? { color: '#b91c1c', fontWeight: 700 } : undefined}>
        <td style={{ paddingRight: 12 }}>{word}</td>
        <td style={{ textAlign: 'right', paddingRight: 12 }}>{seen}</td>
        <td style={{ textAlign: 'right' }}>{frame.need[word]}</td>
      </tr>
    })}</tbody>
  </table>
}

// The comparison the code makes at this step, if the frame carries one.
function Verdict({ frame }) {
  if (!frame.compare) return null
  const { left, right, op, verdict } = frame.compare
  return <p aria-label="Comparison" style={{ margin: '6px 0', fontFamily: 'monospace' }}>
    {left.label} {left.value} {op} {right.label} {right.value}: <strong>{verdict}</strong>
  </p>
}

export default function SubstringConcatenationLearningScene({ run, step }) {
  const { s } = run.input
  const failed = step.phase === 'missing' || step.phase === 'overflow'
  const matched = step.phase === 'found' || step.phase === 'done'
  return <figure aria-label={`Scene for ${step.phase}`} style={{ margin: 0 }}>
    <p>
      <strong>Window {step.i >= 0 ? `i = ${step.i}` : 'not started'}</strong>
      {step.window && <> covers positions {step.window[0]}..{step.window[1]}: <code>"{s.slice(step.window[0], step.window[1] + 1)}"</code></>}
    </p>
    <StringStrip s={s} frame={step} />
    {step.word !== null && <p>Slice {step.j + 1} of {step.k}: <code>"{step.word}"</code> at {step.wordStart}..{step.wordEnd}</p>}
    <CountTable frame={step} />
    <Verdict frame={step} />
    {failed && <p><strong>This window fails.</strong></p>}
    {matched && <p>Recorded indices: <output>{step.result.length ? step.result.join(', ') : 'none'}</output></p>}
    {step.phase === 'done' && <p>Return <output>[{step.result.join(', ')}]</output>.</p>}
  </figure>
}
