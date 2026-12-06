// Scenes for the guided story. Every picture is drawn from the frame the walkthrough is showing, or from an authored sample run.
import './Problem359Scene.css'
import { buildTrace, parseInput } from './algorithm.js'

// Authored sample inputs (original, not from any statement). Used when the current run lacks the case a scene shows.
const BOUNDARY_INPUT = '{"requests":[{"timestamp":1,"message":"x"},{"timestamp":4,"message":"x"},{"timestamp":5,"message":"x"}],"threshold":3}'
const INDEPENDENT_INPUT = '{"requests":[{"timestamp":0,"message":"a"},{"timestamp":1,"message":"b"},{"timestamp":2,"message":"a"}],"threshold":5}'

const sample = text => buildTrace(parseInput(text))

// Which trace frames each implementation scene shows. Each frame already carries its own narration in `why`.
export const FRAME_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-request': frame => frame.phase === 'request_arrives',
  'impl-lookup': frame => frame.phase === 'check_exists',
  'impl-accept-new': frame => frame.phase === 'new_message',
  'impl-accept-expired': frame => frame.phase === 'cooldown_expired',
  'impl-discard': frame => frame.phase === 'cooldown_active',
  'impl-done': frame => frame.phase === 'done',
}

export const SCENE_TEXT = {
  'input-output': 'The input is a list of timestamped messages in non-decreasing time order, plus a threshold. The output is the list of messages that are printed, in the order they were printed.',
  'expected-answer': 'A request is printed only when its message has never been printed, or when the gap since its last printed copy is at least the threshold. A rejected request does not change the recorded time.',
  'req-independent': 'Each message has its own timer. A repeat of one message does not start or reset the timer of a different message, so both can be printed close together.',
  'req-boundary': 'The rule is inclusive at the threshold. A gap equal to the threshold is accepted, and a smaller gap is rejected.',
  'impl-start': 'Start with an empty log. Nothing has been printed, so the first request for any message will be accepted.',
  'impl-request': 'Take the next request in time order and read its timestamp and message. Only that message\'s recorded time matters for the decision.',
  'impl-lookup': 'Look the message up in the log. If it is missing, it has never been printed; otherwise compute the gap since its last printed copy.',
  'impl-accept-new': 'The message has no recorded time, so it is printed. Its timestamp is stored so later copies can be measured from it.',
  'impl-accept-expired': 'The gap has reached the threshold, so the message is printed again. Its recorded time moves to the current timestamp.',
  'impl-discard': 'The gap is still below the threshold, so this copy is dropped. The recorded time stays where it was, so the wait is measured from the last real print.',
  'impl-done': 'Every request has been decided. The printed list holds the accepted messages, in order.',
  'chosen-strategy': 'One hash map of last printed times, plus one pass over the requests, decides every request. Each decision is a constant-time lookup, so the total work is linear in the number of requests.',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = FRAME_FILTERS[scene.id]
  if (filter) return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: frame.why, frame }))
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

// Decision for each request index, from the frames before `stop`. Used to colour the timeline up to the current request.
function decisionsBefore(frames, stop) {
  const decisions = []
  for (const frame of frames) {
    if (frame === stop) break
    if (frame.decision && frame.index >= 0) decisions[frame.index] = frame.decision
  }
  return decisions
}

// Requests on a time axis. The current request is bold; earlier requests show their accept or reject verdict.
function Timeline({ requests, threshold, current, decisions }) {
  if (!requests.length) return null
  const times = requests.map(request => request.timestamp)
  const low = Math.min(...times)
  const span = Math.max(1, Math.max(...times) - low)
  return <section aria-label="Request timeline">
    <h4>Timeline (threshold {threshold})</h4>
    <div className="lr-timeline">
      {requests.map((request, index) => {
        const isCurrent = index === current
        const verdict = decisions[index]
        return <div key={index} className={`lr-tick${isCurrent ? ' lr-tick--current' : ''}${!isCurrent && verdict ? ' lr-tick--past' : ''}`}
          style={{ left: `${((request.timestamp - low) / span) * 90 + 5}%` }}>
          <span className={`lr-dot${verdict === 'accept' ? ' lr-dot--accept' : verdict === 'reject' ? ' lr-dot--reject' : ''}`} />
          <span className="lr-label">{request.message}@{request.timestamp}</span>
        </div>
      })}
    </div>
  </section>
}

// The recorded last-print times at this point in the run, with the time each message is free again.
function Log({ rows }) {
  if (!rows.length) return <p className="lr-muted">Empty: no message has been printed yet.</p>
  return <table className="lr-table">
    <thead><tr><th>Message</th><th>Last printed</th><th>Free again at</th></tr></thead>
    <tbody>{rows.map(row => <tr key={row.key}><td>{row.key}</td><td>{row.lastTime}</td><td>{row.nextAllowed}</td></tr>)}</tbody>
  </table>
}

// The comparison the code makes for a cooldown check, written with the frame's own numbers.
function Compare({ frame }) {
  if (!frame.compare) return null
  const { left, right, op, verdict } = frame.compare
  return <p className="lr-decision-line"><output>{left.label} {left.value} {op} {right.label} {right.value}</output> {verdict}</p>
}

function Verdict({ decision }) {
  if (!decision) return null
  return <p className={`lr-decision${decision === 'accept' ? ' lr-decision--accept' : ' lr-decision--reject'}`}>{decision.toUpperCase()}</p>
}

// One frame of the run: the current request, the log at that moment, and the decision if this frame makes one.
function FrameView({ frame, run }) {
  const decisions = decisionsBefore(run.frames, frame)
  if (frame.decision) decisions[frame.index] = frame.decision
  return <>
    <Timeline requests={run.input.requests} threshold={run.input.threshold} current={frame.index} decisions={decisions} />
    <section aria-label="Print log">
      <h4>Recorded last print times</h4>
      <Log rows={frame.log} />
    </section>
    <Compare frame={frame} />
    <Verdict decision={frame.decision} />
    <p>{frame.message}</p>
  </>
}

// Authored sample run: shows the boundary (gap equal to the threshold) with its own numbers.
function BoundaryExample() {
  const run = sample(BOUNDARY_INPUT)
  const frame = run.frames.find(item => item.phase === 'cooldown_expired')
  return <>
    <p>In this sample, message x arrives at 1, 4 and 5, with threshold 3.</p>
    <FrameView frame={frame} run={run} />
    <p>The gap of 3 is accepted, and the gap of 1 is rejected.</p>
  </>
}

// Authored sample run: two messages with their own timers.
function IndependentExample() {
  const run = sample(INDEPENDENT_INPUT)
  const frame = run.frames.filter(item => item.phase === 'cooldown_active')[0]
  return <>
    <p>In this sample, a at 0, b at 1 and a at 2, with threshold 5.</p>
    <FrameView frame={frame} run={run} />
    <p>b was never printed, so its own timer does not matter. The second a is still inside its own window.</p>
  </>
}

function Outcome({ run }) {
  return <>
    <Timeline requests={run.input.requests} threshold={run.input.threshold} current={-1} decisions={run.frames.reduce((acc, frame) => {
      if (frame.decision && frame.index >= 0) acc[frame.index] = frame.decision
      return acc
    }, [])} />
    <p>Printed for the current input: <output>{run.result.length ? run.result.join(', ') : 'nothing'}</output></p>
  </>
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id

  if (FRAME_FILTERS[id]) {
    const frame = beat?.frame
    if (!frame) return <p>This step does not run for the current input.</p>
    return <>
      <p>{beat.narration}</p>
      <FrameView frame={frame} run={run} />
    </>
  }

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-independent') return <>
    <p>{SCENE_TEXT[id]}</p>
    <IndependentExample />
  </>

  if (id === 'req-boundary') return <>
    <p>{SCENE_TEXT[id]}</p>
    <BoundaryExample />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
