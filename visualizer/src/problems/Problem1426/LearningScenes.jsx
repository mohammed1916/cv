// Scenes for the guided story. Every picture is drawn from the trace or the authored input the walkthrough uses.
import { EDGE_SCENES, ALTERNATIVES, getLearningSteps } from './learningSteps'

export { getLearningSteps }

// Each state also has a printed word, so the picture does not rely on colour alone.
const STATE_WORD = { current: 'checking', counted: 'counted', skipped: 'skipped', partner: 'successor', plain: '' }

// One array position: its value, its index, and its state for this scene.
function Cell({ value, index, state = 'plain' }) {
  const hot = state === 'current'
  const lit = state === 'counted' || state === 'partner'
  return <span data-index={index} data-state={state} style={{
    minWidth: 44, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', boxSizing: 'border-box', borderRadius: 6,
    border: `${hot ? 2 : 1}px ${state === 'partner' ? 'dashed' : 'solid'} ${hot ? 'var(--text)' : 'var(--border)'}`,
    background: hot ? 'var(--primary)' : lit ? 'var(--surface2)' : 'var(--surface)',
    color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
    opacity: state === 'skipped' ? 0.55 : 1, fontWeight: hot || lit ? 700 : 400,
  }}>
    <span style={{ display: 'block' }}>{value}</span>
    <small style={{ display: 'block' }}>{index}</small>
    {STATE_WORD[state] && <small style={{ display: 'block' }}>{STATE_WORD[state]}</small>}
  </span>
}

// The input laid out left to right, with one state per position.
function Board({ values, states = [], label = 'Input values' }) {
  if (!values.length) return null
  return <div aria-label={label} style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {values.map((v, i) => <Cell key={i} value={v} index={i} state={states[i] ?? 'plain'} />)}
  </div>
}

// The distinct values the set holds. A highlighted value is the one being looked up.
function SetRow({ values, highlight }) {
  const sorted = [...new Set(values)].sort((a, b) => a - b)
  return <div aria-label="Set of values" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center', margin: '8px 0' }}>
    <span>Set:</span>
    {sorted.length
      ? sorted.map(v => <span key={v} className="guided-learning__piece" style={{ fontFamily: 'monospace', fontWeight: v === highlight ? 700 : 400, outline: v === highlight ? '2px solid var(--text)' : 'none' }}>{v}</span>)
      : <small>empty</small>}
  </div>
}

// Each position is counted when its successor appears anywhere in the list, the same rule the trace uses.
function occurrences(values) {
  const present = new Set(values)
  const hits = values.map(x => present.has(x + 1))
  return { hits, count: hits.filter(Boolean).length, states: hits.map(hit => (hit ? 'counted' : 'skipped')) }
}

// Looks up x plus one and points at the position where it sits, or says it is absent.
function Probe({ values, x, xIndex }) {
  const at = values.indexOf(x + 1)
  return <div aria-label="Successor lookup" style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', margin: '8px 0' }}>
    <Cell value={x} index={xIndex} state="current" />
    <span aria-hidden="true">→</span>
    {at >= 0
      ? <Cell value={x + 1} index={at} state="partner" />
      : <span style={{ padding: '4px 8px', border: '1px dashed var(--border)', borderRadius: 6, fontFamily: 'monospace' }}>{x + 1} is absent</span>}
  </div>
}

// Rough operation counts for this input, drawn as bars on one scale so the gap between approaches is visible.
// Brute force: n times n pair checks. Sort and search: n times ceil(log2 n). Set: n inserts and n lookups.
function CostBars({ n, chosen }) {
  const m = Math.max(n, 2)
  const rows = [
    { id: 'alt-brute-force', label: 'Brute force pair checks', ops: n * n },
    { id: 'alt-sort-binary', label: 'Sort, then binary search', ops: Math.ceil(n * Math.log2(m)) },
    { id: 'alt-set-lookup', label: 'Set build and lookups', ops: 2 * n },
  ]
  const top = Math.max(1, ...rows.map(row => row.ops))
  return <div aria-label="Rough operation counts for this input" style={{ margin: '8px 0' }}>
    {rows.map(row => <div key={row.id} style={{ display: 'flex', gap: 8, alignItems: 'center', margin: '4px 0', fontWeight: row.id === chosen ? 700 : 400 }}>
      <span style={{ minWidth: 200 }}>{row.label}</span>
      <span style={{ display: 'inline-block', height: 10, width: Math.round((row.ops / top) * 240), borderRadius: 4, background: row.id === chosen ? 'var(--primary)' : 'var(--border)' }} />
      <small>{row.ops}</small>
    </div>)}
  </div>
}

// The input with every position marked counted or skipped, and the running total.
function Occurrences({ values }) {
  const { states, count } = occurrences(values)
  return <>
    <Board values={values} states={states} label="Positions counted" />
    <p>Counted positions: <output>{count}</output> of {values.length}.</p>
  </>
}

// Shows one trace frame: the positions processed so far, the lookup, the set, and the count before or after.
function TraceStep({ run, step, narration }) {
  const values = run?.input ?? []
  const { current, present = [], count, value, successor } = step.snapshot
  const phase = step.phase
  const done = phase === 'done'
  const { states: outcome } = occurrences(values)
  const processed = done ? values.length : (current ?? 0)
  const states = values.map((x, i) => {
    if (!done && i === current) return 'current'
    return i < processed ? outcome[i] : 'plain'
  })
  let tally = `Count so far ${count}.`
  if (phase === 'count') tally = `Count before ${count - 1}, after ${count}.`
  else if (phase === 'skip') tally = `Count stays ${count}.`
  else if (done) tally = `Final count ${count}.`
  return <>
    <p>{narration}</p>
    <Board values={values} states={states} label="Input positions" />
    {value !== undefined && <Probe values={values} x={value} xIndex={current} />}
    <SetRow values={present} highlight={value !== undefined ? successor : undefined} />
    <p><strong>{tally}</strong></p>
  </>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const values = run?.input ?? []

  const edge = EDGE_SCENES.find(item => item.id === id)
  if (edge) {
    const { states, count } = occurrences(edge.input)
    return <>
      <p>{beat?.narration}</p>
      <Board values={edge.input} states={states} label="Example input" />
      <SetRow values={edge.input} />
      <p role="status">Answer for this example: {count}.</p>
    </>
  }

  if (id === 'input-output' || id === 'expected-count') return <>
    <p>{beat?.narration}</p>
    <Occurrences values={values} />
  </>

  if (id === 'set-first') return <>
    <p>{beat?.narration}</p>
    <Board values={values} label="Input before the set" />
    <SetRow values={values} />
  </>

  if (id === 'successor-lookup') {
    // Picks the first value that has a successor, so the probe shows a real hit when one exists.
    const present = new Set(values)
    const pick = values.find(x => present.has(x + 1)) ?? values[0]
    return <>
      <p>{beat?.narration}</p>
      {pick !== undefined && <Probe values={values} x={pick} xIndex={values.indexOf(pick)} />}
      <SetRow values={values} highlight={pick + 1} />
    </>
  }

  if (id === 'occurrence-count') {
    const { hits } = occurrences(values)
    const running = []
    hits.reduce((total, hit) => { const next = total + (hit ? 1 : 0); running.push(next); return next }, 0)
    return <>
      <p>{beat?.narration}</p>
      <Board values={values} states={hits.map(hit => (hit ? 'counted' : 'skipped'))} label="Positions counted" />
      <p>Running count after each position: <output>{running.join(', ')}</output></p>
    </>
  }

  if (id === 'choose-set') return <>
    <p>{beat?.narration}</p>
    <p><strong>Pass 1: build the set</strong></p>
    <SetRow values={values} />
    <p><strong>Pass 2: check each position</strong></p>
    <Board values={values} states={occurrences(values).states} label="Positions checked" />
  </>

  if (id === 'alt-brute-force' || id === 'alt-sort-binary' || id === 'alt-set-lookup') {
    const alt = ALTERNATIVES.find(item => item.id === id)
    return <>
      <p>{beat?.narration}</p>
      <table className="guided-table">
        <thead><tr><th>Approach</th><th>Time</th><th>Extra space</th></tr></thead>
        <tbody><tr><td>{alt.name}</td><td>{alt.time}</td><td>{alt.space}</td></tr></tbody>
      </table>
      <CostBars n={values.length} chosen={id} />
    </>
  }

  if (beat?.step) return <TraceStep run={run} step={beat.step} narration={beat.narration} />

  // Intuition and selection scenes, and the skip fallback, are text with the shared story.
  return <p>{beat?.narration}</p>
}
