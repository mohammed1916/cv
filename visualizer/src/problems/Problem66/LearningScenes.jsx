// Scenes for the guided story. Every picture is drawn from the frames of the same run the walkthrough uses.
import PlusOneScene from './PlusOneScene'
import { buildTrace, parseInput } from './algorithm'

// Authored inputs for edge scenes. They are our own examples, not statement examples.
export const edgeExamples = [
  { sceneId: 'edge-single-digit-nine', label: 'A single 9', input: '[9]' },
  { sceneId: 'edge-carry-chain', label: 'A carry crosses two 9s', input: '[1,2,9,9]' },
  { sceneId: 'edge-zero', label: 'The number 0', input: '[0]' },
]

// Implementation scenes show the frames that match one kind of decision.
const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-scan': frame => frame.phase === 'loop' && frame.i >= 0,
  'impl-absorb': frame => (frame.phase === 'append' || frame.phase === 'done') && frame.i >= 0 && !frame.carry,
  'impl-carry': frame => frame.phase === 'carry',
  'impl-all-nines': frame => frame.i === -1 && frame.phase !== 'init',
  'impl-done': frame => frame.done,
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with a copy of the digits. The +1 is applied at the last position, so that is where the walk begins.',
  'impl-scan': 'Read the digit at index i, moving from the least significant end. Compare it with 9: a digit below 9 has room for the carry, and a 9 does not.',
  'impl-absorb': 'The digit has room, so it takes the +1 and the walk stops. No other digit changes.',
  'impl-carry': 'The digit is 9, so it becomes 0 and the carry moves one position left. The next digit is checked in the same way.',
  'impl-all-nines': 'The walk ran out of digits while every digit was 9. All of them are now 0, so the answer needs a new leading 1.',
  'impl-done': 'The result is complete and is returned. Only the digits that were changed in the walk differ from the input.',
}

// Narration for every scene that is not driven by a frame.
export const SCENE_TEXT = {
  'input-output': 'The input is a non-negative integer written as an array of decimal digits, most significant first. The output is the digits of that integer plus one. A leading zero is not allowed, except for the number 0 itself.',
  'expected-answer': 'The answer is the digit array of the number plus one. Only the trailing 9s change to 0, and the first digit that is not 9 goes up by one. If there are no such digits, a leading 1 is added.',
  'req-trailing-nines': 'The carry only passes through trailing 9s. A 9 plus one is 10, which writes 0 and carries one. Any digit below 9 stops the carry, so digits to its left are never touched.',
  'req-all-nines': 'When every digit is 9, the carry leaves the front of the array. The number grows by one digit, so the result starts with 1 followed by zeros.',
  'chosen-strategy': 'The walk starts at the last digit and stops at the first digit below 9. It makes one pass with O(n) time and O(n) space for the copy. Adding to the number as a whole would need big-integer arithmetic that the array does not provide.',
  'alt-biginteger': 'Convert the digits to one big integer, add one, and split it back into digits. This is correct in languages with big integers, but it spends time building a number that the array already describes. The walk does the same work digit by digit.',
  'alt-reverse': 'Reverse the array, add one from the front with a carry, then reverse again. The result is the same, but it needs two reversals and an extra pass. The walk from the right avoids both.',
}

// Runs the walk on an authored input and returns its frames for a filter.
function framesFor(run, filter, fallbackInput) {
  const own = run?.frames?.filter(filter) ?? []
  if (own.length) return { frames: own, digits: run.input }
  const sample = buildTrace(parseInput(fallbackInput))
  return { frames: sample.frames.filter(filter), digits: sample.input }
}

// Digit row for one frame. The first digit row is always shown, so every scene has the same picture style.
function FrameView({ frame, input }) {
  return <PlusOneScene run={{ input }} step={frame} />
}

function Outcome({ run }) {
  const result = run?.result ?? buildTrace(parseInput('[1]')).result
  return <p>Result for the current input: <output>[{result.join(', ')}]</output></p>
}

function EdgeExample({ scene }) {
  const example = edgeExamples.find(item => item.sceneId === scene.id)
  if (!example) return null
  const sample = buildTrace(parseInput(example.input))
  const last = sample.frames.at(-1)
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong>: input <code>{example.input}</code></p>
    <PlusOneScene run={{ input: sample.input }} step={last} />
  </section>
}

// Draws the implementation scene for the frames its filter selects.
function ImplementationScene({ scene, run }) {
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  const { frames, digits } = framesFor(run, filter, '[9,9]')
  if (!frames.length) return <p><em>This case does not occur for the current input.</em></p>
  const shown = frames[0]
  return <>
    <FrameView frame={shown} input={digits} />
    {frames.length > 1 && <small>{frames.length} matching steps; the first is drawn.</small>}
  </>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({
      title: scene.title,
      narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`,
      frame,
    }))
  }
  const text = SCENE_TEXT[scene.id] ?? edgeExamples.find(item => item.sceneId === scene.id)?.label
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  if (IMPLEMENTATION_FILTERS[scene.id]) return <ImplementationScene scene={scene} run={run} />
  if (edgeExamples.some(item => item.sceneId === scene.id)) return <EdgeExample scene={scene} />
  if (scene.id === 'expected-answer') return <Outcome run={run} />
  if (scene.id === 'input-output' && run) return <FrameView frame={run.frames[0]} input={run.input} />
  return null
}
