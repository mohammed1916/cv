// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// Own sample inputs for the scenes that need a run the user has not entered.
const SAMPLE_INPUT = '{"houses":[1,4,9],"heaters":[2,8]}'

export const edgeExamples = [
  { sceneId: 'edge-single-heater', label: 'One heater for every house', input: '{"houses":[3,6,10],"heaters":[5]}' },
  { sceneId: 'edge-house-on-heater', label: 'Houses sit on heaters', input: '{"houses":[4,7],"heaters":[4,7]}' },
  { sceneId: 'edge-far-house', label: 'One far house sets the radius', input: '{"houses":[1,2,20],"heaters":[2,3]}' },
]

// Implementation scenes show the trace frames that match one kind of decision.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'sorted',
  'impl-house': frame => frame.phase === 'house',
  'impl-advance': frame => frame.phase === 'advance',
  'impl-measure': frame => frame.phase === 'measure',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Sort the houses and the heaters so that positions are in order along the line.',
  'impl-house': 'Take the next house in order. The pointer still sits on the nearest heater seen so far.',
  'impl-advance': 'Compare the next heater with the current one for this house. If the next heater is no farther, the pointer moves right.',
  'impl-measure': 'Once the pointer stops, measure the distance from this house to its nearest heater. The radius must be at least that large.',
  'impl-done': 'Every house has been measured, so the largest nearest distance is the smallest shared radius.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is an object with a list of house positions and a list of heater positions on one line. The output is the smallest radius so that every house has a heater within that distance.',
  'expected-answer': 'A house is covered when some heater is within the radius of it. All heaters share the same radius, so the answer is set by the house that is hardest to cover.',
  'req-nearest-distance': 'Each house only needs its nearest heater to be within the radius. Other heaters farther away do not matter for that house.',
  'req-common-radius': 'The radius must be the same for every heater. So the answer is the largest of the nearest-heater distances over all houses.',
  'edge-single-heater': 'With one heater, every house is measured against that same heater. The answer is the distance to the farthest house on either side.',
  'edge-house-on-heater': 'When a house sits exactly on a heater, its distance is 0. A radius of 0 is valid when every house is on a heater.',
  'edge-far-house': 'Most houses are close to a heater, but one house lies far to the right. That single house sets the answer, even though the others need only a small radius.',
  'intuition-sorted-order': 'After sorting, the houses move left to right. The nearest heater to a later house is never to the left of the nearest heater to an earlier house. So one pointer over the heaters is enough.',
  'intuition-pointer-moves-right': 'The pointer advances only while the next heater is no farther from the current house. Once it is farther, later heaters are farther still, so the pointer stops.',
  'intuition-max-of-nearest': 'Each house gives one nearest distance. The radius must cover every house, so it takes the maximum of these values, not the minimum or the average.',
  'alt-try-radii': 'Try radius 0, then 1, then 2, and so on. For each radius, check whether every house is covered. The first radius that covers all houses is the answer. This is correct, but it can repeat many checks.',
  'alt-scan-every-heater': 'For each house, scan all heaters and keep the smallest distance. This is simple and correct, but it does H times K work. The sorted pointer avoids rescanning the heaters.',
  'chosen-strategy': 'Sort both lists, then move one pointer over the heaters while the houses increase. The answer is the largest nearest distance. This takes O(H log H + K log K) time, dominated by the sorts.',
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

export function traceFor(input) {
  return buildTrace(parseInput(input))
}

// Finds the first frame matching test in the run. If the run never reaches it, uses the sample run instead.
function pickFrame(run, test) {
  const own = run.frames.find(test)
  if (own) return { frames: run.frames, frame: own }
  const sample = traceFor(SAMPLE_INPUT)
  return { frames: sample.frames, frame: sample.frames.find(test) }
}

// Number line: houses are dots, heaters are squares. The pointed heater and the measured distance are highlighted.
function NumberLine({ houses, heaters, house = null, pointer = -1, dist = null }) {
  const all = [...houses, ...heaters]
  const lo = Math.min(...all) - 1
  const hi = Math.max(...all) + 1
  const span = Math.max(hi - lo, 1)
  const pos = value => `${((value - lo) / span) * 100}%`
  const pointed = pointer >= 0 ? heaters[pointer] : undefined
  const showSegment = house !== null && pointed !== undefined && dist !== null
  return <figure aria-label="Number line" style={{ margin: '8px 0' }}>
    <div style={{ position: 'relative', height: 70, margin: '0 8px' }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: '50%', height: 2, background: 'var(--border)' }} />
      {showSegment && <span style={{ position: 'absolute', top: 'calc(50% - 2px)', height: 4, borderRadius: 2, background: '#22c55e', left: pos(Math.min(house, pointed)), width: `${(Math.abs(house - pointed) / span) * 100}%` }} />}
      {houses.map((value, index) => <span key={`h-${index}`} title={`house ${value}`} style={{
        position: 'absolute', left: pos(value), top: 'calc(50% - 6px)', transform: 'translateX(-50%)', width: 12, height: 12, borderRadius: '50%',
        background: house === value ? '#eab308' : '#60a5fa', outline: house === value ? '2px solid #854d0e' : 'none',
      }}>
        <small style={{ position: 'absolute', top: 14, left: '50%', transform: 'translateX(-50%)', whiteSpace: 'nowrap' }}>{value}</small>
      </span>)}
      {heaters.map((value, index) => <span key={`e-${index}`} title={`heater ${value}`} style={{
        position: 'absolute', left: pos(value), top: 'calc(50% - 10px)', transform: 'translateX(-50%)', width: 20, height: 20, borderRadius: 4,
        background: '#f59e0b', color: '#fff', textAlign: 'center', lineHeight: '20px', fontSize: 11, fontWeight: 700,
        outline: index === pointer ? '2px solid #0ea5e9' : 'none',
      }}>
        H<small style={{ position: 'absolute', top: 24, left: '50%', transform: 'translateX(-50%)', fontWeight: 400, whiteSpace: 'nowrap' }}>{value}</small>
      </span>)}
    </div>
  </figure>
}

// Shows one frame of a given phase: the line, the pointer, and any comparison the frame records.
function PhaseFrame({ run, test, label }) {
  const { frame } = pickFrame(run, test)
  if (!frame) return <p><em>No matching step in this run.</em></p>
  const compare = frame.compare
  return <section aria-label={label}>
    <NumberLine houses={frame.houses} heaters={frame.heaters} house={frame.house} pointer={frame.h} dist={frame.dist} />
    {compare && <p>{compare.left.label} {compare.left.value} {compare.op} {compare.right.label.toLowerCase()} {compare.right.value}. {compare.verdict}</p>}
    <p>{frame.message}</p>
  </section>
}

function Outcome({ run }) {
  return <>
    <NumberLine houses={run.input.houses} heaters={run.input.heaters} />
    <p>Result for the current input: <output>{run.result}</output></p>
  </>
}

function Measures({ run }) {
  const rows = run.frames.filter(f => f.phase === 'measure')
  return <ol aria-label="Nearest distance per house">
    {rows.map((f, i) => <li key={i}>House {f.house} to heater {f.heaters[f.h]}: distance {f.dist}</li>)}
  </ol>
}

function EdgeExample({ scene }) {
  const example = edgeExamples.find(item => item.sceneId === scene.id)
  if (!example) return null
  const sample = traceFor(example.input)
  const last = sample.frames.at(-1)
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <NumberLine houses={sample.input.houses} heaters={sample.input.heaters} house={null} pointer={-1} />
    <p>Radius for this example: <output>{sample.result}</output>. {last.message}</p>
  </section>
}

function TryRadii({ run }) {
  const { houses, heaters } = run.input
  const rows = []
  for (let r = 0; r <= run.result; r++) {
    const covered = houses.every(x => heaters.some(y => Math.abs(x - y) <= r))
    rows.push({ r, covered })
    if (covered) break
  }
  return <ol aria-label="Radii tried">
    {rows.map(row => <li key={row.r}>Radius {row.r}: {row.covered ? 'every house is covered, so stop' : 'some house is not covered yet'}</li>)}
  </ol>
}

export default function LearningScene({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    if (id === 'impl-start') return <>
      <p>{SCENE_TEXT[id] ?? IMPLEMENTATION_TEXT[id]}</p>
      <PhaseFrame run={run} test={f => f.phase === 'sorted'} label="Sorted lists" />
    </>
    if (id === 'impl-done') return <>
      <p>{IMPLEMENTATION_TEXT[id]}</p>
      <Measures run={run} />
      <p>Final radius: <output>{run.result}</output></p>
    </>
    return <>
      <p>{IMPLEMENTATION_TEXT[id]}</p>
      <PhaseFrame run={run} test={IMPLEMENTATION_FILTERS[id]} label={scene.title} />
    </>
  }

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-nearest-distance' || id === 'req-common-radius' || id === 'intuition-max-of-nearest') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Measures run={run} />
  </>

  if (id === 'intuition-sorted-order' || id === 'intuition-pointer-moves-right') return <>
    <p>{SCENE_TEXT[id]}</p>
    <PhaseFrame run={run} test={f => f.phase === 'advance'} label="Pointer step" />
  </>

  if (id === 'alt-try-radii') return <>
    <p>{SCENE_TEXT[id]}</p>
    <TryRadii run={run} />
  </>

  if (id === 'alt-scan-every-heater' || id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
