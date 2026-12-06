// Scenes for the guided story. Every picture is drawn from the trace frames returned by buildTrace.
import { buildTrace } from './algorithm.js'

export const LEADER = 'color-mix(in srgb, var(--success) 35%, var(--surface2))'
const CHANGED_BG = 'color-mix(in srgb, var(--primary) 30%, var(--surface2))'

const shown = value => (Number.isFinite(value) ? String(value) : 'empty')

// Frames before the scan starts have no previous frame; compare against an empty state instead.
function previousFrame(run, index) {
  return index > 0 ? run.frames[index - 1] : null
}

// Describes what one scan frame changed compared with the frame before it.
function scanNarration(run, index) {
  const frame = run.frames[index]
  const before = previousFrame(run, index)
  const topBefore = before ? before.top : [-Infinity, -Infinity, -Infinity]
  const lowBefore = before ? before.low : [Infinity, Infinity]
  const topChanged = frame.top.some((v, i) => v !== topBefore[i])
  const lowChanged = frame.low.some((v, i) => v !== lowBefore[i])
  const topText = topChanged ? 'enters the three largest' : 'stays outside the three largest'
  const lowText = lowChanged ? 'enters the two smallest' : 'stays outside the two smallest'
  return `The value ${frame.value} ${topText}, and it ${lowText}. Each list is kept in order, so the largest values stay at the front of the top list and the smallest at the front of the low list.`
}

// Builds the beats from the real trace: one beat for the start, one per value read, and one for the final comparison.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const beats = []
  run.frames.forEach((frame, index) => {
    if (frame.phase === 'start') {
      beats.push({ title: scene.title, narration: 'Before reading any value, the top list and the low list are empty. Each new value is compared against them and may replace one entry.', frame })
    } else if (frame.phase === 'scan') {
      beats.push({ title: scene.title, narration: scanNarration(run, index), frame })
    } else if (frame.phase === 'done') {
      const winner = frame.candidateA >= frame.candidateB ? 'the three largest' : 'two smallest times the largest'
      beats.push({ title: scene.title, narration: `Multiply the three largest values to get ${frame.candidateA}. Multiply the two smallest values by the largest to get ${frame.candidateB}. The larger one, from ${winner}, is ${frame.result}.`, frame })
    }
  })
  return beats
}

// Shows the input row with the value just read marked, and the two lists the trace keeps.
function ListBoard({ run, frame }) {
  return <>
    <div role="img" aria-label="Input values" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {run.input.map((value, index) => {
        const isCurrent = frame.phase === 'scan' && index === scanIndex(run, frame)
        return <div key={index} style={{ minWidth: 40, padding: '4px 8px', fontFamily: 'monospace', textAlign: 'center', boxSizing: 'border-box', color: 'var(--text)', border: isCurrent ? '2px solid var(--primary)' : '1px solid var(--border)', background: isCurrent ? CHANGED_BG : 'var(--surface)' }}>
          <div>{value}</div>
          <small style={{ color: 'var(--text-muted)' }}>{index}</small>
        </div>
      })}
    </div>
    <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', marginTop: 10 }}>
      <div aria-label="Three largest">
        <strong>Three largest</strong>
        <ol style={{ margin: '4px 0', paddingLeft: 20 }}>
          {frame.top.map((value, i) => <li key={i} style={{ fontFamily: 'monospace', background: Number.isFinite(value) ? LEADER : 'transparent', padding: '2px 6px' }}>{shown(value)}</li>)}
        </ol>
      </div>
      <div aria-label="Two smallest">
        <strong>Two smallest</strong>
        <ol style={{ margin: '4px 0', paddingLeft: 20 }}>
          {frame.low.map((value, i) => <li key={i} style={{ fontFamily: 'monospace', background: Number.isFinite(value) ? LEADER : 'transparent', padding: '2px 6px' }}>{shown(value)}</li>)}
        </ol>
      </div>
    </div>
  </>
}

// The position of the value read by this frame, counting the frames before it.
function scanIndex(run, frame) {
  const position = run.frames.indexOf(frame)
  return position > 0 ? position - 1 : -1
}

export default function LearningScenes({ scene, beat, run: sceneRun }) {
  const run = beat?.run ?? sceneRun
  if (!run) return <p>Enter valid input to see this scene.</p>
  const frame = beat?.frame ?? run.frames[run.frames.length - 1]
  if (!frame) return <p role="status">{beat?.narration ?? 'Nothing to show for this step.'}</p>

  if (frame.phase === 'done') {
    return <>
      <ListBoard run={run} frame={frame} />
      <p role="status">Three largest product: <strong>{frame.candidateA}</strong>. Two smallest times largest: <strong>{frame.candidateB}</strong>. Result: <strong>{frame.result}</strong>.</p>
    </>
  }
  return <>
    <ListBoard run={run} frame={frame} />
    <p role="status">{beat?.narration ?? frame.message}</p>
  </>
}
