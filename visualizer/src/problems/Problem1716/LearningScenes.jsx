// Scene pictures for the guided story. The deposit calendar is a week-by-weekday grid. Implementation scenes draw the
// real snapshot of each trace frame, so the grid matches the code line being explained.
import { depositOn, getLearningSteps as narrate } from './learningSteps.js'

export { getLearningSteps } from './learningSteps.js'

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

// Grid for the fixed teaching examples: days 0..to (0-based), using the same deposit rule as the trace.
function weeksThrough(to) {
  const weeks = []
  let total = 0
  for (let d = 0; d <= to; d++) {
    const week = Math.floor(d / 7)
    if (!weeks[week]) weeks[week] = []
    const amount = depositOn(d)
    weeks[week][d % 7] = amount
    total += amount
  }
  return { weeks, total }
}

// Week rows by weekday columns. `hot` marks the day being explained; days from..to are in focus.
function WeekGrid({ weeks, total, hot = -1, from = 0, to = -1 }) {
  const rows = weeks.length ? weeks : [[]]
  return <figure aria-label="Deposit calendar" style={{ margin: '8px 0' }}>
    <table style={{ borderCollapse: 'collapse', fontFamily: 'monospace' }}>
      <thead><tr><th />{DAYS.map(day => <th key={day} style={{ padding: '2px 6px' }}>{day}</th>)}</tr></thead>
      <tbody>{rows.map((row, w) => <tr key={w}>
        <th style={{ padding: '2px 6px', textAlign: 'left' }}>Week {w + 1}</th>
        {DAYS.map((_, c) => {
          const day = w * 7 + c
          const amount = row?.[c]
          const tone = day === hot ? 'hot' : day >= from && day <= to ? 'focus' : undefined
          return <td key={c} className="guided-learning__piece" data-tone={tone} style={{
            minWidth: 34, textAlign: 'center', padding: '4px 6px',
            fontWeight: tone === 'hot' ? 700 : 400,
          }}>{amount ?? ''}</td>
        })}
      </tr>)}</tbody>
    </table>
    <figcaption>Running total: <output>{total}</output></figcaption>
  </figure>
}

// A fixed teaching picture: days 0..to, with days from..to in focus and one optional hot day.
function FixedGrid({ to, hot = -1, from = 0 }) {
  const { weeks, total } = weeksThrough(to)
  return <WeekGrid weeks={weeks} total={total} hot={hot} from={from} to={to} />
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const beats = narrate({ scene, run })
  let picture = null

  if (id.startsWith('impl-')) {
    // One beat per trace frame; the picture shows the first beat's frame snapshot, the walkthrough steps through the rest.
    const frame = beats[0]?.step
    if (frame) {
      picture = <WeekGrid weeks={frame.snapshot.weeks} total={frame.snapshot.total} hot={frame.day ?? -1} />
    }
  } else if (id === 'edge-first-day') picture = <FixedGrid to={0} hot={0} />
  else if (id === 'edge-end-of-first-week') picture = <FixedGrid to={6} from={0} />
  else if (id === 'edge-first-higher-monday') picture = <FixedGrid to={7} hot={7} from={6} />
  else if (id === 'req-partial-week') picture = <FixedGrid to={12} from={7} />
  else if (id === 'req-monday-reset') picture = <FixedGrid to={7} hot={7} from={6} />
  else if (id === 'req-week-block') picture = <FixedGrid to={13} from={0} />
  else if (id === 'intuition-daily-step') picture = <FixedGrid to={6} from={0} />
  else if (id === 'intuition-monday-reset') picture = <FixedGrid to={8} hot={7} from={5} />
  else if (id === 'req-total-not-last') picture = <FixedGrid to={7} hot={7} from={6} />

  return <>
    {(id.startsWith('impl-') ? beats.slice(0, 1) : beats).map((beat, i) => <p key={i}>{beat.narration}</p>)}
    {picture}
  </>
}
