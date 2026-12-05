// Scenes for the guided story. Pictures are drawn from the run data (input, frames and trace fields),
// except requirement scenes, which show their own fixed input.
import { edgeExamples, runFor, implementationPhases } from './learningSteps.js'

export { getLearningSteps } from './learningSteps.js'

const busyAt = (s, e, query) => s <= query && query <= e

// Shared time line for the input: every start, end and the query, one cell per minute.
function scale({ start, end, query }) {
  const lo = Math.min(query, ...start)
  const hi = Math.max(query, ...end)
  const cells = hi - lo + 1
  return { lo, hi, cells, unit: 100 / cells }
}

const chipStyle = hot => ({
  fontFamily: 'monospace', padding: '4px 8px', borderRadius: 6, border: '1px solid var(--border)',
  background: hot ? 'var(--primary)' : 'var(--surface)', color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
  fontWeight: hot ? 700 : 400,
})

const cellStyle = (hot, on = false) => ({
  textAlign: 'center', fontFamily: 'monospace', fontSize: '0.85em', padding: '3px 0', borderRadius: 4,
  border: '1px solid var(--border)', fontWeight: hot ? 700 : 400,
  background: on ? 'var(--primary)' : 'var(--surface)', color: on ? 'var(--on-primary, #fff)' : 'var(--text)',
})

const Students = ({ run, current = -1 }) => {
  const { start, end, query } = run.input
  return <table className="guided-table">
    <thead><tr><th>Student</th><th>Start</th><th>End</th><th>Busy at {query}?</th></tr></thead>
    <tbody>{start.map((s, i) => {
      const busy = busyAt(s, end[i], query)
      return <tr key={i} data-current={i === current ? 'yes' : undefined}>
        <td>{i}</td><td>{s}</td><td>{end[i]}</td><td>{busy ? 'yes' : 'no'}</td>
      </tr>
    })}</tbody>
  </table>
}

// One bar per student on the shared time line. Busy bars are filled, and the dark strip is the query minute.
function IntervalChart({ input, current = -1 }) {
  const { start, end, query } = input
  const { lo, hi, unit } = scale(input)
  return <figure aria-label="Homework intervals on a time line" style={{ margin: '8px 0' }}>
    {start.map((s, i) => {
      const busy = busyAt(s, end[i], query)
      return <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '4px 0' }}>
        <span style={{ width: 44, fontFamily: 'monospace' }}>S{i}</span>
        <div style={{ position: 'relative', flex: 1, height: 18, borderRadius: 4, background: 'var(--surface)', border: '1px solid var(--border)' }}>
          <div style={{
            position: 'absolute', top: 3, bottom: 3, left: `${(s - lo) * unit}%`, width: `${(end[i] - s + 1) * unit}%`,
            borderRadius: 4, background: busy ? 'var(--primary)' : 'var(--border)',
            outline: i === current ? '2px solid var(--text)' : 'none',
          }} />
          <div style={{ position: 'absolute', top: 0, bottom: 0, left: `${(query - lo) * unit}%`, width: `${unit}%`, background: 'var(--text)', opacity: 0.35 }} />
        </div>
        <span style={{ width: 96, fontSize: '0.85em' }}>{s} to {end[i]}: {busy ? 'busy' : 'free'}</span>
      </div>
    })}
    <div style={{ display: 'flex', justifyContent: 'space-between', marginLeft: 52, marginRight: 104, fontSize: '0.85em' }}>
      <span>{lo}</span><span>{hi}</span>
    </div>
    <figcaption>The dark strip is query time {query}. Each bar covers its inclusive minutes, so a bar that reaches the strip is busy.</figcaption>
  </figure>
}

// Each student adds 0 or 1 to a running total, in the order the loop visits them.
function RunningCount({ input, upto = input.start.length }) {
  const { start, end, query } = input
  let total = 0
  return <div aria-label="Running count" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {start.slice(0, upto).map((s, i) => {
      const busy = busyAt(s, end[i], query)
      if (busy) total++
      return <span key={i} style={chipStyle(busy)}>S{i}: {busy ? '+1' : '+0'} = {total}</span>
    })}
  </div>
}

// The time line with a +1 at each start and a -1 just after each end, then the running total.
function DifferenceTimeline({ input }) {
  const { start, end, query } = input
  const { lo, hi, cells } = scale(input)
  const change = Array(cells + 1).fill(0)
  start.forEach((s, i) => { change[s - lo] += 1; change[end[i] + 1 - lo] -= 1 })
  const totals = []
  let running = 0
  for (let k = 0; k < cells; k++) { running += change[k]; totals.push(running) }
  const row = { display: 'grid', gridTemplateColumns: `repeat(${cells}, minmax(22px, 1fr))`, gap: 2 }
  return <figure aria-label="Difference array over time" style={{ margin: '8px 0', overflowX: 'auto' }}>
    <div style={row}>{totals.map((_, k) => <span key={k} style={cellStyle(lo + k === query)}>{lo + k}</span>)}</div>
    <div style={row}>{totals.map((_, k) => <span key={k} style={cellStyle(false)}>{change[k] === 0 ? '' : change[k] > 0 ? `+${change[k]}` : `${change[k]}`}</span>)}</div>
    <div style={row}>{totals.map((v, k) => <span key={k} style={cellStyle(lo + k === query, v > 0 && lo + k === query)}>{v}</span>)}</div>
    <figcaption>The running total at time {query} is {totals[query - lo]}, which is the count of busy students.</figcaption>
  </figure>
}

// Every start and end, sorted by time, with starts before ends at the same time.
function SortedEvents({ input }) {
  const { start, end, query } = input
  const events = [...start.map((t, i) => ({ t, kind: 'start', i })), ...end.map((t, i) => ({ t, kind: 'end', i }))]
    .sort((a, b) => a.t - b.t || (a.kind === b.kind ? 0 : a.kind === 'start' ? -1 : 1))
  const open = start.filter(s => s <= query).length - end.filter(e => e < query).length
  return <figure aria-label="Sorted events" style={{ margin: '8px 0' }}>
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {events.map((ev, k) => <span key={k} style={chipStyle(ev.t === query)}>{ev.t} {ev.kind === 'start' ? 'starts' : 'ends'} S{ev.i}</span>)}
    </div>
    <figcaption>Sweeping to time {query} leaves {open} open intervals. Starts at or before {query} are counted, and an end at exactly {query} still counts.</figcaption>
  </figure>
}

// The brute force walks every minute of the longest interval, so its cost follows that length.
function MinuteWalk({ input }) {
  const { start, end, query } = input
  const { lo, hi } = scale(input)
  let longest = 0
  start.forEach((s, i) => { if (end[i] - s > end[longest] - start[longest]) longest = i })
  const s = start[longest]
  const e = end[longest]
  return <figure aria-label="Minutes walked by the scan" style={{ margin: '8px 0', overflowX: 'auto' }}>
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${hi - lo + 1}, minmax(22px, 1fr))`, gap: 2 }}>
      {Array.from({ length: hi - lo + 1 }, (_, k) => lo + k).map(t => <span key={t} style={cellStyle(t === query, t >= s && t <= e)}>{t}</span>)}
    </div>
    <figcaption>Student {longest} occupies {e - s + 1} minutes, from {s} to {e}, and the scan checks each one against query {query}.</figcaption>
  </figure>
}

// The single comparison that decides one student.
const Formula = () => <code>start &lt;= query &amp;&amp; query &lt;= end</code>

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id

  if (edgeExamples[id]) {
    const edge = runFor(scene, run)
    return <>
      <IntervalChart input={edge.input} />
      <Students run={edge} />
      <p role="status">Answer for this input: {edge.result}</p>
    </>
  }

  if (implementationPhases[id]) {
    const step = beat?.step
    return <>
      <IntervalChart input={run.input} current={step?.snapshot?.current ?? -1} />
      <Students run={run} current={step?.snapshot?.current ?? -1} />
      {step && <p role="status">Count so far: {step.snapshot.count}</p>}
    </>
  }

  if (id === 'problem-question') return <IntervalChart input={run.input} />

  if (id === 'problem-io') return <>
    <IntervalChart input={run.input} />
    <Students run={run} />
    <p role="status">Answer for this input: {run.result}</p>
  </>

  if (id === 'intuition-predicate') {
    const { start, end, query } = run.input
    return <>
      <p><Formula /></p>
      <IntervalChart input={run.input} current={0} />
      <p>For student 0, start &lt;= query is {String(start[0] <= query)} and query &lt;= end is {String(query <= end[0])}.</p>
    </>
  }

  if (id === 'intuition-independent') return <>
    <RunningCount input={run.input} />
    <p>The total is the sum of these 0s and 1s, so no student's answer depends on another's.</p>
  </>

  if (id === 'intuition-single-pass') {
    const n = run.input.start.length
    return <>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
        {run.input.start.map((_, i) => <span key={i} style={chipStyle(false)}>S{i} checked once</span>)}
      </div>
      <p>{n} students take {n} comparisons, one for each student.</p>
    </>
  }

  if (id === 'alt-minute-scan') return <MinuteWalk input={run.input} />

  if (id === 'alt-difference-array') return <DifferenceTimeline input={run.input} />

  if (id === 'alt-sort-events') return <SortedEvents input={run.input} />

  if (id === 'chosen-single-pass') return <>
    <RunningCount input={run.input} />
    <p role="status">Counter after the single pass: {run.result}</p>
  </>

  return null
}
