// Scene visuals for the guided story. Every picture is drawn from the run the walkthrough uses, or from an authored input named in the caption.
import { buildTrace, parseInput } from './algorithm.js'
import { EDGE_EXAMPLES, getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

// Authored target for scenes that compare options on a small number. Not a LeetCode example.
const DEMO_K = 12
// Largest target for which the exact table is drawn cell by cell.
const TABLE_LIMIT = 24
// Largest target for which the exact table is computed for the strategy check.
const DP_LIMIT = 400

// Every Fibonacci value (1, 2, 3, 5, ...) that does not exceed the limit.
function fibsUpTo(limit) {
  const out = [1, 2]
  while (out.at(-1) <= limit) out.push(out.at(-1) + out.at(-2))
  return out.filter(f => f <= limit)
}

// The first Fibonacci value that is above the limit.
function firstAbove(limit) {
  const out = [1, 2]
  while (out.at(-1) <= limit) out.push(out.at(-1) + out.at(-2))
  return out.at(-1)
}

// Fewest Fibonacci picks for every total from 0 to limit. Used only as the exact check.
function exactTable(limit) {
  const coins = fibsUpTo(limit)
  const best = [0]
  for (let x = 1; x <= limit; x++) {
    let fewest = Infinity
    for (const c of coins) if (c <= x && best[x - c] + 1 < fewest) fewest = best[x - c] + 1
    best.push(fewest)
  }
  return best
}

function chip(on, dashed = false) {
  return {
    minWidth: 34, textAlign: 'center', fontFamily: 'monospace', padding: '4px 8px', borderRadius: 6,
    border: dashed ? '1px dashed var(--border)' : '1px solid var(--border)', fontWeight: on ? 700 : 400,
    background: on ? 'var(--primary)' : 'var(--surface)', color: on ? 'var(--on-primary, #fff)' : 'var(--text)',
    opacity: dashed ? 0.6 : 1,
  }
}

// A row of values. Marked values are highlighted; the optional dashed chip shows the first value that is too large.
function ValueRow({ label, values, marked = [], tooLarge = null }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0', alignItems: 'center' }}>
    {values.map((value, index) => <span key={index} style={chip(marked.includes(value))}>{value}</span>)}
    {tooLarge !== null && <span style={chip(false, true)}>{tooLarge} too large</span>}
  </div>
}

// A bar showing how much of the target is still left.
function Gauge({ label, value, total }) {
  const pct = Math.max(0, Math.min(100, (value / total) * 100))
  return <figure aria-label={label} style={{ margin: '6px 0' }}>
    <div style={{ height: 14, border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface)', overflow: 'hidden' }}>
      <div style={{ width: `${pct}%`, height: '100%', background: 'var(--primary)' }} />
    </div>
    <figcaption>{label} <strong>{value}</strong> left</figcaption>
  </figure>
}

// The start, then the remainder after each pick, drawn against the full target.
function RemainderTrail({ k, picks }) {
  const lefts = [k]
  for (const pick of picks) lefts.push(lefts.at(-1) - pick)
  return <div aria-label="Remainder after each pick">
    <Gauge label="Start, target" value={k} total={k} />
    {picks.map((pick, index) => <Gauge key={index} label={`After taking ${pick}`} value={lefts[index + 1]} total={k} />)}
  </div>
}

function Equation({ picks, k }) {
  const sum = picks.reduce((total, pick) => total + pick, 0)
  return <p>
    {picks.length ? picks.join(' + ') : 'no picks'} = <strong>{sum}</strong>
    {sum === k ? ', which is exactly the target' : ''}, using <strong>{picks.length}</strong> number{picks.length === 1 ? '' : 's'}.
  </p>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const text = beat?.narration ?? scene.title
  const step = beat?.step
  const current = run?.frames ? run : buildTrace(DEMO_K)
  const k = current.input
  const finalPicks = current.frames.at(-1).snapshot.picks

  if (id in EDGE_EXAMPLES) {
    const edge = buildTrace(EDGE_EXAMPLES[id])
    const edgePicks = edge.frames.at(-1).snapshot.picks
    return <>
      <p>{text}</p>
      <ValueRow label={`Fibonacci values up to ${edge.input}`} values={edge.frames[0].snapshot.fibs} marked={edgePicks} tooLarge={firstAbove(edge.input)} />
      <RemainderTrail k={edge.input} picks={edgePicks} />
      <Equation picks={edgePicks} k={edge.input} />
    </>
  }

  if (step) {
    const { remaining, picks, fibs, chosen } = step.snapshot
    if (id === 'build-fibonacci') return <>
      <p>{text}</p>
      <ValueRow label="Built values" values={fibs} tooLarge={firstAbove(k)} />
      <Gauge label="Remaining" value={remaining} total={k} />
    </>
    if (id === 'pick-largest') return <>
      <p>{text}</p>
      <ValueRow label="Largest fit" values={fibs.filter(f => f <= remaining)} marked={[chosen]} />
      <Gauge label="Remaining" value={remaining} total={k} />
    </>
    if (id === 'subtract-pick') return <>
      <p>{text}</p>
      <Gauge label={`Before taking ${chosen}`} value={remaining + chosen} total={k} />
      <Gauge label={`After taking ${chosen}`} value={remaining} total={k} />
      <Equation picks={picks} k={k} />
    </>
    return <>
      <p>{text}</p>
      <Equation picks={picks} k={k} />
    </>
  }

  if (id === 'input-output') return <>
    <p>{text}</p>
    <p>Target <strong style={{ fontSize: '1.4em' }}>k = {k}</strong></p>
    <Equation picks={finalPicks} k={k} />
  </>

  if (id === 'expected-answer') return <>
    <p>{text}</p>
    <ValueRow label="Chosen values" values={finalPicks} marked={finalPicks} />
    <Equation picks={finalPicks} k={k} />
  </>

  if (id === 'fibonacci-values') return <>
    <p>{text}</p>
    <ValueRow label={`Values up to ${k}`} values={fibsUpTo(k)} tooLarge={firstAbove(k)} />
  </>

  if (id === 'reuse-rule') return <>
    <p>{text}</p>
    <p>Authored example, target 4. Both sums are legal:</p>
    <ValueRow label="Sum 3 + 1" values={[3, 1]} marked={[3, 1]} />
    <ValueRow label="Sum 2 + 2" values={[2, 2]} marked={[2]} />
    <p>The value 2 is used twice in the second sum, and the rules allow it.</p>
  </>

  if (id === 'edge-zero-rejected') {
    let message
    try {
      parseInput('0')
      message = 'accepted'
    } catch (error) {
      message = error.message
    }
    return <>
      <p>{text}</p>
      <ValueRow label="Rejected input" values={[0]} />
      <p>Parser result: <output>{message}</output></p>
    </>
  }

  if (id === 'growth') {
    const fibs = fibsUpTo(1000000000)
    const last = fibs.at(-1)
    const before = fibs.at(-2)
    return <>
      <p>{text}</p>
      <ValueRow label="Values up to one billion" values={fibs} />
      <p>{fibs.length} values fit. The last two give a ratio of <strong>{(last / before).toFixed(3)}</strong>.</p>
    </>
  }

  if (id === 'shrink-remainder') return <>
    <p>{text}</p>
    <RemainderTrail k={k} picks={finalPicks} />
  </>

  if (id === 'greedy-why') {
    const chosen = current.frames.find(frame => frame.phase === 'inspect').snapshot.chosen
    const fibs = fibsUpTo(k)
    const smaller = fibs[fibs.indexOf(chosen) - 1] ?? null
    return <>
      <p>{text}</p>
      <ValueRow label="Values up to k" values={fibs} marked={[chosen]} />
      <Gauge label={`Largest fit ${chosen} leaves`} value={k - chosen} total={k} />
      {smaller !== null && <Gauge label={`Smaller ${smaller} would leave`} value={k - smaller} total={k} />}
      {smaller !== null && <p>Taking {chosen} leaves the smaller remainder.</p>}
    </>
  }

  if (id === 'try-every-value') return <>
    <p>{text}</p>
    <p>Authored example, target {DEMO_K}. Each first pick leaves a remainder with its own options:</p>
    <ol aria-label="Options after each first pick" style={{ listStyle: 'none', paddingLeft: 0 }}>
      {fibsUpTo(DEMO_K).map(first => <li key={first} style={{ margin: '4px 0' }}>
        Pick {first}, remainder {DEMO_K - first}, options then: <span style={{ fontFamily: 'monospace' }}>{fibsUpTo(DEMO_K - first).join(', ') || 'none'}</span>
      </li>)}
    </ol>
  </>

  if (id === 'dp-table') {
    const limit = Math.min(k, TABLE_LIMIT)
    const best = exactTable(limit)
    return <>
      <p>{text}</p>
      <div aria-label="Fewest picks for each total" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(64px, 1fr))', gap: 4 }}>
        {best.map((count, total) => <div key={total} style={chip(total === limit)}>
          <small>{total}</small><br /><strong>{count}</strong>
        </div>)}
      </div>
      <p>Shown for totals 0 to {limit}.</p>
    </>
  }

  if (id === 'greedy-largest') return <>
    <p>{text}</p>
    <RemainderTrail k={k} picks={finalPicks} />
    <Equation picks={finalPicks} k={k} />
  </>

  if (id === 'chosen-strategy') {
    const exact = k <= DP_LIMIT ? exactTable(k)[k] : null
    return <>
      <p>{text}</p>
      <p>Greedy count: <output>{current.result}</output></p>
      <p>Exact table count: <output>{exact === null ? 'not built for this target' : exact}</output></p>
    </>
  }

  return <p>{text}</p>
}
