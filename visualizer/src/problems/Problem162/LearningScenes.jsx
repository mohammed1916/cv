// Guided-learning scenes for Find Peak Element. Every picture is drawn from the frames of the same run
// the walkthrough uses, so each scene matches the pseudocode line it names.
import { buildTrace, parseInput } from './algorithm'

const BAR_MAX_H = 110

// Authored sample for the edge scene. It is our own input, not a copied example.
const EDGE_INPUT = '[5,4,3]'

// Narration for each scene. Each beat is two to four sentences and names the code line it explains.
export const SCENE_TEXT = {
  'input-output': 'The input is a list of integers where neighbouring values differ. The output is the index of one peak, meaning a value strictly greater than its neighbours. A value beyond either end counts as minus infinity, so an end can be a peak.',
  'start-window': 'Line 2 sets lo to the first index and hi to the last index. The whole array is the search window at the start. Any peak in the array is still possible, so nothing is discarded yet.',
  'probe-middle': 'Line 4 picks the middle index of the window with floor division. The bars that are not in the window are faded out, and the middle bar is outlined. Reading mid tells us which side of the window to keep.',
  'compare-neighbour': 'Line 5 compares nums[mid] with its right neighbour nums[mid + 1]. The two bars are highlighted with their values. If the left one is smaller, the array rises here and must turn down somewhere to the right.',
  'climb-right': 'Line 6 moves lo to mid + 1 because the array rises from mid to mid + 1. A peak must exist strictly to the right, so the left half, including mid, is discarded. The window shrinks.',
  'stay-left': 'Line 8 moves hi to mid because nums[mid] is not lower than its right neighbour. Then mid can be a peak, or a peak lies to its left. The right half is discarded and mid stays inside the window as the new right end.',
  'peak-found': 'Line 9 returns lo. The loop stopped because lo and hi now point to the same index, so the window holds one index. That index is a peak, and it is the answer.',
  'edge-end-peak': 'An end of the array can still be a peak. In the example, the first value is greater than its only neighbour, and the virtual minus infinity on the left is not needed for the answer. The search still lands on index 0 by moving hi toward the falling side.',
}

// Scene id -> the trace frames it draws. Scenes with no frame filter draw the whole input.
export const SCENE_FILTERS = {
  'start-window': frame => frame.phase === 'init',
  'probe-middle': frame => frame.phase === 'probe' && frame.compare == null,
  'compare-neighbour': frame => frame.compare != null,
  'climb-right': frame => frame.phase === 'climb',
  'stay-left': frame => frame.phase === 'descend',
  'peak-found': frame => frame.phase === 'done',
}

const MESSAGE_SCENES = Object.keys(SCENE_FILTERS)

function traceFor(input) {
  return buildTrace(parseInput(input))
}

// Picks the frames for a scene from the current run. The edge scene always uses its own authored sample.
function framesFor(scene, run) {
  if (scene.id === 'edge-end-peak') {
    const sample = traceFor(EDGE_INPUT)
    return { run: sample, frames: sample.frames }
  }
  const filter = SCENE_FILTERS[scene.id]
  return { run, frames: filter ? run.frames.filter(filter) : [] }
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  if (scene.id === 'edge-end-peak') {
    const sample = traceFor(EDGE_INPUT)
    return [{ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${sample.frames.at(-1).message}`, frame: sample.frames.at(-1) }]
  }
  if (scene.id === 'input-output') return [{ title: scene.title, narration: SCENE_TEXT[scene.id] }]
  if (!MESSAGE_SCENES.includes(scene.id)) return []
  const frames = run.frames.filter(SCENE_FILTERS[scene.id])
  return frames.map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.message}`, frame }))
}

// Draws the array as bars. The search window, the middle index and the compared pair are each marked,
// and every mark is also stated in text below the bars.
function WindowBars({ frame, values, peakIndex = null }) {
  const max = Math.max(...values)
  const min = Math.min(...values)
  const span = max - min || 1
  const lo = frame?.lo ?? 0
  const hi = frame?.hi ?? values.length - 1
  const mid = frame?.mid ?? null
  const pair = frame?.compare ? [mid, mid + 1] : []
  return <div aria-label="Array bars" style={{ display: 'grid', gridTemplateColumns: `repeat(${values.length}, minmax(34px, 1fr))`, gap: 4, alignItems: 'end', overflowX: 'auto' }}>
    {values.map((value, index) => {
      const height = 10 + Math.round(((value - min) / span) * BAR_MAX_H)
      const inWindow = index >= lo && index <= hi
      const isPeak = peakIndex === index
      const isMid = mid === index
      const isPair = pair.includes(index)
      const label = [
        isPeak ? 'peak' : '',
        isMid ? 'mid' : '',
        isPair && !isMid ? 'neighbour' : '',
        !inWindow && peakIndex == null ? 'outside' : '',
      ].filter(Boolean).join(', ')
      return <div key={index} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', opacity: !inWindow && peakIndex == null ? 0.3 : 1 }}>
        <div aria-label={`index ${index}${label ? `, ${label}` : ''}`} style={{
          width: '70%', height, minHeight: 8, borderRadius: '4px 4px 0 0',
          background: isPeak ? '#22c55e' : isMid ? '#a78bfa' : isPair ? '#c4b5fd' : 'var(--surface, #ede9fe)',
          border: `${isPeak || isMid || isPair ? 2 : 1}px solid ${isPeak ? '#15803d' : '#7c3aed'}`,
        }} />
        <div style={{ fontSize: 12, fontWeight: 700, marginTop: 4, fontFamily: 'monospace' }}>{value}</div>
        <div style={{ fontSize: 11, color: 'var(--text-muted, #64748b)' }}>{index}</div>
        {label && <div style={{ fontSize: 10, color: 'var(--text-muted, #64748b)' }}>{label}</div>}
      </div>
    })}
  </div>
}

function WindowLine({ frame, values }) {
  const lo = frame.lo
  const hi = frame.hi
  return <p style={{ margin: '6px 0' }}>
    Window: lo = <output>{lo}</output>, hi = <output>{hi}</output>
    {frame.mid != null && <> , mid = <output>{frame.mid}</output> (value {values[frame.mid]})</>}.
  </p>
}

function CompareLine({ compare }) {
  if (!compare) return null
  return <p style={{ margin: '6px 0' }}>
    {compare.left.label} = <output>{compare.left.value}</output>, {compare.right.label} = <output>{compare.right.value}</output>.
    The test {compare.left.value} {compare.op} {compare.right.value} is {compare.op === '<' ? 'true' : 'false'}. {compare.verdict}
  </p>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (id === 'input-output') {
    const values = run.input
    return <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <WindowBars frame={{ lo: 0, hi: values.length - 1, mid: null }} values={values} />
      <p style={{ margin: 0 }}>The whole array is {values.length} value{values.length === 1 ? '' : 's'}. The answer is any index whose value beats both neighbours.</p>
    </div>
  }

  const { run: source, frames } = framesFor(scene, run)
  if (!frames.length) return <p>This step does not run for the current input.</p>

  if (id === 'peak-found' || id === 'edge-end-peak' && frames.at(-1).phase === 'done') {
    const last = frames.at(-1)
    return <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <WindowBars frame={{ lo: last.result, hi: last.result, mid: null }} values={last.values} peakIndex={last.result} />
      <p style={{ margin: 0 }}>Returned index <output>{last.result}</output>, with value {last.values[last.result]}.</p>
    </div>
  }

  return <ol style={{ paddingLeft: 0, listStyle: 'none', margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
    {frames.map((frame, index) => <li key={index} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <WindowBars frame={frame} values={frame.values ?? source.input} />
      <WindowLine frame={frame} values={frame.values ?? source.input} />
      <CompareLine compare={frame.compare} />
    </li>)}
  </ol>
}
