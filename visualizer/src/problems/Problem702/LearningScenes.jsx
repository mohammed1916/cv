// Guided-story scenes for Search in a Sorted Array of Unknown Size. Every picture is drawn from a frame
// of buildTrace, so the probed index, the value read and the [left, right] range match the solver exactly.
import { buildTrace } from './algorithm.js'

const BEYOND = 2147483647

// Scene ids. This folder has no storyGuide.json yet, so the ids are declared here and exported.
export const SCENES = [
  { id: 'problem-goal', title: 'Searching without knowing the length' },
  { id: 'intuition-doubling', title: 'Why doubling finds an upper bound fast' },
  { id: 'build-start', title: 'Start with the range [0, 1]' },
  { id: 'build-expand', title: 'Double the probe until it reaches the target' },
  { id: 'build-search', title: 'Binary search inside the bounded range' },
  { id: 'done', title: 'Report the index or -1' },
  { id: 'edge-past-end', title: 'Target larger than every value' },
  { id: 'edge-first', title: 'Target sits at index 0' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

const TEXT = {
  'problem-goal': 'The numbers are sorted and distinct, but we are never told how many there are. The only operation is asking the reader for the value at some index; asking past the end gives back an enormous sentinel instead of failing. We want the index holding the target, or -1 if it is absent, using as few reads as possible.',
  'intuition-doubling': 'Reason first: binary search needs a right edge that is known to be at or beyond the target. Probing 1, 2, 4, 8, ... reaches such an edge after about log2(position) reads, because every probe at least doubles the distance covered. The sentinel past the end is larger than any real value, so the doubling always stops. The previous probe was still below the target, so the target can only sit between the previous probe and the current one.',
}

// Authored edge inputs (not from the problem statement). Each expected answer is checked against the solver.
const EDGE_CASES = {
  'edge-past-end': { input: { arr: [2, 4, 6, 8, 10], target: 50 }, answer: -1 },
  'edge-first': { input: { arr: [-5, 1, 7, 9], target: -5 }, answer: 0 },
}

function sceneTitle(scene) {
  return SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
}

const shownValue = value => (value === BEYOND ? 'the past-the-end sentinel' : value)

function startNarration(frame, target) {
  return `Nothing has been read yet. The search keeps two indices, left = ${frame.left} and right = ${frame.right}. The first question to the reader is whether index ${frame.right} already holds something at least ${target}.`
}

function expandNarration(frame, target) {
  if (frame.value < target) {
    return `The reader returns ${shownValue(frame.value)} at index ${frame.probe}, still below ${target}. Everything up to this index is smaller than the target, so left jumps to ${frame.probe} and right doubles to ${frame.probe * 2}.`
  }
  return `The reader returns ${shownValue(frame.value)} at index ${frame.probe}, which is at least ${target}. Doubling stops: the target, if present, lies in the index range [${frame.left}, ${frame.right}]. That took ${frame.reads.length} read(s).`
}

const span = (a, b) => (a === b ? `Index ${a} is` : `Indices ${a} through ${b} are`)

function searchNarration(frame, target) {
  const mid = frame.probe
  const range = `The live range is [${frame.left}, ${frame.right}], so the midpoint is index ${mid}`
  if (frame.value === target) return `${range}, which holds ${target}. The search ends with index ${mid}.`
  if (frame.value < target) return `${range}, which holds ${shownValue(frame.value)}, smaller than ${target}. ${span(frame.left, mid)} ruled out, so the low end moves to ${mid + 1}.`
  return `${range}, which holds ${shownValue(frame.value)}, larger than ${target}. ${span(mid, frame.right)} ruled out, so the high end moves to ${mid - 1}.`
}

function doneNarration(frame, target) {
  if (frame.result === -1) return `The low end ${frame.left} has passed the high end ${frame.right}, so no index is left to check: ${target} is not present and the answer is -1. Total reads: ${frame.reads.length}.`
  return `Index ${frame.result} holds ${target}, so it is returned. Total reads: ${frame.reads.length}, which grows only with the logarithm of the target's position.`
}

function narrate(frame, target) {
  if (frame.phase === 'start') return startNarration(frame, target)
  if (frame.phase === 'expand') return expandNarration(frame, target)
  if (frame.phase === 'search') return searchNarration(frame, target)
  return doneNarration(frame, target)
}

function beatsFor(frames, title, target) {
  return frames.map(frame => ({ title, narration: narrate(frame, target), frame }))
}

// Pure beat list. Frames always come from buildTrace: the current run, or a checked authored edge input.
export function getLearningSteps({ scene, run }) {
  const id = scene?.id
  const title = sceneTitle(scene ?? {})
  if (TEXT[id]) return [{ title, narration: TEXT[id], frame: null }]
  if (EDGE_CASES[id]) {
    const { input, answer } = EDGE_CASES[id]
    const trace = buildTrace(input)
    if (trace.result !== answer) throw new Error(`Edge scene ${id} expects ${answer}, solver gives ${trace.result}`)
    return beatsFor(trace.frames, title, input.target).map(beat => ({ ...beat, run: trace }))
  }
  const frames = run?.frames ?? []
  const target = run?.input?.target
  const phaseFor = { 'build-start': 'start', 'build-expand': 'expand', 'build-search': 'search', done: 'done' }
  if (phaseFor[id]) return beatsFor(frames.filter(f => f.phase === phaseFor[id]), title, target)
  // Unknown scene id: show the whole run so the scene is never empty.
  return beatsFor(frames, title, target)
}

// One row of cells: real values, then a sentinel cell for every read past the end.
function ReaderPicture({ arr, frame }) {
  const reads = new Set(frame?.reads ?? [])
  const count = Math.max(arr.length, ...(frame?.reads ?? []).map(i => i + 1))
  const inRange = i => frame && frame.phase !== 'start' && i >= frame.left && i <= frame.right
  const cell = 44
  const width = count * cell + 20
  return <svg role="img" aria-label={`Reader cells 0 to ${count - 1}, probe at ${frame?.probe ?? 'none'}`} width={width} height={96} viewBox={`0 0 ${width} 96`} style={{ maxWidth: '100%' }}>
    {Array.from({ length: count }, (_, i) => {
      const x = 10 + i * cell
      const past = i >= arr.length
      const active = frame?.probe === i
      const found = frame?.phase === 'done' && frame.result === i
      const known = reads.has(i)
      const fill = found ? '#2e7d32' : active ? 'var(--primary, #6d28d9)' : inRange(i) ? 'rgba(109, 40, 217, 0.15)' : 'var(--surface, #fff)'
      const ink = found || active ? '#fff' : 'currentColor'
      return <g key={i}>
        <rect x={x} y={24} width={cell - 4} height={36} rx="4" fill={fill} stroke="currentColor" strokeWidth={known ? 2 : 1} strokeDasharray={past ? '4 3' : undefined} opacity={known || inRange(i) || active ? 1 : 0.55} />
        <text x={x + (cell - 4) / 2} y={47} textAnchor="middle" fontSize="12" fill={ink}>{known ? (past ? '∞' : arr[i]) : '?'}</text>
        <text x={x + (cell - 4) / 2} y={76} textAnchor="middle" fontSize="10" fill="currentColor">{i}</text>
        {frame && frame.phase !== 'start' && i === frame.left && <text x={x + (cell - 4) / 2} y={16} textAnchor="middle" fontSize="10" fill="currentColor">lo</text>}
        {frame && i === frame.right && i !== frame.left && <text x={x + (cell - 4) / 2} y={16} textAnchor="middle" fontSize="10" fill="currentColor">hi</text>}
        {frame && frame.phase === 'start' && i === frame.right && <text x={x + (cell - 4) / 2} y={92} textAnchor="middle" fontSize="9" fill="currentColor">first probe</text>}
      </g>
    })}
  </svg>
}

function BeatView({ beat, arr }) {
  const { frame } = beat
  return <li style={{ marginBottom: 12 }}>
    <p><strong>{frame?.message}</strong></p>
    <ReaderPicture arr={arr} frame={frame} />
    {frame && <p>Indices read so far: {frame.reads.length ? frame.reads.join(', ') : 'none'}. Range: <output>[{frame.left}, {frame.right}]</output></p>}
    <p>{beat.narration}</p>
  </li>
}

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  if (!beats.length) return <p>{run ? 'This step does not occur for the current input.' : 'No valid input.'}</p>
  const pictured = beats.filter(beat => beat.frame)
  if (!pictured.length) return <>{beats.map((beat, index) => <p key={index}>{beat.narration}</p>)}</>
  return <>
    <h3>{beats[0].title}</h3>
    {beats[0].run && <p><em>This scene uses a separate authored input so the case can be seen on its own.</em></p>}
    <ol>{pictured.map((beat, index) => <BeatView key={index} beat={beat} arr={(beat.run ?? run).arr} />)}</ol>
  </>
}
