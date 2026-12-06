// Guided-story scenes for Problem 362. Every picture reads the frames of the run it is given,
// so the drawing matches the code line that the frame's activeLine points to.
import { parseInput, buildTrace } from './algorithm.js'

// Scene ids in story order. The shared guide wiring lists these ids in its stages.
export const SCENE_IDS = [
  'input-output', 'expected-answer',
  'req-window-boundary', 'req-ordering',
  'impl-start', 'impl-hit', 'impl-cutoff', 'impl-evict', 'impl-count',
  'intuition-front-oldest',
  'edge-boundary-hit', 'edge-duplicate-times', 'edge-nothing-expired', 'edge-all-expired',
]

// Authored inputs for edge scenes. They are independent of any published example.
const edgeExamples = {
  'edge-boundary-hit': { label: 'A hit exactly at the cutoff', input: '{"hits":[3,6,10],"timestamp":11,"windowSize":5}' },
  'edge-duplicate-times': { label: 'Several hits share one time', input: '{"hits":[4,4,4,9],"timestamp":10,"windowSize":6}' },
  'edge-nothing-expired': { label: 'Every hit is still inside the window', input: '{"hits":[1,2,5],"timestamp":6,"windowSize":10}' },
  'edge-all-expired': { label: 'Every hit has expired', input: '{"hits":[2,3],"timestamp":20,"windowSize":5}' },
}

const SCENE_TEXT = {
  'input-output': 'The input is a list of request times in order, a query time, and a window length in seconds. The output is how many requests fall inside the window that ends at the query time.',
  'expected-answer': 'The answer counts only the hits newer than the cutoff and not after the query time. Hits that are too old are not part of the answer, even though they were recorded.',
  'req-window-boundary': 'The window runs from the cutoff, which is the query time minus the window length, up to the query time. The left end is open, so a hit exactly at the cutoff has already expired.',
  'req-ordering': 'Hits arrive in non-decreasing time order, and each query comes after the hits before it. That ordering is what lets the counter drop old hits from one end only.',
  'impl-start': 'The counter starts with an empty queue. No request has arrived yet, so there is nothing to count.',
  'impl-hit': 'Each request is added to the back of the queue. Because hits arrive in time order, the back always holds the newest hit.',
  'impl-cutoff': 'For a query, the cutoff is the query time minus the window length. Every hit at or before the cutoff has left the window.',
  'impl-evict': 'Only the front of the queue can be the oldest hit. If it is at or before the cutoff, it is removed. The loop stops at the first hit that is still inside the window.',
  'impl-count': 'Nothing expired is left in the queue, so its length is the number of hits in the window. The queue is not rebuilt, and the answer is read directly from its length.',
  'intuition-front-oldest': 'The front of the queue is the oldest hit. If that one is still inside the window, every hit behind it is newer, so nothing else needs to be checked.',
  'edge-boundary-hit': 'A hit that sits exactly on the cutoff has expired, because the window excludes its left end. The loop must remove it, not keep it.',
  'edge-duplicate-times': 'Hits with the same timestamp are separate requests. They all expire together, so the queue removes each of them in turn.',
  'edge-nothing-expired': 'When the oldest hit is newer than the cutoff, the loop does not remove anything. The answer is simply the size of the queue.',
  'edge-all-expired': 'When every hit is older than the cutoff, the queue empties and the answer is zero. Zero is a valid answer, not an error.',
}

const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-hit': frame => frame.phase === 'hit',
  'impl-cutoff': frame => frame.phase === 'cutoff',
  'impl-evict': frame => frame.phase === 'evict',
  'impl-count': frame => frame.phase === 'count',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with an empty queue, because no request has arrived yet.',
  'impl-hit': 'A request arrives, so its time joins the back of the queue.',
  'impl-cutoff': 'Compute the cutoff from the query time and the window length.',
  'impl-evict': 'Check the front of the queue. If it has expired, remove it, and stop at the first hit that is still inside the window.',
  'impl-count': 'The loop has finished. The queue holds exactly the hits in the window, so its length is the answer.',
}

// Returns one beat per frame for implementation scenes, and one beat for narrated scenes.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export function traceFor(input) {
  return buildTrace(parseInput(input))
}

const pct = (value, max) => `${(value / max) * 100}%`

// A number line of hits. Pending hits are dashed, queued hits are green, expired queued hits are amber,
// and evicted hits are struck through. The shaded band is the window (cutoff, timestamp].
function Timeline({ input, frame, label }) {
  const { hits, timestamp, windowSize } = input
  const max = Math.max(timestamp, 1, ...hits)
  const cutoff = frame?.cutoff ?? null
  const items = frame?.items ?? hits.map((time, index) => ({ time, index, status: 'pending' }))
  const current = frame?.hitIndex ?? null
  const dotColours = item => {
    if (item.status === 'pending') return { border: '1px dashed #9ca3af', background: 'transparent', color: '#6b7280' }
    if (item.status === 'evicted') return { border: '2px solid #dc2626', background: '#fee2e2', color: '#991b1b', textDecoration: 'line-through' }
    if (cutoff !== null && item.time <= cutoff) return { border: '2px solid #d97706', background: '#fde68a', color: '#0f172a' }
    return { border: '2px solid #059669', background: '#10b981', color: '#fff' }
  }
  return <figure aria-label={label} style={{ margin: '8px 0' }}>
    <div style={{ position: 'relative', height: 58, border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface)' }}>
      {cutoff !== null && <div style={{ position: 'absolute', top: 0, bottom: 0, left: pct(Math.max(cutoff, 0), max), width: pct(timestamp - Math.max(cutoff, 0), max), background: 'rgba(59,130,246,0.15)' }} />}
      {items.map(item => <span key={item.index}
        style={{ position: 'absolute', top: 14, left: pct(item.time, max), transform: 'translateX(-50%)', width: 22, height: 22, borderRadius: '50%', fontSize: 10, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: current === item.index ? '0 0 0 3px #fbbf24' : 'none', ...dotColours(item) }}
        title={`hit ${item.index + 1} at ${item.time} (${item.status})`}>{item.index + 1}</span>)}
      <span style={{ position: 'absolute', bottom: 2, left: pct(timestamp, max), transform: 'translateX(-50%)', fontSize: 10, fontWeight: 700, color: '#1e40af' }}>query {timestamp}</span>
    </div>
    <figcaption style={{ fontSize: 11, color: 'var(--text-muted)' }}>
      Window: {cutoff === null ? `not computed yet (length ${windowSize})` : `(${cutoff}, ${timestamp}] for a length of ${windowSize}`}
    </figcaption>
  </figure>
}

// The queue as chips, oldest on the left. Expired chips are amber.
function QueueChips({ frame }) {
  const queue = frame?.queue ?? []
  const cutoff = frame?.cutoff ?? null
  if (!queue.length) return <p><em>queue is empty</em></p>
  return <div aria-label="Queue" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    <span>Queue, oldest first:</span>
    {queue.map((time, index) => <span key={`${index}-${time}`} style={{
      padding: '2px 8px', borderRadius: 4, fontFamily: 'monospace', fontWeight: 700,
      border: `1px solid ${cutoff !== null && time <= cutoff ? '#d97706' : '#86efac'}`,
      background: cutoff !== null && time <= cutoff ? '#fef3c7' : '#f0fdf4',
      color: cutoff !== null && time <= cutoff ? '#92400e' : '#15803d',
    }}>{time}</span>)}
  </div>
}

// The frame's state: timeline, queue, and the answer once the count frame is reached.
function Snapshot({ input, frame }) {
  return <>
    <Timeline input={input} frame={frame} label="Hit timeline" />
    <QueueChips frame={frame} />
    {frame?.result !== null && frame?.result !== undefined && <p>Answer so far: <output>{frame.result}</output></p>}
  </>
}

function FinalSnapshot({ run }) {
  const frame = run.frames[run.frames.length - 1]
  return <Snapshot input={run.input} frame={frame} />
}

function EdgeScene({ id }) {
  const example = edgeExamples[id]
  const sample = traceFor(example.input)
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <FinalSnapshot run={sample} />
  </section>
}

// Chips for the request times in arrival order, each with the time it arrived at.
function OrderChips({ run }) {
  return <div aria-label="Arrival order" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {run.input.hits.map((time, index) => <span key={index} style={{ padding: '2px 8px', border: '1px solid var(--border)', borderRadius: 4, fontFamily: 'monospace' }}>
      #{index + 1}: {time}
    </span>)}
    {run.input.hits.length === 0 && <em>no hits recorded</em>}
  </div>
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id
  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeScene id={id} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    {id === 'input-output' ? <Timeline input={run.input} frame={null} label="Input hits" /> : <FinalSnapshot run={run} />}
  </>

  if (id === 'req-window-boundary') {
    const cutoffFrame = run.frames.find(frame => frame.phase === 'cutoff')
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <Timeline input={run.input} frame={cutoffFrame} label="Window boundary" />
    </>
  }

  if (id === 'req-ordering') return <>
    <p>{SCENE_TEXT[id]}</p>
    <OrderChips run={run} />
  </>

  if (id.startsWith('impl-')) {
    const frame = beat?.frame ?? run.frames[0]
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <Snapshot input={run.input} frame={frame} />
    </>
  }

  if (id === 'intuition-front-oldest') {
    const frame = run.frames.find(item => item.phase === 'cutoff') ?? run.frames[run.frames.length - 1]
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <QueueChips frame={frame} />
    </>
  }

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
