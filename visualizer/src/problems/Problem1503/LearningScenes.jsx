// Scenes for the guided story. Pictures come from the same ants and trace frames the walkthrough uses.
import { edgeCase, exitTimes, getLearningSteps as getSteps } from './learningSteps.js'

export const getLearningSteps = getSteps

// Sample plank for scenes shown before any run exists.
const SAMPLE = { length: 8, left: [1, 3], right: [5, 7] }
// Authored meeting: the ant at 4 walks left and the ant at 3 walks right, so they meet at 3.5 at time 0.5.
const MEET = { length: 8, left: [4], right: [3] }

const cell = hot => ({
  minWidth: 36, textAlign: 'center', padding: '4px 4px', borderRadius: 6, border: '1px solid var(--border)',
  background: hot ? 'var(--primary)' : 'var(--surface)', color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
})

const same = (a, b) => a.position === b.position && a.side === b.side

// Positions 0 to length as cells. Ants show their walking arrow and time; highlighted ants are shaded.
function PlankTrack({ input, highlight = [], label = 'Plank' }) {
  const cells = Array.from({ length: input.length + 1 }, (_, i) => i)
  const ants = exitTimes(input)
  return <figure aria-label={label} style={{ margin: '8px 0' }}>
    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
      {cells.map(position => {
        const here = ants.filter(ant => ant.position === position)
        const hot = here.some(ant => highlight.some(item => same(item, ant)))
        return <div key={position} data-position={position} style={cell(hot)}>
          <small>{position}</small>
          <div style={{ fontFamily: 'monospace', fontWeight: 700 }}>{here.map(ant => (ant.side === 'left' ? '←' : '→')).join(' ') || '·'}</div>
          {here.map((ant, k) => <small key={k} style={{ display: 'block' }}>{ant.time} unit{ant.time === 1 ? '' : 's'}</small>)}
        </div>
      })}
    </div>
  </figure>
}

// One bar per ant: its exit time out of the plank length. The slowest ant is shaded, or the list is sorted first.
function ExitBars({ input, sorted = false }) {
  const ants = exitTimes(input)
  if (!ants.length) return <p>No ants, so no ant falls off.</p>
  const top = Math.max(...ants.map(ant => ant.time))
  const rows = sorted ? [...ants].sort((a, b) => a.time - b.time) : ants
  const width = Math.max(1, input.length)
  return <div aria-label="Exit times" style={{ display: 'grid', gap: 4, margin: '8px 0' }}>
    {rows.map((ant, k) => <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <span style={{ fontFamily: 'monospace', minWidth: 130 }}>{ant.side} ant at {ant.position}</span>
      <div style={{ flex: 1, height: 14, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 4 }}>
        <div style={{ width: `${(ant.time / width) * 100}%`, height: '100%', borderRadius: 4, background: ant.time === top ? 'var(--primary)' : 'var(--border)' }} />
      </div>
      <strong>{ant.time}</strong>
    </div>)}
  </div>
}

// For each ant, the stretch it walks from its start to the end it falls off. Its length is the exit time.
function WalkBars({ input, sides = ['left', 'right'] }) {
  const ants = exitTimes(input).filter(ant => sides.includes(ant.side))
  if (!ants.length) return <p>No ant walks that way in this input.</p>
  const n = Math.max(1, input.length)
  return <div aria-label="Walk to the exit" style={{ margin: '8px 0' }}>
    {ants.map((ant, k) => {
      const start = ant.side === 'left' ? 0 : ant.position
      const end = ant.side === 'left' ? ant.position : input.length
      return <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
        <span style={{ fontFamily: 'monospace', minWidth: 130 }}>{ant.side} from {ant.position}</span>
        <div style={{ position: 'relative', flex: 1, height: 14, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 4 }}>
          <div style={{ position: 'absolute', top: 0, bottom: 0, left: `${(start / n) * 100}%`, width: `${((end - start) / n) * 100}%`, background: 'var(--primary)', borderRadius: 4 }} />
        </div>
        <strong>{ant.time}</strong>
      </div>
    })}
  </div>
}

// Progress bar for the answer so far, out of the plank length.
function AnswerMeter({ value, length }) {
  const width = Math.max(1, length ?? 1)
  return <div aria-label="Answer so far" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
    <span>Answer so far</span>
    <div style={{ flex: 1, height: 12, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 4 }}>
      <div style={{ width: `${(value / width) * 100}%`, height: '100%', background: 'var(--primary)', borderRadius: 4 }} />
    </div>
    <strong>{value}</strong>
  </div>
}

// The clock in half units, following the same bounce rule as the test oracle. Each row is one half-unit tick.
function halfStepRows(input) {
  const end = 2 * input.length
  let ants = [...input.left.map(p => ({ pos: 2 * p, dir: -1 })), ...input.right.map(p => ({ pos: 2 * p, dir: 1 }))]
  const rows = []
  // An ant already on the exit it walks toward falls at time 0, before any tick.
  const onExit = ants.filter(ant => (ant.dir < 0 && ant.pos <= 0) || (ant.dir > 0 && ant.pos >= end)).length
  if (onExit) rows.push({ time: 0, positions: [], fallen: onExit })
  ants = ants.filter(ant => !((ant.dir < 0 && ant.pos <= 0) || (ant.dir > 0 && ant.pos >= end)))
  let tick = 0
  while (ants.length && tick < 2 * input.length + 2) {
    tick++
    for (const ant of ants) ant.pos += ant.dir
    for (const ant of ants) if (ants.filter(other => other.pos === ant.pos).length > 1) ant.dir = -ant.dir
    const fallen = ants.filter(ant => ant.pos <= 0 || ant.pos >= end).length
    ants = ants.filter(ant => ant.pos > 0 && ant.pos < end)
    rows.push({ time: tick / 2, positions: ants.map(ant => `${ant.pos / 2}${ant.dir < 0 ? '←' : '→'}`), fallen })
  }
  return rows
}

function HalfStepClock({ input }) {
  const rows = halfStepRows(input)
  if (!rows.length) return <p>No ant is on the plank, so the clock never runs.</p>
  return <table className="guided-table" aria-label="Half-unit clock">
    <thead><tr><th>Time</th><th>Ants still on the plank</th><th>Fall off now</th></tr></thead>
    <tbody>{rows.map((row, k) => <tr key={k}>
      <td>{row.time}</td>
      <td>{row.positions.join('  ') || 'none'}</td>
      <td>{row.fallen}</td>
    </tr>)}</tbody>
  </table>
}

// Meetings predicted from the starting positions: a right-walker to the left of a left-walker closes in on it.
function MeetingList({ input }) {
  const meets = []
  for (const r of input.right) for (const l of input.left) if (r < l) meets.push({ time: (l - r) / 2, at: (l + r) / 2, r, l })
  meets.sort((a, b) => a.time - b.time)
  return <>
    <PlankTrack input={input} label="Starting ants" />
    {meets.length ? <table className="guided-table">
      <thead><tr><th>Time</th><th>Meet at</th><th>Right walker</th><th>Left walker</th></tr></thead>
      <tbody>{meets.map((meet, k) => <tr key={k}><td>{meet.time}</td><td>{meet.at}</td><td>from {meet.r}</td><td>from {meet.l}</td></tr>)}</tbody>
    </table> : <p>No right walker starts left of a left walker, so these starting positions show no first meeting.</p>}
  </>
}

function EdgeScene({ edge }) {
  const times = exitTimes(edge.input)
  return <>
    <PlankTrack input={edge.input} label="Edge plank" />
    <table className="guided-table">
      <thead><tr><th>Ant at</th><th>Walks</th><th>Time to fall</th></tr></thead>
      <tbody>{times.length ? times.map((ant, k) => <tr key={k}><td>{ant.position}</td><td>{ant.side}</td><td>{ant.time}</td></tr>)
        : <tr><td colSpan={3}>No ants</td></tr>}</tbody>
    </table>
    <p role="status">The largest time is {Math.max(0, ...times.map(ant => ant.time))}, which the solver returns as {edge.answer}.</p>
  </>
}

// One implementation frame: the plank, the ant being scanned, and the answer after it.
function FrameView({ frame }) {
  const snap = frame.snapshot ?? {}
  const input = { length: snap.length ?? 0, left: snap.left ?? [], right: snap.right ?? [] }
  const hot = snap.current === undefined ? [] : [{ position: snap.current, side: snap.side }]
  return <li>
    <p>{frame.message}</p>
    <PlankTrack input={input} highlight={hot} label="Scan state" />
    <AnswerMeter value={snap.answer ?? 0} length={input.length} />
  </li>
}

// The fixed meeting example with the real labels and the pass-through view. Both give the same fall times.
function PassThroughScene() {
  return <>
    <PlankTrack input={MEET} label="Meeting example" highlight={[{ position: 4, side: 'left' }, { position: 3, side: 'right' }]} />
    <table className="guided-table" aria-label="Real labels and pass-through">
      <thead><tr><th>View</th><th>Ant</th><th>Falls at time</th><th>Off the</th></tr></thead>
      <tbody>
        <tr><td>Real ants</td><td>starts at 4, turns at 3.5</td><td>5</td><td>right end</td></tr>
        <tr><td>Real ants</td><td>starts at 3, turns at 3.5</td><td>4</td><td>left end</td></tr>
        <tr><td>Pass through</td><td>left walker from 4</td><td>4</td><td>left end</td></tr>
        <tr><td>Pass through</td><td>right walker from 3</td><td>5</td><td>right end</td></tr>
      </tbody>
    </table>
    <p>Both views have fall times 4 and 5, so the last moment is 5 either way.</p>
  </>
}

export default function LearningScenes({ scene, beat, run }) {
  const edge = edgeCase(scene.id)
  if (edge) return <EdgeScene edge={edge} />
  const input = run?.input ?? SAMPLE
  const frames = run && beat?.step ? run.frames.filter(frame => frame.phase === beat.step.phase) : []

  if (scene.id.startsWith('impl-')) {
    if (!frames.length) return <p>This input does not reach this step, so no frame is drawn.</p>
    return <ol>{frames.map((frame, k) => <FrameView key={k} frame={frame} />)}</ol>
  }
  if (scene.id === 'plank-and-ants') return <PlankTrack input={input} label="Plank with ants" />
  if (scene.id === 'what-to-return') {
    const ants = exitTimes(input)
    const top = Math.max(0, ...ants.map(ant => ant.time))
    const last = ants.filter(ant => ant.time === top)
    return <>
      <PlankTrack input={input} highlight={last} label="Last ant" />
      <p>{last.length ? 'The shaded ant leaves last, so its time is the answer.' : 'No ants, so the answer is 0.'}</p>
    </>
  }
  if (scene.id === 'pass-through') return <PassThroughScene />
  if (scene.id === 'distance-decides') return <ExitBars input={input} />
  if (scene.id === 'mirror-right') return <>
    <PlankTrack input={input} label="Right ants" />
    <WalkBars input={input} sides={['right']} />
  </>
  if (scene.id === 'alt-brute-force') return <HalfStepClock input={input} />
  if (scene.id === 'alt-collision-events') return <MeetingList input={input} />
  if (scene.id === 'alt-sort-times') return <ExitBars input={input} sorted />
  if (scene.id === 'chosen-formula') return <>
    <PlankTrack input={input} label="Chosen formula" />
    <ExitBars input={input} />
    {run && <p>Largest exit time for this input: {run.result}</p>}
  </>
  return null
}
