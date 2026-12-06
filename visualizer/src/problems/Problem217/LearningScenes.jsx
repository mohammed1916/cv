// Scenes for the guided story of Contains Duplicate. Every picture is drawn from the same run the walkthrough uses.
import ContainsDuplicateScene from './ContainsDuplicateScene'
import { buildTrace } from './algorithm'

// Authored sample inputs (not from the problem statement) used when the current run never reaches a scene's frame.
const SAMPLE_WITH_REPEAT = [4, 9, 2, 9, 7]

const SCENE_TEXT = {
  'input-output': 'The input is a JSON array of integers. The output is true when some value appears at least twice, and false when every value is distinct.',
  'expected-answer': 'The answer depends on the whole array. One repeated value is enough for true, and only a full scan with no repeat gives false.',
  'intuition-set-memory': 'A set remembers every value seen so far and answers "is this value already here?" quickly. That lookup is what lets one pass replace comparing every pair.',
  'intuition-stop-early': 'The first value already in the set proves a duplicate, so the loop can stop there. The rest of the array never needs to be read.',
  'edge-single-value': 'With one number there is nothing to compare it with, so the set never finds a repeat and the answer is false.',
  'edge-all-same': 'When every value is the same, the second number already matches the first. The loop stops after two reads.',
  'edge-no-repeat': 'When all values differ, the set never reports a match. The loop reads every number and returns false at the end.',
  'chosen-strategy': 'The hash set makes one pass with O(n) average time and O(n) extra space. Each number is checked and added at most once.',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with an empty set, because no value has been seen yet.',
  'impl-scan': 'Take the next number from left to right.',
  'impl-check': 'Ask whether this number is already in the set. If it is, the answer is true.',
  'impl-add': 'The number is new, so add it to the set for later checks.',
  'impl-found': 'The number is already in the set, so the function returns true immediately.',
  'impl-done': 'Return the answer. false means the loop finished with no repeat.',
}

const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-scan': frame => frame.phase === 'scan',
  'impl-check': frame => frame.phase === 'check',
  'impl-add': frame => frame.phase === 'add',
  'impl-found': frame => frame.phase === 'found',
  'impl-done': frame => frame.phase === 'done',
}

const EDGE_INPUTS = {
  'edge-single-value': [6],
  'edge-all-same': [3, 3, 3, 3],
  'edge-no-repeat': [5, 1, 8, 2],
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

function ImplementationFrames({ scene, run }) {
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  let frames = run.frames.filter(filter)
  let source = run
  if (!frames.length) {
    // The current run may not reach this step (for example, no repeat), so show the authored sample instead.
    source = { input: SAMPLE_WITH_REPEAT, frames: buildTrace(SAMPLE_WITH_REPEAT).frames }
    frames = source.frames.filter(filter)
  }
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <>
    <p>{IMPLEMENTATION_TEXT[scene.id]}</p>
    <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      <ContainsDuplicateScene run={source} step={frame} />
    </li>)}</ol>
  </>
}

function Outcome({ run }) {
  const { result } = buildTrace(run.input)
  return <p>Result for the current input: <output>{String(result)}</output></p>
}

function SetVersusArray({ run }) {
  const distinct = new Set(run.input).size
  const total = run.input.length
  return <figure aria-label="Set size compared with array length" style={{ margin: '8px 0' }}>
    <p>The array has {total} number{total === 1 ? '' : 's'} and the set of distinct values has {distinct}.</p>
    <figcaption>{distinct < total ? 'The set is smaller than the array, so some value repeats.' : 'The set is the same size as the array, so every value is distinct.'}</figcaption>
  </figure>
}

function EdgeExample({ scene }) {
  const nums = EDGE_INPUTS[scene.id]
  const sample = buildTrace(nums)
  const last = sample.frames.at(-1)
  return <section aria-label="Edge example">
    <p>Example input: <code>{JSON.stringify(nums)}</code></p>
    <ContainsDuplicateScene run={{ input: nums }} step={last} />
    <p>Result: <output>{String(sample.result)}</output></p>
  </section>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) return run ? <ImplementationFrames scene={scene} run={run} /> : null

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    {run && <Outcome run={run} />}
  </>

  if (id === 'intuition-set-memory' || id === 'intuition-stop-early') return <>
    <p>{SCENE_TEXT[id]}</p>
    {run && <SetVersusArray run={run} />}
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
