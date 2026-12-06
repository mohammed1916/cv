// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'
import MagicalStringScene from './MagicalStringScene'

// Authored edge inputs (own examples, not statement examples).
export const edgeExamples = [
  { sceneId: 'edge-zero', label: 'n = 0: nothing to count', input: '0' },
  { sceneId: 'edge-short', label: 'n = 1: only the seed is needed', input: '1' },
  { sceneId: 'edge-overshoot', label: 'n = 4: the last run runs past n', input: '4' },
]

// Implementation scenes show the trace frames that match one line of the pseudocode.
export const IMPLEMENTATION_FILTERS = {
  'impl-seed': frame => frame.phase === 'init',
  'impl-check': frame => frame.phase === 'read' && frame.activeLine === 6,
  'impl-read': frame => frame.phase === 'read' && frame.activeLine === 7,
  'impl-append': frame => frame.phase === 'append',
  'impl-advance': frame => frame.phase === 'advance',
  'impl-done': frame => frame.phase === 'done',
}

// Sample input used for an implementation scene when the current input never reaches that line.
const FALLBACK_INPUT = '37'

const IMPLEMENTATION_TEXT = {
  'impl-seed': 'Start the string as 1, 2, 2 and point the read pointer at index 2, with 1 as the next digit.',
  'impl-check': 'Test the loop condition: keep generating while the string is shorter than n.',
  'impl-read': 'Read the run length at the pointer. That value says how many copies of the current digit to add.',
  'impl-append': 'Append the copies at the end of the string. The new characters are highlighted.',
  'impl-advance': 'Switch the digit to the other value and move the read pointer one place to the right.',
  'impl-done': 'Count the 1s among the first n characters. Characters past n do not count.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is a whole number n. The answer is how many 1s appear among the first n characters of the magical string. The string is generated rather than given, so the picture shows the built characters and marks which ones are counted.',
  'req-self-describing': 'The magical string describes itself. Group its digits into runs of equal values, and the run lengths, read in order, give the same digits again. The digits alternate between 1 and 2 from one run to the next, and the seed 1, 2, 2 starts the description.',
  'intuition-read-pointer': 'A read pointer walks the string from index 2. Each value it meets is a run length, so it says how many copies of the current digit to add at the end. The pointer always stays behind the end of the string, so every value it reads is already known.',
  'chosen-strategy': 'Each loop adds at least one character and moves the pointer one place, so the work is O(n) time and the string takes O(n) space. The answer is then a single count over the first n characters.',
  'edge-zero': 'With n = 0 the guard returns 0 at once. The seed is not needed for the answer, and the count over an empty prefix is 0.',
  'edge-short': 'With n = 1 the seed already has at least one character, so the loop never runs. The only character counted is the first 1.',
  'edge-overshoot': 'With n = 4 the string has only three characters at first, so one run is appended. That run adds two 1s and goes to length five. Only the first four characters are counted, so the final character is built but not counted.',
}

// Draws the string for one frame. The read pointer, the fresh run and the characters past n are all visible.
function StringPicture({ run, frame }) {
  return <MagicalStringScene run={run} step={frame} />
}

// One picture per matching frame, each with that frame's own string and message.
function FrameSnapshots({ run, frames }) {
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    <StringPicture run={run} frame={frame} />
    {frame.compare && <p><output>{frame.compare.left.value} {frame.compare.op} {frame.compare.right.value}</output>: {frame.compare.verdict}</p>}
  </li>)}</ol>
}

// Implementation scenes use the current run when it reaches the line, otherwise a fixed sample run.
function implementationRun(run, id) {
  const own = run.frames.filter(IMPLEMENTATION_FILTERS[id])
  if (own.length) return { run, frames: own, sampled: false }
  const sample = traceFor(FALLBACK_INPUT)
  return { run: sample, frames: sample.frames.filter(IMPLEMENTATION_FILTERS[id]), sampled: true }
}

// Edge examples: the picture of the final string for that small input.
function EdgeExample({ scene }) {
  const example = edgeExamples.find(item => item.sceneId === scene.id)
  if (!example) return null
  const sample = traceFor(example.input)
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <StringPicture run={sample} frame={sample.frames.at(-1)} />
    <p>Result for this example: <output>{sample.result}</output></p>
  </section>
}

export function traceFor(input) {
  return buildTrace(parseInput(input))
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (!run) return <p>Run the input to see this step.</p>

  if (IMPLEMENTATION_FILTERS[id]) {
    const { run: shown, frames, sampled } = implementationRun(run, id)
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <>
      {sampled && <p><em>This input skips the step, so the picture uses n = {FALLBACK_INPUT}.</em></p>}
      <FrameSnapshots run={shown} frames={frames} />
    </>
  }

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output' || id === 'req-self-describing' || id === 'intuition-read-pointer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <StringPicture run={run} frame={run.frames.at(-1)} />
  </>

  return <p>{SCENE_TEXT[id]}</p>
}

// Narration beats for one scene. Implementation scenes add the frame's own message and reason.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    const { frames } = implementationRun(run, scene.id)
    return frames.map(frame => ({
      title: scene.title,
      narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message} ${frame.why}`,
      frame,
    }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}
