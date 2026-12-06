// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

const LIMIT = 2147483647

// Authored edge inputs. Each one is tied to an edge scene so the scene can show it.
export const edgeExamples = [
  { sceneId: 'edge-one', label: 'Smallest value', input: '1' },
  { sceneId: 'edge-square', label: 'An odd square', input: '49' },
  { sceneId: 'edge-between', label: 'Between two squares', input: '50' },
  { sceneId: 'edge-large', label: 'Largest allowed value', input: String(LIMIT) },
]

// Implementation scenes show the trace frames that match one phase of the loop.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-range': frame => frame.phase === 'setup',
  'impl-mid': frame => frame.phase === 'compute-mid',
  'impl-square': frame => frame.phase === 'compute-square',
  'impl-right': frame => frame.phase === 'search-right',
  'impl-left': frame => frame.phase === 'search-left',
  'impl-done': frame => frame.phase === 'found' || frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start by reading num and checking the edge case num = 1.',
  'impl-range': 'Set the search range to the whole span from 1 to num, because any root must fall inside it.',
  'impl-mid': 'Take the midpoint of the current range with integer division. This is the one guess we test in this pass.',
  'impl-square': 'Square the guess and compare it with num. The comparison decides which half of the range can still hold the root.',
  'impl-right': 'The square is below num, so the root must be larger. Move left just past the guess and keep the right end.',
  'impl-left': 'The square is above num, so the root must be smaller. Move right just before the guess and keep the left end.',
  'impl-done': 'The loop has ended. Either a guess squared exactly to num, or the range ran out of values.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is one whole number num from 1 to 2^31 - 1. The output is true when some whole number multiplied by itself gives exactly num, and false otherwise. The method may not call a built-in square root.',
  'expected-answer': 'The answer depends only on whether a whole root exists. A root that is not whole, such as the square root of 50, does not count, so the answer for 50 is false.',
  'req-root-range': 'If num is a perfect square, its root r satisfies 1 <= r <= num, because r is at least 1 and r squared cannot exceed num when r is at most num. So the root can be searched inside that range.',
  'req-integer-root': 'Squares of whole numbers are spaced further apart as the numbers grow. That means at most one whole guess can match num, and every guess either matches, lands below, or lands above.',
  'edge-one': 'With num = 1, the root is 1 itself because 1 × 1 = 1. The code returns true before any search, which keeps the range from starting empty.',
  'edge-square': 'In 49, the midpoint search lands exactly on 7, and 7 × 7 equals 49. The answer is true, and the loop stops at the first exact match.',
  'edge-between': 'In 50, the search narrows until the range is empty. No whole number squares to 50, so the answer is false. This case shows why the empty range is a real stopping point.',
  'edge-large': 'For the largest allowed value, the range starts near two billion, so the search needs about thirty halvings at most. Early guesses square to far more than num, but they still land on the correct side of it, so the answer is false after the range empties.',
  'intuition-halve': 'Each guess removes half of the remaining range. After about log2(num) guesses, the range is empty or the root has been found. This is why the search is fast even for very large inputs.',
  'intuition-square-direction': 'Squaring is increasing for positive numbers, so a square below num means every smaller guess is also too small. The search can discard the whole lower part, and the same logic holds for the upper part.',
  'alt-linear-scan': 'A simpler method tries every candidate from 1 upward until its square reaches or passes num. That is correct, but the number of tries grows with the root, so it takes O(sqrt n) time. Binary search needs O(log n).',
  'chosen-strategy': 'Binary search on the root keeps one range and one guess at a time. It runs in O(log n) time and O(1) space, and it never calls a square root function.',
}

export function traceFor(input) {
  return buildTrace(parseInput(input))
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    const frames = run.frames.filter(filter)
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

// A number line from 1 to num. The search range is shaded and the left, mid and right guesses are marked.
function NumberLine({ num, left, right, mid }) {
  const span = Math.max(1, num - 1)
  const pos = value => (num === 1 ? 0 : ((value - 1) / span) * 100)
  const hasRange = left !== null && right !== null && left <= right
  return <div aria-label={`Search range on 1 to ${num}`} style={{ position: 'relative', height: 56, margin: '8px 6px' }}>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 22, height: 4, borderRadius: 2, background: 'var(--border)' }} />
    {hasRange && <div style={{ position: 'absolute', top: 18, height: 12, borderRadius: 6, background: '#dbeafe', left: `${pos(left)}%`, width: `${Math.max(1, pos(right) - pos(left))}%` }} />}
    {left !== null && <span style={markerStyle(pos(left), 0, '#15803d')}>L {left}</span>}
    {mid !== null && mid !== undefined && <span style={markerStyle(pos(mid), 17, '#a16207')}>M {mid}</span>}
    {right !== null && <span style={markerStyle(pos(right), 34, '#1d4ed8')}>R {right}</span>}
  </div>
}

function markerStyle(leftPercent, top, color) {
  return { position: 'absolute', left: `${leftPercent}%`, top, transform: 'translateX(-50%)', fontFamily: 'monospace', fontSize: 11, fontWeight: 700, whiteSpace: 'nowrap', padding: '2px 5px', borderRadius: 4, border: '1px solid var(--border)', background: 'var(--surface)', color }
}

// The guess squared against num, with the direction the search moves next.
function Comparison({ mid, square, num }) {
  const verdict = square === num ? 'equal: found' : square < num ? 'below: the root is larger' : 'above: the root is smaller'
  return <p style={{ fontFamily: 'monospace', margin: '6px 0' }}>
    {mid} × {mid} = <output>{square}</output> compared with <output>{num}</output>, which is {verdict}.
  </p>
}

// Shows the whole run for the current input: what it returned and the final range.
function Outcome({ run }) {
  return <>
    <p>Input: <output>{run.input}</output></p>
    <p>Result for the current input: <output>{String(run.result)}</output></p>
  </>
}

// Picks frames for a teaching scene. Uses the current run when it has a search loop, otherwise an authored sample.
function loopFrames(run) {
  const own = run.frames.some(frame => frame.phase === 'compute-mid') ? run : traceFor('50')
  return own.frames
}

function EdgeExample({ scene }) {
  const example = edgeExamples.find(item => item.sceneId === scene.id)
  if (!example) return null
  const sample = traceFor(example.input)
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong>: num = <output>{sample.input}</output></p>
    <NumberLine num={sample.input} left={sample.frames.at(-1).left} right={sample.frames.at(-1).right} mid={null} />
    <p>Result for this example: <output>{String(sample.result)}</output></p>
  </section>
}

// Each midpoint shows how the range is cut in half, using the frames of the current search.
function HalvingRanges({ run }) {
  const frames = loopFrames(run).filter(frame => frame.phase === 'compute-mid')
  return <ol>{frames.map((frame, index) => <li key={index}>
    <NumberLine num={frame.num} left={frame.left} right={frame.right} mid={frame.mid} />
    <p>{frame.message}</p>
  </li>)}</ol>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const source = run ?? traceFor('49')

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = source.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      {frame.left !== null && <NumberLine num={frame.num} left={frame.left} right={frame.right} mid={frame.mid} />}
      {frame.square !== null && <Comparison mid={frame.mid} square={frame.square} num={frame.num} />}
    </li>)}</ol>
  }

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={source} />
  </>

  if (id === 'req-root-range') return <>
    <p>{SCENE_TEXT[id]}</p>
    <NumberLine num={source.input} left={1} right={source.input} mid={null} />
  </>

  if (id === 'intuition-halve') return <>
    <p>{SCENE_TEXT[id]}</p>
    <HalvingRanges run={source} />
  </>

  if (id === 'intuition-square-direction' || id === 'req-integer-root' || id === 'alt-linear-scan' || id === 'chosen-strategy') return <p>{SCENE_TEXT[id]}</p>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
