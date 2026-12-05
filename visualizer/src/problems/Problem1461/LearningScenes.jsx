// Scenes for the guided story. Pictures come from the edge inputs, the authored sample, or the learner's own trace.
import { getLearningSteps, seenCodes, windowsRead } from './learningSteps.js'
import { buildTrace } from './algorithm.js'

export { getLearningSteps }

// Authored sample for the scenes that describe the idea in general. It is not a statement example.
const SAMPLE = { s: '1101001', k: 2 }
const TEXT_SCENES = new Set(['input-output', 'expected-answer', 'count-codes', 'sliding-windows', 'distinct-set', 'brute-force-codes', 'sliding-window-set', 'bit-table', 'chosen-approach'])

const cell = { minWidth: 22, padding: '3px 4px', textAlign: 'center', fontFamily: 'monospace', fontSize: 12, border: '1px solid var(--border)', borderRadius: 5, background: 'var(--surface)', color: 'var(--text)' }
const hot = { background: 'var(--primary)', borderColor: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }

const codesOf = k => Array.from({ length: 2 ** k }, (_, n) => n.toString(2).padStart(k, '0'))

// The string as cells. The cells from `from` to `to` (inclusive) are highlighted as the current window.
function StringTrack({ s, from = -1, to = -1 }) {
  const compact = s.length > 40
  return <div role="img" aria-label={`String ${s}`} style={{ display: 'flex', gap: compact ? 2 : 3, flexWrap: 'wrap', margin: '8px 0' }}>
    {[...s].map((ch, i) => {
      const inside = from >= 0 && i >= from && i <= to
      return <span key={i} style={{ ...cell, ...(compact ? { minWidth: 8, padding: '1px 0', fontSize: 9 } : {}), ...(inside ? hot : {}) }}>{ch}</span>
    })}
  </div>
}

// One row per window, drawn across the string. Windows from `read` onward are dimmed because the scan never reaches them.
function WindowRows({ s, k, read = s.length - k + 1 }) {
  const count = s.length - k + 1
  return <ol aria-label="Windows in order" style={{ listStyle: 'none', padding: 0, margin: '8px 0' }}>
    {Array.from({ length: count }, (_, i) => <li key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, opacity: i >= read ? 0.4 : 1 }}>
      <span style={{ minWidth: 118, fontFamily: 'monospace', fontSize: 12, color: 'var(--text)' }}>{`window ${i}: ${s.slice(i, i + k)}`}</span>
      <StringTrack s={s} from={i} to={i + k - 1} />
    </li>)}
  </ol>
}

// Every code of length k as a cell. A cell fills in once that code has been recorded; the current window is outlined.
function CodeGrid({ k, seen, current = null, showIndex = false }) {
  const needed = 2 ** k
  return <div role="img" aria-label={`Codes seen: ${seen.length} of ${needed}`} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {codesOf(k).map((code, n) => {
      const on = seen.includes(code)
      const now = code === current
      return <span key={code} style={{ ...cell, minWidth: 30, ...(on ? hot : {}), ...(now ? { borderWidth: 2, borderColor: 'var(--primary)' } : {}) }}>
        {code}{showIndex && <small style={{ display: 'block', fontSize: 10 }}>{`= ${n}`}</small>}
      </span>
    })}
  </div>
}

// Horizontal bars so the sizes can be compared directly, for example windows against codes.
function CountBars({ rows }) {
  const max = Math.max(1, ...rows.map(row => row.value))
  return <div aria-label="Counts" style={{ margin: '8px 0' }}>
    {rows.map(row => <div key={row.label} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
      <span style={{ minWidth: 160, fontSize: 13, color: 'var(--text)' }}>{row.label}</span>
      <span style={{ flex: 1, height: 12, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 6, overflow: 'hidden' }}>
        <span style={{ display: 'block', height: '100%', width: `${(row.value / max) * 100}%`, background: 'var(--primary)' }} />
      </span>
      <span style={{ minWidth: 48, textAlign: 'right', fontFamily: 'monospace', color: 'var(--text)' }}>{row.value}</span>
    </div>)}
  </div>
}

// Windows as chips, in order. The first copy of a code joins the set; a repeat adds nothing.
function WindowChips({ s, k, read }) {
  const seen = new Set()
  const chips = Array.from({ length: read }, (_, i) => {
    const code = s.slice(i, i + k)
    const fresh = !seen.has(code)
    seen.add(code)
    return { code, fresh, i }
  })
  return <div role="list" aria-label="Windows added to the set" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {chips.map(chip => <span role="listitem" key={chip.i} style={{ ...cell, minWidth: 30, ...(chip.fresh ? hot : { opacity: 0.6 }) }}>
      {chip.code}{chip.fresh ? '' : ' (repeat)'}
    </span>)}
  </div>
}

// Each code of length k is searched for in the whole string, one search per code.
function CodeCheck({ s, k }) {
  return <ul aria-label="Codes checked against s" style={{ listStyle: 'none', padding: 0, margin: '8px 0', display: 'flex', flexWrap: 'wrap', gap: 6 }}>
    {codesOf(k).map(code => {
      const found = s.includes(code)
      return <li key={code} style={{ ...cell, minWidth: 0, ...(found ? hot : {}) }}>{`${code}: ${found ? 'found' : 'not found'}`}</li>
    })}
  </ul>
}

// Edge inputs: the windows (when few enough to draw), the window count against the code count, and the codes recorded.
function EdgeVisual({ example }) {
  const { s, k, needed, windows, codes, read, seen, short } = example
  return <>
    <StringTrack s={s} />
    {codes && !short && <WindowRows s={s} k={k} read={read} />}
    <CountBars rows={[{ label: 'windows in s', value: windows }, { label: 'codes of length k', value: needed }]} />
    <CodeGrid k={k} seen={seen} />
    <p style={{ color: 'var(--text-dim)' }}>{short ? 'No window is read, so no code is recorded.' : `Codes recorded: ${seen.length} of ${needed}.`}</p>
  </>
}

// The trace step: the current window on the string, the codes recorded so far, and the counts.
function StepVisual({ step }) {
  const { s, k, needed, windows, start, seen, window: code } = step.snapshot
  const reading = typeof start === 'number'
  return <>
    <StringTrack s={s} from={reading ? start : -1} to={reading ? start + k - 1 : -1} />
    <CodeGrid k={k} seen={seen} current={code ?? null} />
    <CountBars rows={[{ label: 'windows in s', value: windows }, { label: 'codes seen', value: seen.length }, { label: 'codes needed', value: needed }]} />
  </>
}

// Visuals for the general scenes. They use the learner's input when it is small, and the authored sample otherwise.
function TextVisual({ id, run }) {
  const input = run?.input && typeof run.input.s === 'string' && run.input.k >= 1 && run.input.k <= run.input.s.length && run.input.s.length <= 24 && run.input.k <= 4 ? run.input : SAMPLE
  const { s, k } = input
  const { frames, result } = buildTrace({ s, k })
  const windows = s.length - k + 1
  const needed = 2 ** k
  const read = windowsRead(s, k, frames.at(-1).snapshot)
  const seen = seenCodes(s, k, read)
  const all = seenCodes(s, k, windows)

  switch (id) {
    case 'input-output':
      return <>
        <StringTrack s={s} from={0} to={k - 1} />
        <p style={{ color: 'var(--text-dim)' }}>{`The highlighted cells are the first window, which has length k = ${k}.`}</p>
      </>
    case 'expected-answer':
      return <>
        <CodeGrid k={k} seen={all} />
        <p>{`Every code is filled: ${String(result)}.`}</p>
      </>
    case 'count-codes':
      return <>
        <CountBars rows={[{ label: 'windows in s', value: windows }, { label: 'codes of length k', value: needed }]} />
        <CodeGrid k={k} seen={[]} />
      </>
    case 'sliding-windows':
      return <WindowRows s={s} k={k} />
    case 'distinct-set':
      return <>
        <WindowChips s={s} k={k} read={read} />
        <CodeGrid k={k} seen={seen} />
      </>
    case 'brute-force-codes':
      return <>
        <CodeCheck s={s} k={k} />
        <CountBars rows={[{ label: 'searches over s', value: needed }, { label: 'passes in window set', value: 1 }]} />
      </>
    case 'sliding-window-set':
      return <>
        <WindowRows s={s} k={k} read={read} />
        <CodeGrid k={k} seen={seen} />
      </>
    case 'bit-table':
      return <>
        <CodeGrid k={k} seen={seen} showIndex />
        <div aria-label="Window values" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
          {Array.from({ length: read }, (_, i) => {
            const code = s.slice(i, i + k)
            return <span key={i} style={cell}>{`${code} = ${parseInt(code, 2)}`}</span>
          })}
        </div>
      </>
    case 'chosen-approach':
      return <CountBars rows={[{ label: 'passes over s, brute force', value: needed }, { label: 'passes over s, window set', value: 1 }]} />
    default:
      return null
  }
}

export default function LearningScenes({ scene, beat, run }) {
  if (beat?.example) return <>
    <p>{beat.narration}</p>
    <EdgeVisual example={beat.example} />
  </>
  if (beat?.step) return <>
    <p>{beat.narration}</p>
    <StepVisual step={beat.step} />
  </>
  if (TEXT_SCENES.has(scene.id)) return <>
    <p>{beat?.narration}</p>
    <TextVisual id={scene.id} run={run} />
  </>
  return <p>{beat ? beat.narration : scene.title}</p>
}
