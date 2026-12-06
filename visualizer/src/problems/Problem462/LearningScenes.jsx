// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace } from './algorithm.js'

const WIDTH = 360
const PAD = 24

// Scene ids are local to this file. The story guide does not list them yet, so the wiring must map them.
const SCENE_TEXT = {
  'input-output': 'The input is an array of integers. The output is the fewest unit moves that make every value equal, where one move changes one value by 1.',
  'expected-answer': 'The answer is the total distance from every value to one shared target. The target is chosen so that this total is as small as possible.',
  'req-median-minimises': 'The total distance is smallest when the target is a median. Moving the target away from the median adds more distance for the values on one side than it removes on the other.',
  'edge-single-value': 'With one value there is nothing to move. The median is that value, the distance is 0, and the answer is 0.',
  'edge-even-length': 'With an even number of values, the code takes the upper middle value, index floor(n / 2). Any point between the two middle values gives the same minimum total, so this choice is valid.',
  'edge-all-equal': 'When every value is already equal, every distance is 0. The answer is 0 and no move is needed.',
  'intuition-sorted-median': 'Sorting places the values in order on a line, so the middle value can be found by its position without comparing every pair.',
  'impl-start': 'Read the array. Nothing has been measured yet, so the running total has not started.',
  'impl-sort': 'Sort the values so the middle position holds the median.',
  'impl-median': 'Take the value at index floor(n / 2) as the target. This is the median of the sorted values.',
  'impl-init': 'Start the running total at 0, because no distance has been added yet.',
  'impl-measure': 'For each value, measure how far it must move to reach the target. The distance is the absolute difference.',
  'impl-add': 'Add that distance to the running total of moves.',
  'impl-done': 'Every value has been measured, so the running total is the fewest number of moves.',
  'alt-try-every-target': 'Another method tries every integer target between the smallest and largest value, and keeps the cheapest total. It gives the same answer but checks many more targets, so it is slower on large ranges.',
  'chosen-strategy': 'Sort once, take the median, and sum the distances. Sorting costs O(n log n) time and the single pass that follows costs O(n).',
}

// Maps each implementation scene to the trace phases it shows.
const IMPLEMENTATION_PHASES = {
  'impl-start': ['start'],
  'impl-sort': ['sorted'],
  'impl-median': ['median'],
  'impl-init': ['init_moves'],
  'impl-measure': ['measure'],
  'impl-add': ['add_move'],
  'impl-done': ['done'],
}

const IMPLEMENTATION_FILTERS = Object.fromEntries(
  Object.entries(IMPLEMENTATION_PHASES).map(([id, phases]) => [id, frame => phases.includes(frame.phase)]),
)

// Total moves to bring every value to a target. Used to compare targets in the scenes.
const costTo = (nums, target) => nums.reduce((sum, value) => sum + Math.abs(value - target), 0)

// Authored sample inputs for scenes whose own run does not show the case.
const SAMPLES = {
  median: [1, 2, 10],
  even: [1, 4, 6, 20],
  equal: [5, 5, 5],
  single: [7],
}

const traceOf = nums => buildTrace(nums)

// Number line of the values, with an optional target marker and the distance segments from each value.
function NumberLine({ values, target, highlightIndex = null, showSegments = false }) {
  const all = target === undefined ? values : [...values, target]
  const low = Math.min(...all)
  const high = Math.max(...all)
  const span = high - low || 1
  const x = value => PAD + ((value - low) / span) * (WIDTH - 2 * PAD)
  return <svg viewBox={`0 0 ${WIDTH} 96`} role="img" aria-label="Number line of values and target" style={{ width: '100%', maxWidth: WIDTH, height: 'auto', display: 'block' }}>
    <line x1={PAD} y1={64} x2={WIDTH - PAD} y2={64} stroke="var(--border)" strokeWidth="2" />
    {target !== undefined && <>
      <line x1={x(target)} y1={20} x2={x(target)} y2={74} stroke="#10b981" strokeWidth="2" strokeDasharray="4 3" />
      <text x={x(target)} y={14} textAnchor="middle" fontSize="11" fill="#047857" fontWeight="700">target {target}</text>
    </>}
    {showSegments && target !== undefined && values.map((value, index) => value === target ? null
      : <line key={`seg-${index}`} x1={x(value)} y1={44 + (index % 3) * 6} x2={x(target)} y2={44 + (index % 3) * 6} stroke="#f59e0b" strokeWidth="2" />)}
    {values.map((value, index) => {
      const isCurrent = highlightIndex === index
      return <circle key={`${index}-${value}`} cx={x(value)} cy={64} r={isCurrent ? 7 : 5}
        fill={isCurrent ? '#fbbf24' : '#3b82f6'} stroke={isCurrent ? '#b45309' : '#1e40af'} strokeWidth="1.5" />
    })}
  </svg>
}

function Chips({ values, marked = null, label = 'Values' }) {
  return <div aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
    {values.map((value, index) => <span key={`${index}-${value}`} style={{
      padding: '4px 8px', borderRadius: 4, fontFamily: 'monospace', fontWeight: 600, border: '1px solid var(--border)',
      background: marked === index ? '#d1fae5' : 'var(--surface)', color: 'var(--text)',
    }}>{value}{marked === index ? ' (median)' : ''}</span>)}
  </div>
}

// Shows the total for every target between the smallest and largest value, as a small table.
function TargetCosts({ nums, chosen }) {
  const low = Math.min(...nums)
  const high = Math.max(...nums)
  const targets = []
  for (let t = low; t <= high; t++) targets.push(t)
  const best = Math.min(...targets.map(t => costTo(nums, t)))
  return <table aria-label="Total moves for each target">
    <thead><tr><th>Target</th><th>Total moves</th></tr></thead>
    <tbody>{targets.map(t => <tr key={t} style={{ fontWeight: costTo(nums, t) === best ? 700 : 400, background: t === chosen ? '#d1fae5' : undefined }}>
      <td>{t}</td><td>{costTo(nums, t)}</td>
    </tr>)}</tbody>
  </table>
}

function Outcome({ run }) {
  return <>
    <Chips values={run.input} label="Input values" />
    <p>Result for the current input: <output>{run.result}</output></p>
  </>
}

function MedianChoice() {
  const nums = SAMPLES.median
  return <>
    <NumberLine values={nums} target={2} />
    <TargetCosts nums={nums} chosen={2} />
    <p>Target 2 is the median and gives the smallest total. Moving the target to 10 costs far more because the two smaller values must travel further.</p>
  </>
}

function SortedMedian({ run }) {
  const sorted = [...run.input].sort((a, b) => a - b)
  const mid = Math.floor(sorted.length / 2)
  return <>
    <Chips values={sorted} marked={mid} label="Sorted values" />
    <p>The median is at index {mid}, which holds {sorted[mid]}.</p>
  </>
}

// One scene per trace phase. Each frame is drawn with the same values the run uses.
function FrameView({ frame, run }) {
  const values = frame.values ?? run.input
  const sortedPhase = frame.phase !== 'start'
  const target = sortedPhase && frame.median !== undefined ? frame.median : undefined
  const markedIndex = sortedPhase && frame.medianIndex !== undefined ? frame.medianIndex : null
  return <>
    <NumberLine values={values} target={target} highlightIndex={frame.index ?? null} showSegments={frame.index !== null && frame.index !== undefined} />
    <Chips values={values} marked={markedIndex} label="Values in this step" />
    <p>{frame.message}</p>
    <p><strong>Total moves: {frame.moves}</strong>{frame.diff !== null && frame.diff !== undefined ? `, this value adds ${frame.diff}` : ''}</p>
  </>
}

function ImplementationScene({ id, run }) {
  const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <FrameView frame={frame} run={run} />
  </li>)}</ol>
}

function EdgeExample({ sample }) {
  const sampleRun = traceOf(sample)
  return <section aria-label="Edge example">
    <Chips values={sample} label="Example values" />
    <NumberLine values={sample} target={sampleRun.frames[sampleRun.frames.length - 1].median} />
    <p>Result for this example: <output>{sampleRun.result}</output></p>
  </section>
}

function TryEveryTarget() {
  const nums = SAMPLES.even
  return <>
    <TargetCosts nums={nums} chosen={nums.slice().sort((a, b) => a - b)[Math.floor(nums.length / 2)]} />
    <p>The table checks every target. The highlighted row is the median chosen by the sorted method, and it is one of the cheapest rows.</p>
  </>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: frame.why, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) return <ImplementationScene id={id} run={run} />

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-median-minimises') return <>
    <p>{SCENE_TEXT[id]}</p>
    <MedianChoice />
  </>

  if (id === 'edge-single-value') return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample sample={SAMPLES.single} />
  </>

  if (id === 'edge-even-length') return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample sample={SAMPLES.even} />
  </>

  if (id === 'edge-all-equal') return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample sample={SAMPLES.equal} />
  </>

  if (id === 'intuition-sorted-median') return <>
    <p>{SCENE_TEXT[id]}</p>
    <SortedMedian run={run} />
  </>

  if (id === 'alt-try-every-target') return <>
    <p>{SCENE_TEXT[id]}</p>
    <TryEveryTarget />
  </>

  if (id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <NumberLine values={run.input} target={traceOf(run.input).frames.at(-1).median} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
