// Guided story scenes for Problem 346. Every picture is drawn from the same trace frames the code walkthrough steps through.
import { buildTrace, parseInput } from './algorithm.js'

const IMPLEMENTATION_PHASES = {
  'impl-init': 'init',
  'impl-append': 'enqueue',
  'impl-evict': 'evict',
  'impl-average': 'average',
  'impl-done': 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-init': 'Start with an empty window and a running sum of 0. The size limit is stored, but no value has arrived yet.',
  'impl-append': 'Each call adds its value to the back of the window and to the running sum. The window may now be longer than its limit.',
  'impl-evict': 'When the window is longer than its limit, the oldest value at the front leaves, and it is subtracted from the sum.',
  'impl-average': 'The average is the running sum divided by the number of values currently in the window. That count is the window length, not the limit.',
  'impl-done': 'Every call has produced an average, so the stored answers are the outputs in call order.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The class receives a window size once, then gets one number per call. Each call returns the average of the most recent numbers, up to that size. The output is one average for every call, in order.',
  'expected-answer': 'Each average covers only the values that are still inside the window at that call. A value that has been pushed out of the window must not affect later averages. The running sum makes each call fast.',
  'intuition-divide-by-count': 'Early calls have fewer values than the size limit. Dividing by the limit would make those averages too small, so the divisor is the number of values actually in the window.',
  'intuition-running-sum': 'Keeping a running sum means the average never needs to re-add the whole window. A new value adds to the sum, and an evicted value is subtracted from it.',
  'edge-window-filling': 'With a size of 4 and only two calls, the window never overflows. Both averages divide by the count so far, which is 1 and then 2.',
  'edge-size-one': 'With a size of 1, the window holds only the newest value after every call. Each average is therefore just the value that was passed in.',
  'chosen-strategy': 'The window is a queue with a running sum. Each call does one append, at most one removal from the front, and one division, so each call is O(1) amortised time, with O(size) space for the window.',
}

const EDGE_EXAMPLES = {
  'edge-window-filling': { label: 'Window not yet full', input: { size: 4, stream: [5, 7] } },
  'edge-size-one': { label: 'Size one', input: { size: 1, stream: [6, -2, 9] } },
}

const phaseOf = frame => frame.phase

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = IMPLEMENTATION_PHASES[scene.id]
  if (phase) {
    return run.frames
      .filter(frame => phaseOf(frame) === phase)
      .map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

// Stream strip: the live window is bracketed, evicted values are greyed out, and the current call is outlined.
function StreamStrip({ stream, frame }) {
  const end = frame.callIndex
  const start = end >= 0 ? end + 1 - frame.window.length : 0
  const removedAt = frame.phase === 'evict' && frame.removed !== null ? start - 1 : -1
  return <div aria-label="Stream" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {stream.map((value, index) => {
      const inWindow = end >= 0 && index >= start && index <= end
      const gone = index <= end && !inWindow
      const current = index === end
      return <span key={index} style={{
        display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 36, padding: '4px 6px', borderRadius: 6,
        fontFamily: 'monospace', border: current ? '3px solid var(--primary)' : '1px solid var(--border)',
        background: inWindow ? 'var(--primary)' : 'var(--surface)',
        color: inWindow ? 'var(--on-primary, #fff)' : 'var(--text)',
        opacity: gone ? 0.4 : 1, textDecoration: gone ? 'line-through' : 'none',
      }} data-removed={index === removedAt ? 'true' : undefined}>
        <b>{value}</b><small style={{ fontSize: '0.7em' }}>#{index}</small>
      </span>
    })}
  </div>
}

// The window queue, oldest value at the left, with the running sum and the divisor shown beside it.
function WindowQueue({ size, frame }) {
  return <section aria-label="Window queue">
    <p>Window queue (limit {size}), oldest on the left:</p>
    <div style={{ display: 'flex', gap: 4, minHeight: 34, alignItems: 'center' }}>
      {frame.window.length === 0 ? <em>empty</em>
        : frame.window.map((value, index) => <span key={`${index}-${value}`} style={{
          padding: '4px 8px', borderRadius: 4, fontFamily: 'monospace', fontWeight: 700,
          border: index === 0 ? '3px solid var(--primary)' : '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)',
        }}>{value}</span>)}
    </div>
    <p>Running sum = <output>{frame.total}</output>, divisor = <output>{frame.window.length}</output> (values in window)</p>
  </section>
}

function ReturnedAverages({ run, frame }) {
  return <section aria-label="Averages returned">
    <p>Averages returned so far ({frame.results.length} of {run.result.length}):</p>
    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
      {frame.results.length === 0 ? <em>no calls yet</em>
        : frame.results.map((avg, index) => <output key={index} style={{ padding: '3px 7px', borderRadius: 4, border: '1px solid var(--border)' }}>{Number(avg.toFixed(3))}</output>)}
    </div>
  </section>
}

function FrameVisual({ run, frame }) {
  return <>
    <StreamStrip stream={run.input.stream} frame={frame} />
    <WindowQueue size={run.input.size} frame={frame} />
    {frame.average !== null && <p>Returned average: <output>{Number(frame.average.toFixed(5))}</output></p>}
    <ReturnedAverages run={run} frame={frame} />
  </>
}

// Authored edge example: its own trace, so the scene shows a case the current input may not reach.
function EdgeExample({ scene }) {
  const example = EDGE_EXAMPLES[scene.id]
  if (!example) return null
  const sample = buildTrace(parseInput(JSON.stringify(example.input)))
  const last = sample.frames[sample.frames.length - 1]
  const lastAverage = sample.frames.filter(f => f.phase === 'average').pop()
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong> (size {example.input.size}, stream {example.input.stream.join(', ')})</p>
    <FrameVisual run={sample} frame={lastAverage ?? last} />
  </section>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_PHASES[id]) {
    const frames = run.frames.filter(frame => phaseOf(frame) === IMPLEMENTATION_PHASES[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      <FrameVisual run={run} frame={frame} />
    </li>)}</ol>
  }

  if (EDGE_EXAMPLES[id]) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ReturnedAverages run={run} frame={run.frames[run.frames.length - 1]} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
