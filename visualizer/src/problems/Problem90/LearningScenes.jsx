// Scenes for the guided story of Subsets II. Every picture is drawn from the same trace frames the
// walkthrough uses, so the picture always matches the code line being discussed.
import SubsetsIIScene from './SubsetsIIScene'
import { buildTrace, parseInput } from './algorithm'

// Scene ids are the ones this story uses. Each frame-driven id maps to one phase of the trace.
const PHASE_FILTERS = {
  'impl-sort': frame => frame.phase === 'init',
  'impl-record': frame => frame.phase === 'record',
  'impl-skip': frame => frame.phase === 'skip',
  'impl-choose': frame => frame.phase === 'choose',
  'impl-undo': frame => frame.phase === 'unchoose',
  'impl-done': frame => frame.phase === 'done',
}

const SCENE_TEXT = {
  'input-output': 'The input is a list of integers that may repeat. The output is every distinct subset, in any order. The empty subset counts, and no subset may appear twice.',
  'expected-answer': 'Two subsets are the same when they hold the same values, whatever order they were chosen in. The answer is one copy of each such subset.',
  'req-sort-first': 'Sorting first puts equal values next to each other. After that, a repeated value can be spotted by checking only its left neighbour.',
  'req-same-level': 'Within one level of the search, choosing an equal value twice would produce the same subset twice. Only the first of a run of equal values is tried at that level.',
  'req-repeats-inside-path': 'A repeated value may still be used more than once inside one subset. Skipping applies only to sibling choices at the same level, not to the path that is being built.',
  'impl-sort': 'Sort the values. This is the first line of the code, so equal values sit next to each other for the rest of the walk.',
  'impl-record': 'Every path reached is a subset, including the empty one. The code appends a copy of the current path to the result.',
  'impl-skip': 'At a level after the first one, a value equal to its left neighbour is skipped. Choosing it would repeat a subset already produced.',
  'impl-choose': 'Take the value at index i and extend the path. The next call starts after index i.',
  'impl-undo': 'Remove the last value. This restores the path so the next sibling choice can be tried.',
  'impl-done': 'Every choice has been explored, so the result holds each distinct subset once.',
  'intuition-why-skip-safe': 'Take the example [1,3,3]. Taking the first 3 at this level already leads to [1,3] and [1,3,3]. Taking the second 3 at the same level would only give [1,3] again, so skipping it loses nothing.',
  'edge-single-value': 'With one value there is no neighbour to compare. The result is the empty subset and the single value.',
  'edge-all-equal': 'With every value equal, only one choice is taken per level. The result has one subset for each count from zero to the number of values.',
  'edge-no-repeats': 'With no repeats the skip rule never fires, so the search is the same as the plain subset search.',
  'chosen-strategy': 'Sort, then search left to right and skip equal siblings. Each subset is built once in sorted order, so the result has no duplicates.',
}

// Authored inputs chosen for the scenes. They are not statement examples.
export const edgeExamples = [
  { sceneId: 'edge-single-value', label: 'One value', input: '[7]' },
  { sceneId: 'edge-all-equal', label: 'Every value equal', input: '[4,4,4]' },
  { sceneId: 'edge-no-repeats', label: 'No repeated values', input: '[5,-2,9]' },
]

const traceFor = input => buildTrace(parseInput(input))

// The sample used by the impl-* and intuition scenes when the live run is different.
const SAMPLE = '[3,1,3]'

function framesFor(run, sceneId) {
  const filter = PHASE_FILTERS[sceneId]
  const source = run?.frames ?? traceFor(SAMPLE).frames
  return filter ? source.filter(filter) : source
}

export function getLearningSteps({ scene, run }) {
  const id = scene.id
  if (PHASE_FILTERS[id]) {
    const frames = framesFor(run, id)
    if (!frames.length) return [{ title: scene.title, narration: 'This step does not run for the current input.' }]
    return frames.map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[id]} ${frame.message}`, frame }))
  }
  if (id.startsWith('edge-')) {
    const example = edgeExamples.find(item => item.sceneId === id)
    if (!example) return []
    const trace = traceFor(example.input)
    const last = trace.frames[trace.frames.length - 1]
    return [{ title: scene.title, narration: SCENE_TEXT[id], frame: last }]
  }
  const text = SCENE_TEXT[id]
  return text ? [{ title: scene.title, narration: text }] : []
}

// Two sibling choices of equal values, drawn as the subsets each one leads to.
function SiblingCompare() {
  const first = { label: 'Take the 3 at index 1 (the first 3 at this level)', subsets: [[1, 3], [1, 3, 3]] }
  const second = { label: 'Take the 3 at index 2 (its sibling, skipped)', subsets: [[1, 3]] }
  return <div aria-label="Sibling choices">
    {[first, second].map(option => <p key={option.label}>
      <strong>{option.label}:</strong>{' '}
      {option.subsets.map(subset => <code key={subset.join(',')}>[{subset.join(', ')}] </code>)}
    </p>)}
    <p>The sibling would only record [1, 3] again, and the first branch already recorded it, so the second one is skipped.</p>
  </div>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (PHASE_FILTERS[id]) {
    const frames = framesFor(run, id)
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      <SubsetsIIScene step={frame} />
    </li>)}</ol>
  }

  if (id.startsWith('edge-')) {
    const example = edgeExamples.find(item => item.sceneId === id)
    if (!example) return <p>{SCENE_TEXT[id] ?? scene.title}</p>
    const trace = traceFor(example.input)
    const last = trace.frames[trace.frames.length - 1]
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <p>Input <code>{example.input}</code> gives <output>{JSON.stringify(trace.result)}</output>.</p>
      <SubsetsIIScene step={last} />
    </>
  }

  if (id === 'intuition-why-skip-safe') return <>
    <p>{SCENE_TEXT[id]}</p>
    <SiblingCompare />
  </>

  if (id === 'input-output' || id === 'expected-answer' || id === 'chosen-strategy') {
    const frame = (run?.frames ?? traceFor(SAMPLE).frames).at(-1)
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <SubsetsIIScene step={frame} />
    </>
  }

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
