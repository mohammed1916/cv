// Guided-story scenes for Problem 492 (Construct the Rectangle).
// Every picture reads the frames of the same run the walkthrough uses, so the drawing matches the code line.
import { buildTrace } from './algorithm.js'

const isqrt = value => Math.floor(Math.sqrt(value))

// Implementation scenes: each one shows the frames that highlight one pseudocode line.
const IMPLEMENTATION_LINES = {
  'impl-start': 2,
  'impl-check': 3,
  'impl-shrink': 4,
  'impl-return': 5,
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start the width at the square root of the area, rounded down. The short side can never be larger than this.',
  'impl-check': 'The loop condition asks whether the current width divides the area evenly. Only a zero remainder ends the loop.',
  'impl-shrink': 'The width did not divide the area, so the width drops by one and the check runs again.',
  'impl-return': 'Return the pair. The length is the area divided by the width, so it is at least the width.',
}

// Authored edge inputs of my own (not from the statement). Each is tied to an edge scene.
const EDGE_EXAMPLES = [
  { sceneId: 'edge-perfect-square', label: 'Perfect square: 49', area: 49 },
  { sceneId: 'edge-prime-area', label: 'Prime area: 13', area: 13 },
  { sceneId: 'edge-area-one', label: 'Smallest area: 1', area: 1 },
]

const SCENE_TEXT = {
  'input-output': 'The input is one whole number, the area, from 1 to 10^7. The output is a pair [length, width] whose product is the area, with length at least width.',
  'req-pair-rules': 'A valid pair has two conditions: length times width equals the area, and length is not smaller than width. Among all valid pairs, the answer is the one whose two sides are closest together.',
  'req-closest-pairs': 'For area 36 the valid pairs are 6 by 6, 9 by 4, 12 by 3, 18 by 2 and 36 by 1. Their differences are 0, 5, 9, 16 and 35, so the square is the closest pair.',
  'intuition-square-root': 'Since length is at least width, the width is at most the square root of the area. The search therefore never needs to look above the square root.',
  'intuition-first-divisor': 'Going down from the square root, the first width that divides the area is the largest divisor not above the root. A larger width leaves a smaller gap between the sides, so the first hit is the closest pair.',
  'intuition-shrink-one': 'Every width between the square root and the answer was tested and failed to divide the area. Stepping down one at a time skips no candidate.',
  'impl-start': IMPLEMENTATION_TEXT['impl-start'],
  'impl-check': IMPLEMENTATION_TEXT['impl-check'],
  'impl-shrink': IMPLEMENTATION_TEXT['impl-shrink'],
  'impl-return': IMPLEMENTATION_TEXT['impl-return'],
  'edge-perfect-square': 'When the area is a perfect square, its square root divides it at once. The loop never runs and the answer is a square.',
  'edge-prime-area': 'A prime area has no divisor between 1 and its root except 1. The search runs all the way down to width 1, which gives the only valid pair: the area by 1.',
  'edge-area-one': 'With area 1 the square root is 1, which divides 1 at once. The answer is 1 by 1.',
  'chosen-strategy': 'The scan takes O(sqrt(area)) steps in the worst case and O(1) extra space. It stops at the first divisor, so no other pair needs to be compared.',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const line = IMPLEMENTATION_LINES[scene.id]
  if (line) {
    const frames = run.frames.filter(frame => frame.activeLine === line)
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

// All valid pairs in the order the search meets them: widths from the square root down to 1.
function pairsFor(area) {
  const pairs = []
  for (let width = isqrt(area); width >= 1; width--) {
    if (area % width === 0) pairs.push({ length: area / width, width })
  }
  return pairs
}

const CHIP = {
  display: 'inline-block', padding: '3px 8px', margin: '0 4px 4px 0', borderRadius: 6,
  border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)',
  fontFamily: 'monospace', fontSize: 12,
}
const CHIP_HOT = { ...CHIP, background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }

// A rectangle drawn to scale: its length is the long side and its width is the short side.
function RectangleBox({ length, width }) {
  const scale = Math.min(200 / length, 200 / Math.max(1, width))
  return <div role="img" aria-label={`Rectangle with length ${length} and width ${width}`}
    style={{ width: length * scale, height: width * scale, minWidth: 16, minHeight: 16, border: '3px solid var(--primary)', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'monospace', fontWeight: 700, margin: '8px 0' }}>
    <span>{length} x {width}</span>
  </div>
}

// The valid pairs, with the chosen one highlighted and the gap between its sides.
function PairTable({ area, chosen }) {
  const pairs = pairsFor(area)
  return <ul aria-label={`Valid pairs for area ${area}`} style={{ listStyle: 'none', padding: 0, margin: '8px 0' }}>
    {pairs.map(pair => {
      const isChosen = pair.width === chosen
      return <li key={pair.width} style={{ marginBottom: 4 }}>
        <span style={isChosen ? CHIP_HOT : CHIP}>{pair.length} x {pair.width}</span>
        <small>gap {pair.length - pair.width}{isChosen ? ', the closest pair' : ''}</small>
      </li>
    })}
  </ul>
}

// The widths that were tried, each with its remainder. A zero remainder marks the divisor that ends the search.
function SearchTrail({ run }) {
  const last = run.frames.at(-1)
  const tested = last?.tested ?? []
  return <div aria-label="Widths tried">
    {tested.map((entry, index) => <span key={index} style={entry.remainder === 0 ? CHIP_HOT : CHIP}>
      w={entry.width}: {run.input} mod {entry.width} = {entry.remainder}
    </span>)}
  </div>
}

function Outcome({ run }) {
  const [length, width] = run.result
  return <>
    <p>Area <output>{run.input}</output> gives <output>[{length}, {width}]</output>.</p>
    <RectangleBox length={length} width={width} />
  </>
}

// Shows the square root of the area and the widths above it, which cannot be the short side.
function SquareRootSketch({ area }) {
  const root = isqrt(area)
  return <div aria-label="Square root bound">
    <p>The square root of {area} is about {Math.sqrt(area).toFixed(2)}, so the short side is at most {root}.</p>
    <span style={CHIP_HOT}>width {root}</span>
    <span style={CHIP}>widths above {root} are never tried</span>
  </div>
}

// Frames for one pseudocode line, with the reason and the comparison the frame carries.
function ImplementationFrames({ id, run }) {
  const frames = run.frames.filter(frame => frame.activeLine === IMPLEMENTATION_LINES[id])
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    {frame.compare && <p><small>{frame.compare.left.label} {frame.compare.left.value} {frame.compare.op} {frame.compare.right.value}: {frame.compare.verdict}</small></p>}
    {frame.done && frame.length !== null && <RectangleBox length={frame.length} width={frame.width} />}
  </li>)}</ol>
}

function EdgeExample({ scene }) {
  const example = EDGE_EXAMPLES.find(item => item.sceneId === scene.id)
  if (!example) return null
  const sample = buildTrace(example.area)
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <ol>{sample.frames.map((frame, index) => <li key={index}>{frame.message}</li>)}</ol>
    <p>Result for this example: <output>[{sample.result[0]}, {sample.result[1]}]</output></p>
  </section>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_LINES[id]) return <ImplementationFrames id={id} run={run} />

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-pair-rules') return <>
    <p>{SCENE_TEXT[id]}</p>
    <PairTable area={run.input} chosen={run.result[1]} />
  </>

  if (id === 'req-closest-pairs') return <>
    <p>{SCENE_TEXT[id]}</p>
    <PairTable area={36} chosen={6} />
  </>

  if (id === 'intuition-square-root') return <>
    <p>{SCENE_TEXT[id]}</p>
    <SquareRootSketch area={run.input} />
  </>

  if (id === 'intuition-first-divisor' || id === 'intuition-shrink-one' || id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <SearchTrail run={run} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
