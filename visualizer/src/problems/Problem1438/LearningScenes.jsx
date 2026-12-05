// Scenes for the guided story. Each picture is drawn from a trace frame or from a fixed edge-case input.
import { buildTrace, parseInput } from './algorithm'
import { EDGE_CASES, getLearningSteps } from './learningSteps'

export { getLearningSteps }

const chip = { minWidth: 38, padding: '4px 6px', textAlign: 'center', fontFamily: 'monospace', border: '1px solid var(--border)', borderRadius: 6, color: 'var(--text)', background: 'var(--surface2)' }

function Values({ nums, from = -1, to = -1 }) {
  return <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '6px 0' }}>
    {nums.map((value, i) => <span key={i} style={{ ...chip, borderColor: i >= from && i <= to ? 'var(--primary)' : 'var(--border)', borderWidth: i >= from && i <= to ? 2 : 1 }}>{value}<br /><small>[{i}]</small></span>)}
  </div>
}

function Queue({ label, indices, nums }) {
  return <div style={{ color: 'var(--text)', marginBottom: 6 }}>
    <small>{label}</small>
    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
      {indices.length ? indices.map(i => <span key={i} style={chip}>{nums[i]}<br /><small>[{i}]</small></span>) : <em>empty</em>}
    </div>
  </div>
}

// The window cells are filled, and its ends are marked l and r. Small cells fit long timelines.
function WindowCells({ nums, from = -1, to = -1, l = -1, r = -1, small = false, label = 'Values' }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '6px 0' }}>
    {nums.map((value, i) => {
      const inside = i >= from && i <= to
      const marks = [i === l ? 'l' : '', i === r ? 'r' : ''].filter(Boolean).join(' ')
      return <span key={i} style={{
        ...chip, minWidth: small ? 24 : 38, padding: small ? '2px 3px' : '4px 6px',
        background: inside ? 'var(--primary)' : 'var(--surface2)',
        color: inside ? 'var(--on-primary, #fff)' : 'var(--text)', fontWeight: inside ? 700 : 400,
      }}>{value}<br /><small>[{i}]{marks ? ` ${marks}` : ''}</small></span>
    })}
  </div>
}

// The trace frame where the best length was recorded. Its window is the answer window.
function bestFrameOf(run) {
  return run.frames.find(f => f.phase === 'record' && f.snapshot.right !== null && f.snapshot.right - f.snapshot.left + 1 === run.result)
}

// Shows the max queue before and after one new value, and which candidates the new value removed.
function QueueChange({ nums, before, after, right }) {
  const dropped = before.filter(i => !after.includes(i))
  return <div>
    <p>New value {nums[right]} enters at index {right}.</p>
    <Queue label="Max queue before" indices={before} nums={nums} />
    <Queue label="Max queue after" indices={after} nums={nums} />
    <p>{dropped.length ? `Dropped because they are not larger than the new value: ${dropped.map(i => `index ${i} (value ${nums[i]})`).join(', ')}.` : 'Nothing was dropped at this step.'}</p>
  </div>
}

// Edge scenes use their fixed input, so the answer and the highlighted window come from the same trace.
function EdgeScene({ beat }) {
  if (beat.text) {
    let message
    try { parseInput(beat.text); message = 'The parser accepted this input.' } catch (error) { message = error.message }
    return <><p>Input: <code>{beat.text}</code></p><p role="alert">{message}</p></>
  }
  const trace = buildTrace(beat.input)
  const found = trace.frames.find(f => f.phase === 'record' && f.snapshot.right !== null && f.snapshot.right - f.snapshot.left + 1 === trace.result)
  return <>
    <p>nums = [{beat.input.nums.join(', ')}], limit = {beat.input.limit}</p>
    <Values nums={beat.input.nums} from={found.snapshot.left} to={found.snapshot.right} />
    <p role="status">Answer: {trace.result}</p>
    <p>{beat.narration}</p>
  </>
}

function ImplementationScene({ beat, run }) {
  const { snapshot: s } = beat.step
  return <>
    <p>{beat.narration}</p>
    <Values nums={run.input.nums} from={s.left} to={s.right ?? -1} />
    <Queue label="Max queue (front is the window maximum)" indices={s.maxQueue} nums={run.input.nums} />
    <Queue label="Min queue (front is the window minimum)" indices={s.minQueue} nums={run.input.nums} />
  </>
}

// Visual for each text scene, drawn from the run's frames. Scenes not listed here show their narration only.
function sceneVisual(id, run) {
  const nums = run.input.nums
  const limit = run.input.limit
  const best = bestFrameOf(run)
  const left = best ? best.snapshot.left : -1
  const right = best ? best.snapshot.right : -1
  const frames = run.frames
  switch (id) {
    case 'expected-result':
      return <>
        <WindowCells nums={nums} from={left} to={right} l={left} r={right} label="Answer window" />
        <p role="status">Answer for this input: {run.result}</p>
      </>
    case 'window-check': {
      if (!best) return null
      const { maxValue, minValue } = best.snapshot
      return <>
        <WindowCells nums={nums} from={left} to={right} l={left} r={right} label="Window being checked" />
        <p>Max {maxValue} minus min {minValue} gives a spread of {maxValue - minValue}, which is at most the limit {limit}.</p>
      </>
    }
    case 'monotone-queue': {
      // The first extend step where the new value removes an earlier max candidate.
      const k = frames.findIndex((f, i) => f.phase === 'extend' && f.snapshot.right !== null && i > 0
        && frames[i - 1].snapshot.maxQueue.some(j => !f.snapshot.maxQueue.includes(j)))
      if (k < 0) return <p>No value in this input removes an earlier candidate from the max queue.</p>
      const f = frames[k]
      return <>
        <WindowCells nums={nums} from={f.snapshot.right} to={f.snapshot.right} label="New value" />
        <QueueChange nums={nums} before={frames[k - 1].snapshot.maxQueue} after={f.snapshot.maxQueue} right={f.snapshot.right} />
      </>
    }
    case 'left-only-moves-forward': {
      const rows = frames.filter(f => f.phase === 'record' && f.snapshot.right !== null)
      const leftMoves = frames.filter(f => f.phase === 'shrink').length
      return <>
        {rows.map((f, k) => <WindowCells key={k} nums={nums} from={f.snapshot.left} to={f.snapshot.right}
          l={f.snapshot.left} r={f.snapshot.right} small label={`Window after index ${f.snapshot.right}`} />)}
        <p>The right end moved {nums.length} times and the left end moved {leftMoves} times, so neither pointer ever goes back.</p>
      </>
    }
    case 'brute-force': {
      const n = nums.length
      const fits = (i, j) => {
        const part = nums.slice(i, j + 1)
        return Math.max(...part) - Math.min(...part) <= limit
      }
      return <>
        <div aria-label="Slice grid" style={{ display: 'grid', gridTemplateColumns: `repeat(${n}, 12px)`, gap: 2, margin: '6px 0' }}>
          {nums.flatMap((_, i) => nums.map((__, j) => <span key={`${i}-${j}`} title={j >= i ? `slice ${i} to ${j}` : undefined} style={{
            width: 12, height: 12, borderRadius: 2,
            background: j < i ? 'transparent' : fits(i, j) ? 'var(--primary)' : 'var(--surface2)',
            border: j < i ? 'none' : '1px solid var(--border)',
          }} />))}
        </div>
        <p>Row is the start index and column is the end index. Each filled cell is a slice that fits the limit. The brute force checks all {n * (n + 1) / 2} slices, scanning each one for its largest and smallest value.</p>
      </>
    }
    case 'sorted-window': {
      if (!best) return null
      const sorted = nums.slice(left, right + 1).sort((a, b) => a - b)
      const last = sorted.length - 1
      return <>
        <div aria-label="Sorted window" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '6px 0' }}>
          {sorted.map((value, k) => <span key={k} style={{ ...chip, borderColor: k === 0 || k === last ? 'var(--primary)' : 'var(--border)', borderWidth: k === 0 || k === last ? 2 : 1 }}>{value}</span>)}
        </div>
        <p>The ordered set holds these {sorted.length} values in order, so the smallest is {sorted[0]} and the largest is {sorted[last]}, a spread of {sorted[last] - sorted[0]}.</p>
      </>
    }
    case 'rescan-window': {
      // The window that was invalid just before the first shrink step.
      const shrink = frames.find(f => f.phase === 'shrink')
      if (!shrink) return <p>This input never makes a window invalid, so no rescan is needed.</p>
      const from = shrink.snapshot.left - 1
      const to = shrink.snapshot.right
      const scanned = nums.slice(from, to + 1)
      return <>
        <WindowCells nums={nums} from={from} to={to} l={from} r={to} label="Window that must be rescanned" />
        <p>A rescan reads all {scanned.length} values from index {from} to {to}, finding the max {Math.max(...scanned)} and the min {Math.min(...scanned)} from scratch.</p>
      </>
    }
    case 'chosen-deques': {
      if (!best) return null
      const { maxQueue, minQueue, maxValue, minValue } = best.snapshot
      return <>
        <Queue label="Max queue at the best window (front is the maximum)" indices={maxQueue} nums={nums} />
        <Queue label="Min queue at the best window (front is the minimum)" indices={minQueue} nums={nums} />
        <p>The front of the max queue is {maxValue} and the front of the min queue is {minValue}, so both extremes are read without a scan.</p>
      </>
    }
    default:
      return null
  }
}

export default function LearningScenes({ scene, beat, run }) {
  const current = beat ?? getLearningSteps({ scene, run })[0]
  if (!current) return null
  if (EDGE_CASES[scene.id]) return <EdgeScene beat={{ ...current, input: EDGE_CASES[scene.id].input, text: EDGE_CASES[scene.id].text ?? null }} />
  if (current.step && run) return <ImplementationScene beat={current} run={run} />
  return <>
    <p>{current.narration}</p>
    {scene.id === 'input-output' && run && <Values nums={run.input.nums} />}
    {run && sceneVisual(scene.id, run)}
  </>
}
