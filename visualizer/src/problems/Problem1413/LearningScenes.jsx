// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses, or from an authored edge input.
import { buildTrace } from './algorithm.js'
import { getLearningSteps, EDGE_CASES } from './learningSteps.js'

export { getLearningSteps }

const IMPLEMENTATION = { 'start-total': 'start', 'add-step': 'inspect', 'update-lowest': 'update', 'return-answer': 'done' }

const APPROACHES = [
  { name: 'Try every start', time: 'O(n × answer)', space: 'O(1)', chosen: false },
  { name: 'Store every running total, then take the minimum', time: 'O(n)', space: 'O(n)', chosen: false },
  { name: 'Binary search on the start', time: 'O(n log answer)', space: 'O(1)', chosen: false },
  { name: 'Track only the lowest running total (chosen)', time: 'O(n)', space: 'O(1)', chosen: true },
]

const row = { display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }

const cellStyle = ({ hot = false, bad = false, dim = false } = {}) => ({
  minWidth: 44, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
  border: `${hot || bad ? 2 : 1}px solid ${bad ? '#b91c1c' : 'var(--border)'}`,
  fontWeight: hot ? 700 : 400, opacity: dim ? 0.35 : 1,
  background: hot ? 'var(--primary)' : 'var(--surface)',
  color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
})

// The running totals of the trace, one per step.
const totalsOf = run => run.frames.filter(frame => frame.phase === 'inspect').map(frame => frame.snapshot.total)

// The walk from a start value: the start, then the point after each step.
const pointsFrom = (nums, start) => nums.reduce((acc, x) => [...acc, acc[acc.length - 1] + x], [start])
const worksFrom = (nums, start) => pointsFrom(nums, start).every(value => value >= 1)

const inputItems = (nums, at = -1) => nums.map((value, index) => ({ value, sub: `step ${index + 1}`, hot: index === at }))

function Strip({ label, items }) {
  return <div aria-label={label} style={row}>
    {items.map((item, index) => <span key={index} style={cellStyle(item)}>{item.value}<br /><small>{item.sub}</small></span>)}
  </div>
}

// The points of the walk from a start. The lowest point is highlighted; a point below 1 has a red outline.
function Walk({ nums, start }) {
  const points = pointsFrom(nums, start)
  const lowAt = points.indexOf(Math.min(...points))
  return <>
    <Strip label="Walk from the start" items={points.map((value, index) => ({
      value, sub: index === 0 ? 'start' : `after ${index}`, hot: index === lowAt, bad: value < 1,
    }))} />
    <small>Highlighted: the lowest point. Red outline: a point below 1. Points below 1 at this start: {points.filter(value => value < 1).length}.</small>
  </>
}

// One bar per running total, drawn from a zero line. Bars left of the line are below zero.
function TotalBars({ totals, current = -1, lowest }) {
  const scale = 8
  const down = Math.max(0, -Math.min(0, ...totals)) * scale
  const up = Math.max(0, ...totals) * scale
  const bar = (length, color) => <span style={{ display: 'inline-block', height: 10, width: length, borderRadius: 4, background: color }} />
  return <div aria-label="Running totals" style={{ margin: '8px 0', fontFamily: 'monospace' }}>
    {totals.map((total, index) => <div key={index} style={{ display: 'flex', alignItems: 'center', gap: 8, opacity: current === -1 || index <= current ? 1 : 0.35 }}>
      <span style={{ width: 72 }}>after {index + 1}</span>
      <span style={{ width: 40, textAlign: 'right', fontWeight: total === lowest ? 700 : 400 }}>{total}</span>
      <span style={{ width: down, display: 'flex', justifyContent: 'flex-end' }}>{total < 0 && bar(-total * scale, total === lowest ? '#b91c1c' : 'var(--primary)')}</span>
      <span style={{ width: 2, height: 14, background: 'var(--text)' }} />
      <span style={{ width: up }}>{total > 0 && bar(total * scale, 'var(--primary)')}</span>
    </div>)}
  </div>
}

// Each candidate start from `from` to `to`, marked works or fails by checking every point of the walk.
function StartChecks({ nums, from, to, answer }) {
  const starts = Array.from({ length: Math.max(0, to - from + 1) }, (_, i) => from + i)
  return <Strip label="Candidate starts" items={starts.map(start => {
    const ok = worksFrom(nums, start)
    return { value: start, sub: ok ? 'works' : 'fails', hot: start === answer, bad: !ok }
  })} />
}

function EdgeScene({ nums }) {
  const trace = buildTrace(nums)
  const start = trace.result
  return <>
    <Strip label="Edge input" items={inputItems(nums)} />
    <Walk nums={nums} start={start} />
    <p>Lowest point, counting zero: <strong>{trace.frames.at(-1).snapshot.lowest}</strong> · start <strong>{start}</strong></p>
  </>
}

// The implementation scenes show the frames of one phase of the trace, with the highlighted step and the state.
function ImplementationScene({ phase, beat, run }) {
  const frames = run.frames.filter(frame => frame.phase === phase)
  const shown = beat?.step ? [beat.step] : frames
  if (!shown.length) return <p>This step does not run for the current input.</p>
  return <ol>{shown.map((frame, index) => {
    const { index: at, total, lowest } = frame.snapshot
    return <li key={index}>
      <Strip label="Input steps" items={inputItems(run.input, at ?? -1)} />
      <p>Running total <strong>{total}</strong> · lowest so far <strong>{lowest}</strong></p>
      {phase === 'done' && <Walk nums={run.input} start={run.result} />}
    </li>
  })}</ol>
}

function RunScene({ id, beat, run }) {
  const { input, result } = run
  const totals = totalsOf(run)
  const lowest = Math.min(0, ...totals)
  const current = beat?.step?.snapshot?.index ?? -1
  const lowSoFar = beat?.step?.snapshot?.lowest ?? lowest

  if (id === 'input-output') return <>
    <Strip label="Input steps" items={inputItems(input)} />
    <p>Answer: <output>{result}</output></p>
  </>
  if (id === 'expected-answer') return <>
    <Walk nums={input} start={result} />
    <p>The answer is the smallest start that lifts the lowest point to exactly 1: <strong>{result}</strong>.</p>
  </>
  if (id === 'prefix-rule') return <>
    <Strip label="Input steps" items={inputItems(input)} />
    <Walk nums={input} start={result} />
  </>
  if (id === 'dip-rule') return <>
    <TotalBars totals={totals} lowest={lowest} />
    <Walk nums={input} start={result} />
  </>
  if (id === 'running-total') return <>
    <Strip label="Input steps" items={inputItems(input, current)} />
    <TotalBars totals={totals} current={current} lowest={lowest} />
  </>
  if (id === 'lowest-point') return <>
    <TotalBars totals={totals} current={current} lowest={lowest} />
    <p>Lowest so far, counting zero: <strong>{lowSoFar}</strong></p>
  </>
  if (id === 'lift-to-one') {
    const start = 1 - lowest
    return <>
      <p>The lowest total is {lowest}, so the start is 1 - ({lowest}) = <strong>{start}</strong>.</p>
      <Walk nums={input} start={start} />
    </>
  }
  if (id === 'try-starts') {
    const to = Math.min(result, 12)
    return <>
      <StartChecks nums={input} from={1} to={to} answer={result} />
      {result > to && <p>Starts above {to} are not drawn. The first working start is {result}.</p>}
    </>
  }
  if (id === 'prefix-array') return <>
    <Strip label="Stored running totals" items={[
      { value: 0, sub: 'empty prefix', hot: lowest === 0 },
      ...totals.map((total, index) => ({ value: total, sub: `after ${index + 1}`, hot: total === lowest })),
    ]} />
    <p>The array must be scanned for its minimum, which is <strong>{lowest}</strong>.</p>
  </>
  if (id === 'binary-search') return <>
    <StartChecks nums={input} from={Math.max(1, result - 4)} to={result + 2} answer={result} />
    <p>Every start at or above the answer works, so the valid starts form one upper range.</p>
  </>
  if (id === 'chosen-strategy') return <table className="guided-table">
    <thead><tr><th>Approach</th><th>Time</th><th>Extra space</th></tr></thead>
    <tbody>{APPROACHES.map(item => <tr key={item.name} style={item.chosen ? { fontWeight: 700 } : undefined}>
      <td>{item.name}</td><td>{item.time}</td><td>{item.space}</td>
    </tr>)}</tbody>
  </table>
  return <>
    <Strip label="Input steps" items={inputItems(input, current)} />
    <Walk nums={input} start={result} />
  </>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const step = beat?.step
  let picture = null
  if (EDGE_CASES[id]) picture = <EdgeScene nums={EDGE_CASES[id].nums} />
  else if (IMPLEMENTATION[id]) picture = run && <ImplementationScene phase={IMPLEMENTATION[id]} beat={beat} run={run} />
  else if (run) picture = <RunScene id={id} beat={beat} run={run} />
  return <>
    <p>{beat?.narration}</p>
    {picture}
    {step && <p role="status">Running total {step.snapshot.total} · lowest so far {step.snapshot.lowest}</p>}
  </>
}
