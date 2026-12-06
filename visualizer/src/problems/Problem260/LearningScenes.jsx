// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import SingleNumberIIIScene from './SingleNumberIIIScene';

const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-xor': frame => frame.phase === 'xor',
  'impl-lowbit': frame => frame.phase === 'isolate',
  'impl-partition': frame => frame.phase === 'partition',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start the running XOR at 0. Nothing has been combined yet.',
  'impl-xor': 'Each value is XOR-ed into the accumulator. A value seen twice cancels itself, so the accumulator ends as a XOR b.',
  'impl-lowbit': 'The lowest set bit of the accumulator is found with AND and the negated accumulator. The two unique values differ at this bit.',
  'impl-partition': 'Each value is tested against the lowest set bit. Values with the bit go to the first group, others to the second, and each group is XOR-ed.',
  'impl-done': 'Each group now holds exactly one unique value, so the pair of group results is the answer.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is an array of 32-bit integers in which every value appears twice except two values that appear once. The output is those two single values, in any order.',
  'expected-answer': 'The answer is the two values that appear exactly once. Equal values cancel under XOR, so the single values are what remains after combining everything.',
}

// Scene IDs map to the frames that show one decision of the algorithm.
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

function Outcome({ run }) {
  const last = run.frames[run.frames.length - 1]
  return <>
    <SingleNumberIIIScene run={run} step={last} />
    <p>Result for the current input: <output>{run.result.join(' and ')}</output></p>
  </>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      <SingleNumberIIIScene run={run} step={frame} />
    </li>)}</ol>
  }

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  return null
}
