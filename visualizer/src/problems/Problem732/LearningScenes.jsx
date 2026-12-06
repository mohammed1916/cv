// Scenes for the guided story. Every picture is drawn from frames of the same trace the walkthrough uses.
import IntervalView from '../../components/shared/IntervalView'
import { intervalView } from '../../components/shared/intervalModel.js'
import SegtreeView from '../../components/shared/SegtreeView'

// Map a scene to the trace phase it narrates. Unknown scene ids fall back to the whole trace.
function phaseOf(scene) {
  const id = String(scene?.id ?? '')
  if (/empty|start|setup|prepare|init/.test(id)) return 'start'
  if (/add|book|insert|marker|sweep|peak|overlap|update/.test(id)) return 'add'
  if (/done|answer|result|return|final/.test(id)) return 'done'
  return null
}

const span = ([a, b]) => `[${a}, ${b})`

// Running totals along the sorted markers of a frame, plus the first point where the peak is reached.
function sweep(delta) {
  let running = 0
  let peak = 0
  let peakAt = null
  const totals = delta.map(([p, d]) => {
    running += d
    if (running > peak) { peak = running; peakAt = p }
    return [p, running]
  })
  return { totals, peak, peakAt }
}

const NARRATION = {
  start: () => 'Nothing is booked yet, so no moment of time is covered by any booking and the busiest overlap is 0. Each booking will drop a +1 marker where it begins and a -1 marker where it ends.',
  add: frame => {
    const [s, e] = frame.attempt
    const { peakAt } = sweep(frame.delta)
    const before = frame.compare?.right?.value ?? 0
    const grew = frame.best > before
    const where = peakAt === null ? '' : ` The running total first reaches ${frame.best} at time ${peakAt}.`
    return `Booking ${frame.op + 1} covers ${span(frame.attempt)}: a +1 marker goes at ${s} and a -1 marker at ${e}. Walking the ${frame.delta.length} markers from left to right and adding them up tells how many bookings cover each stretch of time.${where} ${grew ? `That beats the previous peak of ${before}, so the answer rises to ${frame.best}.` : `That matches the previous peak of ${before}, so the answer stays ${frame.best}.`}`
  },
  done: frame => `All ${frame.result.length} bookings are in. Recording the peak after each one gives [${frame.result.join(', ')}]; the busiest moment of the whole calendar is covered by ${frame.best} booking${frame.best === 1 ? '' : 's'} at once.`,
}

// Beats for one scene. Each beat keeps the trace frame it draws, so the picture and the words agree.
export function getLearningSteps({ scene, run }) {
  if (!scene) return []
  if (!run?.frames?.length) return []
  const phase = phaseOf(scene)
  const frames = run.frames.filter(frame => (phase ? frame.phase === phase : true))
  if (!frames.length) return []
  return frames.map(frame => {
    const narrate = NARRATION[frame.phase] ?? (() => frame.message)
    return { title: scene.title, narration: narrate(frame), frame }
  })
}

export default function CalendarOverlapScene({ beat, run }) {
  const frame = beat?.frame ?? run?.frames?.at(-1)
  if (!run || !frame) return <p>Enter valid input to see this scene.</p>
  const count = frame.op === null || frame.op === undefined ? 0 : frame.op + 1
  const shown = run.input.slice(0, count)
  const events = frame.delta.map(([pos, d]) => ({ pos, delta: d, label: d > 0 ? `+${d}` : `${d}` }))
  const { interval } = intervalView({
    title: 'Bookings so far and their +1 / -1 markers',
    intervals: shown.map(([start, end], i) => ({ start, end, label: span([start, end]), role: frame.phase === 'add' && i === shown.length - 1 ? 'current' : 'kept' })),
    events, eventIndex: events.length - 1, note: frame.message,
  })
  const { totals, peak } = sweep(frame.delta)
  return <>
    {interval ? <IntervalView {...interval} /> : <p>{shown.length} bookings so far; too many to draw on one line.</p>}
    {frame.seg && <SegtreeView {...frame.seg} />}
    {totals.length > 0 && totals.length <= 40 && <table aria-label="Sweep of running totals">
      <thead><tr><th>Time</th><th>Marker</th><th>Bookings covering</th></tr></thead>
      <tbody>{totals.map(([p, r], i) => <tr key={p} aria-current={r === peak && peak > 0 ? 'true' : undefined}>
        <td>{p}</td><td>{frame.delta[i][1] > 0 ? `+${frame.delta[i][1]}` : frame.delta[i][1]}</td><td>{r === peak && peak > 0 ? <strong>{r}</strong> : r}</td>
      </tr>)}</tbody>
    </table>}
    <output aria-label="Maximum overlap">
      {frame.phase === 'start' ? 'Maximum overlap: 0' : frame.phase === 'done' ? `Answers: [${frame.result.join(', ')}]` : `Booking ${span(frame.attempt)} returns ${frame.best}`}
    </output>
  </>
}
