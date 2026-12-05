// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses, or from the fixed edge inputs.
import { buildTrace } from './algorithm'
import { EDGE_CASES, getLearningSteps } from './learningSteps'

export { getLearningSteps }

const cellStyle = (on, bad) => ({
  minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
  border: bad ? '2px solid var(--error, #c00)' : on ? '2px solid var(--primary)' : '1px solid var(--border)',
  fontWeight: on || bad ? 700 : 400,
  background: on ? 'var(--primary)' : 'var(--surface)',
  color: on ? 'var(--on-primary, #fff)' : 'var(--text)',
})

// The letters of one word in a row. Each cell shows its index below it; one position can be highlighted.
function LetterRow({ label, letters, at = -1 }) {
  return <div aria-label={`${label} letters`} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'flex-start', margin: '6px 0', color: 'var(--text)' }}>
    <small style={{ width: 64, paddingTop: 6 }}>{label}</small>
    {[...letters].map((letter, index) => <span key={index} style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
      <span style={cellStyle(index === at, false)}>{letter}</span>
      <small>{index}</small>
    </span>)}
  </div>
}

const value = letter => letter.charCodeAt(0) - 96

// Two sorted words, one column per position. Bar height is the letter's place in the alphabet (a = 1, z = 26).
// The highlighted column is the position being compared; a failing column is outlined in red.
function PairBars({ x, y, labelX, labelY, at = -1, failedAt = -1 }) {
  return <div role="img" aria-label={`${labelX} and ${labelY}, sorted, by position`} style={{ display: 'flex', gap: 8, alignItems: 'flex-end', flexWrap: 'wrap', margin: '8px 0', color: 'var(--text)' }}>
    {x.map((letter, i) => {
      const hot = i === at
      const bad = i === failedAt
      const other = y[i]
      return <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, opacity: at >= 0 && i > at ? 0.45 : 1 }}>
        <div style={{ display: 'flex', gap: 2, alignItems: 'flex-end', height: 84 }}>
          <span title={`${labelX}: ${letter}`} style={{ width: 12, height: value(letter) * 3, background: 'var(--primary)', borderRadius: 3, border: bad ? '2px solid var(--error, #c00)' : hot ? '2px solid var(--text)' : 'none' }} />
          <span title={`${labelY}: ${other}`} style={{ width: 12, height: value(other) * 3, background: 'var(--surface2, #888)', borderRadius: 3, border: bad ? '2px solid var(--error, #c00)' : hot ? '2px solid var(--text)' : '1px solid var(--border)' }} />
        </div>
        <small style={{ fontFamily: 'monospace', fontWeight: hot || bad ? 700 : 400 }}>{letter} / {other}</small>
        <small>{i}</small>
      </div>
    })}
    <small style={{ width: '100%' }}>Left bar: {labelX}. Right bar: {labelY}. Taller means a later letter in the alphabet.</small>
  </div>
}

// Both directions, one chip per position. A chip reads "left vs right"; a failing chip is outlined in red.
function DirectionChecks({ a, b }) {
  const directions = [['first over second', a, b], ['second over first', b, a]]
  return <div style={{ display: 'grid', gap: 6, margin: '8px 0', color: 'var(--text)' }}>
    {directions.map(([name, x, y]) => {
      const failAt = x.findIndex((letter, i) => letter < y[i])
      return <div key={name} style={{ display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap' }}>
        <small style={{ width: 130 }}>{name}</small>
        {x.map((letter, i) => <span key={i} style={{ ...cellStyle(false, i === failAt), fontSize: '0.9em' }}>{letter} vs {y[i]}</span>)}
        <strong>{failAt < 0 ? 'holds' : `fails at ${failAt}`}</strong>
      </div>
    })}
  </div>
}

// Letter counts for one word: one cell per letter that appears, with a bar for how many times.
function CountStrip({ label, word }) {
  const counts = {}
  for (const letter of word) counts[letter] = (counts[letter] ?? 0) + 1
  const letters = Object.keys(counts).sort()
  return <div aria-label={`${label} letter counts`} style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'flex-end', margin: '6px 0', color: 'var(--text)' }}>
    <small style={{ width: 64 }}>{label}</small>
    {letters.map(letter => <span key={letter} style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
      <span style={{ width: 22, height: counts[letter] * 12, background: 'var(--primary)', borderRadius: 3 }} />
      <small style={{ fontFamily: 'monospace' }}>{letter}{counts[letter]}</small>
    </span>)}
  </div>
}

// Cost comparison for this input length. Bars use a log scale so n factorial fits next to n log n.
function CostBars({ n }) {
  let factorial = 1
  for (let k = 2; k <= n; k++) factorial *= k
  const rows = [
    ['Try every rearrangement', factorial * n],
    ['Count the letters', n + 26],
    ['Sort and compare', Math.ceil(n * Math.log2(Math.max(n, 2)))],
  ]
  return <div role="img" aria-label={`Approximate operations for length ${n}`} style={{ display: 'grid', gap: 6, margin: '8px 0', color: 'var(--text)' }}>
    {rows.map(([name, ops]) => <div key={name} style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
      <small style={{ width: 170 }}>{name}</small>
      <span style={{ width: Math.max(4, Math.log10(ops + 1) * 40), height: 14, background: 'var(--primary)', borderRadius: 3 }} />
      <small>about {ops.toLocaleString('en-US')}</small>
    </div>)}
    <small>Length {n}: bars use a log scale, so the gap between factorial growth and sorting is visible.</small>
  </div>
}

function Verdict({ result }) {
  return <p role="status" style={{ color: 'var(--text)' }}>Answer: <strong>{result ? 'true' : 'false'}</strong></p>
}

// The first position where the first word fails in the first direction, or -1 when it holds everywhere.
const firstFailure = (x, y) => x.findIndex((letter, i) => letter < y[i])

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const edge = EDGE_CASES.find(item => item.id === id)

  if (edge) {
    const a = [...edge.input.first].sort()
    const b = [...edge.input.second].sort()
    const result = buildTrace(edge.input).result
    return <>
      <LetterRow label="first" letters={edge.input.first} />
      <LetterRow label="second" letters={edge.input.second} />
      <PairBars x={a} y={b} labelX="first, sorted" labelY="second, sorted" failedAt={firstFailure(a, b)} />
      <DirectionChecks a={a} b={b} />
      <Verdict result={result} />
    </>
  }

  if (id.startsWith('impl-')) {
    if (!run) return <p>{beat?.narration}</p>
    const kind = { 'impl-start': 'start', 'impl-sort': 'sort', 'impl-compare': 'compare', 'impl-fail': 'fail', 'impl-done': 'done' }[id]
    const frames = (run.frames ?? []).filter(frame => frame.phase === kind)
    if (!frames.length) return <p>This step does not run for this input. The first direction already decided the answer, or no direction failed.</p>
    return <ol style={{ paddingLeft: 18, color: 'var(--text)' }}>
      {frames.map((frame, k) => {
        const snap = frame.snapshot ?? {}
        if (kind === 'start') return <li key={k} data-phase={frame.phase}>
          <p>{frame.message}</p>
          <LetterRow label="first" letters={run.input.first} />
          <LetterRow label="second" letters={run.input.second} />
        </li>
        if (kind === 'sort') return <li key={k} data-phase={frame.phase}>
          <p>{frame.message}</p>
          <LetterRow label="first" letters={run.input.first} />
          <LetterRow label="first, sorted" letters={snap.a} />
          <LetterRow label="second" letters={run.input.second} />
          <LetterRow label="second, sorted" letters={snap.b} />
        </li>
        if (kind === 'compare') {
          const x = snap.direction === 'second over first' ? snap.b : snap.a
          const y = snap.direction === 'second over first' ? snap.a : snap.b
          return <li key={k} data-phase={frame.phase}>
            <p>{frame.message}</p>
            <PairBars x={x} y={y} labelX={snap.direction} labelY="the other word" at={snap.index} failedAt={snap.pass ? -1 : snap.index} />
          </li>
        }
        if (kind === 'fail') {
          const failAt = run.frames.find(f => f.phase === 'compare' && f.snapshot?.direction === snap.direction && f.snapshot?.pass === false)?.snapshot?.index ?? -1
          const x = snap.direction === 'second over first' ? snap.b : snap.a
          const y = snap.direction === 'second over first' ? snap.a : snap.b
          return <li key={k} data-phase={frame.phase}>
            <p>{frame.message}</p>
            <PairBars x={x} y={y} labelX={snap.direction} labelY="the other word" failedAt={failAt} />
          </li>
        }
        return <li key={k} data-phase={frame.phase}>
          <p>{frame.message}</p>
          <DirectionChecks a={snap.a} b={snap.b} />
          <Verdict result={snap.result} />
        </li>
      })}
    </ol>
  }

  if (!run) return null

  if (id === 'input-output') return <>
    <LetterRow label="first" letters={run.input.first} />
    <LetterRow label="second" letters={run.input.second} />
  </>

  if (id === 'expected-answer') {
    const a = [...run.input.first].sort()
    const b = [...run.input.second].sort()
    return <>
      <DirectionChecks a={a} b={b} />
      <Verdict result={run.result} />
    </>
  }

  if (id === 'dominance-rule' || id === 'sorted-pairing' || id === 'position-test' || id === 'either-direction') {
    const a = [...run.input.first].sort()
    const b = [...run.input.second].sort()
    if (id === 'sorted-pairing') return <>
      <LetterRow label="first" letters={run.input.first} />
      <LetterRow label="first, sorted" letters={a} />
      <LetterRow label="second, sorted" letters={b} />
      <PairBars x={a} y={b} labelX="first, sorted" labelY="second, sorted" />
    </>
    if (id === 'position-test') {
      const failAt = firstFailure(a, b)
      return <>
        <PairBars x={a} y={b} labelX="first, sorted" labelY="second, sorted" at={failAt} failedAt={failAt} />
        <p style={{ color: 'var(--text)' }}>{failAt >= 0 ? `Position ${failAt} fails, so this direction stops there.` : 'No position fails in this direction.'}</p>
      </>
    }
    if (id === 'dominance-rule') return <>
      <PairBars x={a} y={b} labelX="first, sorted" labelY="second, sorted" />
      <DirectionChecks a={a} b={b} />
    </>
    return <DirectionChecks a={a} b={b} />
  }

  if (id === 'brute-force' || id === 'choose-sort') return <CostBars n={run.input.first.length} />

  if (id === 'counting-letters') return <>
    <CountStrip label="first" word={run.input.first} />
    <CountStrip label="second" word={run.input.second} />
  </>

  if (id === 'sort-and-compare') return <>
    <LetterRow label="first" letters={run.input.first} />
    <LetterRow label="first, sorted" letters={[...run.input.first].sort()} />
    <LetterRow label="second" letters={run.input.second} />
    <LetterRow label="second, sorted" letters={[...run.input.second].sort()} />
  </>

  if (id === 'trace') {
    const a = [...run.input.first].sort()
    const b = [...run.input.second].sort()
    return <>
      <DirectionChecks a={a} b={b} />
      <Verdict result={run.result} />
    </>
  }

  return null
}
