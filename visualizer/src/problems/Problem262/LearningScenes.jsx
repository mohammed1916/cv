// Scenes for the guided story of Trips and Users (SQL, simulated). Every picture is drawn from the same run
// the walkthrough uses: the ban list, the trip being read, and the per-day counters in each frame.
import { rateOf } from './algorithm'

const SCENE_TEXT = {
  'input-output': 'The input is two lists: trips and users. A trip has a client, a driver, a status and a request day. A user has an id and a banned flag. The output has one row per day with the cancellation rate, rounded to two decimals.',
  'expected-answer': 'The answer is one rate per request day among the trips that remain after banned parties are removed. A rate is cancelled trips divided by all remaining trips on that day.',
  'req-banned-filter': 'A trip is dropped when its client or its driver is banned. The dropped trip changes no counter at all, so its day can still be missing from the answer.',
  'req-half-up': 'Rates are rounded half-up to two decimals. One cancelled trip out of eight is exactly 0.125, which rounds up to 0.13. The code does this with integer arithmetic, so no floating-point rounding can change the result.',
  'impl-ban-list': 'First, collect the ids of users whose banned flag is Yes. This set is checked for every trip that follows.',
  'impl-skip': 'When the client or the driver is in the ban set, the trip is skipped. Nothing is added to any day.',
  'impl-count': 'Otherwise the trip is added to its request day. The total goes up by one, and the cancelled count goes up too when the status is not completed.',
  'impl-done': 'Every trip has been read, so each day has its final counts. Each rate is cancelled divided by total, rounded half-up.',
}

const CELL = { padding: '3px 8px', borderRadius: 4, border: '1px solid var(--border)', fontFamily: 'monospace', fontSize: 12 }

// Ban list: the users whose banned flag is Yes.
function BanList({ banned }) {
  if (!banned.length) return <p><em>No user is banned, so no trip is removed.</em></p>
  return <div aria-label="Ban list" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {banned.map(id => <span key={id} style={{ ...CELL, background: '#fee2e2', color: '#991b1b', borderColor: '#fca5a5' }}>user {id}</span>)}
  </div>
}

// The trips in input order. The current trip is highlighted; trips already read and excluded are struck through.
function TripList({ trips, frame }) {
  const banned = new Set(frame.banned)
  const current = frame.index ?? -1
  return <ol aria-label="Trips in input order" style={{ margin: '8px 0', paddingLeft: 22, fontSize: 12, display: 'flex', flexDirection: 'column', gap: 3 }}>
    {trips.map((trip, index) => {
      const seen = index <= current || frame.phase === 'done'
      const excluded = seen && (banned.has(trip.client_id) || banned.has(trip.driver_id))
      const style = {
        padding: '2px 4px', borderRadius: 3,
        background: index === current ? '#fef3c7' : 'transparent',
        fontWeight: index === current ? 700 : 400,
        textDecoration: excluded ? 'line-through' : 'none',
        opacity: excluded ? 0.5 : 1,
      }
      return <li key={index} style={style}>
        {trip.request_at} client {trip.client_id} · driver {trip.driver_id} · {trip.status}
        {excluded ? ' (excluded: banned party)' : ''}
      </li>
    })}
  </ol>
}

// Per-day counters at this frame. The rate column appears only when the frame is the final one.
function DayCounters({ daily, output }) {
  if (!daily.length) return <p><em>No counted trips yet.</em></p>
  return <table aria-label="Day counters" style={{ borderCollapse: 'collapse', fontSize: 12, margin: '8px 0' }}>
    <thead><tr>{['day', 'cancelled', 'total', 'rate'].map(h => <th key={h} style={{ ...CELL, textAlign: 'right' }}>{h}</th>)}</tr></thead>
    <tbody>{daily.map(row => {
      const rate = output ? output.find(entry => entry.day === row.day)?.rate : null
      return <tr key={row.day}>
        <td style={CELL}>{row.day}</td>
        <td style={{ ...CELL, textAlign: 'right' }}>{row.cancelled}</td>
        <td style={{ ...CELL, textAlign: 'right' }}>{row.total}</td>
        <td style={{ ...CELL, textAlign: 'right' }}>{rate != null ? rate.toFixed(2) : '-'}</td>
      </tr>
    })}</tbody>
  </table>
}

// Replays one implementation step: shows the frames of this phase, each with its own picture.
function FrameSteps({ run, phase, text }) {
  const frames = run.frames.filter(frame => frame.phase === phase)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <>
    <p>{text}</p>
    <ol style={{ paddingLeft: 20 }}>{frames.map((frame, k) => <li key={k} style={{ marginBottom: 10 }}>
      <p>{frame.message}</p>
      {phase === 'init' && <BanList banned={frame.banned} />}
      {phase !== 'init' && phase !== 'done' && <TripList trips={run.input[0]} frame={frame} />}
      {phase === 'count' && frame.compare && <p aria-label="Status check">
        {frame.compare.left.label} is <output>{frame.compare.left.value}</output>, compared with
        {' '}{frame.compare.right.label.toLowerCase()} <output>{frame.compare.right.value}</output>:
        {' '}{frame.compare.verdict}
      </p>}
      {phase === 'done' && <TripList trips={run.input[0]} frame={frame} />}
      <DayCounters daily={frame.daily} output={phase === 'done' ? frame.output : null} />
    </li>)}</ol>
  </>
}

// Final answer for the current input: one rate per day.
function Outcome({ run }) {
  const rows = run.result ?? []
  return <>
    <p>Result for the current input:</p>
    {rows.length === 0
      ? <p><output>no days remain</output></p>
      : <table aria-label="Result rows" style={{ borderCollapse: 'collapse', fontSize: 12 }}>
        <thead><tr>{['day', 'rate'].map(h => <th key={h} style={{ ...CELL, textAlign: 'right' }}>{h}</th>)}</tr></thead>
        <tbody>{rows.map(row => <tr key={row.day}>
          <td style={CELL}>{row.day}</td>
          <td style={{ ...CELL, textAlign: 'right' }}><output>{row.rate.toFixed(2)}</output></td>
        </tr>)}</tbody>
      </table>}
  </>
}

// A worked rounding example that the code computes the same way as the real rate.
function RoundingExample() {
  const cancelled = 1
  const total = 8
  const exact = cancelled / total
  return <table aria-label="Rounding example" style={{ borderCollapse: 'collapse', fontSize: 12, margin: '8px 0' }}>
    <tbody>
      <tr><td style={CELL}>cancelled / total</td><td style={CELL}>{cancelled} / {total} = {exact}</td></tr>
      <tr><td style={CELL}>rounded half-up</td><td style={CELL}><output>{rateOf(cancelled, total).toFixed(2)}</output></td></tr>
    </tbody>
  </table>
}

// Filters the trace the way the steps do, so the scene names the frames the walkthrough shows.
export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <TripsSummary run={run} />
  </>

  if (id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-banned-filter') return <>
    <p>{SCENE_TEXT[id]}</p>
    <FrameSteps run={run} phase="skip" text="A skipped trip leaves every counter as it was." />
  </>

  if (id === 'req-half-up') return <>
    <p>{SCENE_TEXT[id]}</p>
    <RoundingExample />
  </>

  if (id === 'impl-ban-list') return <FrameSteps run={run} phase="init" text={SCENE_TEXT[id]} />
  if (id === 'impl-skip') return <FrameSteps run={run} phase="skip" text={SCENE_TEXT[id]} />
  if (id === 'impl-count') return <FrameSteps run={run} phase="count" text={SCENE_TEXT[id]} />
  if (id === 'impl-done') return <FrameSteps run={run} phase="done" text={SCENE_TEXT[id]} />

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}

// Trips and users as given in the current input, so the reader sees what the frames refer to.
function TripsSummary({ run }) {
  const [trips, users] = run.input
  const banned = users.filter(user => user.banned === 'Yes').map(user => user.users_id)
  return <>
    <p>This input has {trips.length} trip(s) and {users.length} user(s). Banned user ids: {banned.length ? banned.join(', ') : 'none'}.</p>
  </>
}

// Step list used by the guided walkthrough. Each entry names one scene and its narration.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phaseFilters = { 'impl-ban-list': 'init', 'impl-skip': 'skip', 'impl-count': 'count', 'impl-done': 'done' }
  const phase = phaseFilters[scene.id]
  if (phase) {
    const frames = run.frames.filter(frame => frame.phase === phase)
    return frames.map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}
