// Guided scenes for Problem 660. Every beat is one frame of the trace in algorithm.js, so the picture
// and the narration always describe the same state of the base-9 conversion loop.
import IndexedSequence from '../../components/shared/IndexedSequence'

const TITLES = {
  start: 'Write n in base 9',
  digit: 'Take the lowest base-9 digit',
  divide: 'Shift to the next place',
  done: 'Read the digits as base 10',
}

// Narration is written from the frame's own numbers, so each beat states what that frame holds.
function narrate(frame, index, frames) {
  const digits = frame.digits
  const lastDigit = digits[digits.length - 1]
  if (frame.phase === 'start') return `Skipping any number that contains a 9 is awkward to count. Base 9 avoids the problem, because its digits are exactly 0 to 8, so the base-9 spelling of n can be reused as a base-10 number.`
  if (frame.phase === 'digit') return `The remainder of ${frame.quotient} after dividing by 9 is ${lastDigit}. That becomes the lowest unwritten digit.`
  if (frame.phase === 'divide') {
    const after = frame.quotient
    return after > 0 ? `Dividing by 9 leaves ${after}, which still has places to write. The loop continues.` : 'Nothing is left after this division, so the loop is about to stop.'
  }
  return `The quotient reached 0, so every digit is written. Reading them as a base-10 number gives ${frame.result}.`
}

// Beats for the guided story: one per trace frame, in trace order.
export function getLearningSteps({ scene, run }) {
  if (!run || !Array.isArray(run.frames)) return []
  return run.frames.map((frame, index, frames) => ({
    title: TITLES[frame.phase] ?? scene?.title ?? 'Base-9 step',
    narration: narrate(frame, index, frames),
    frame,
  }))
}

export default function LearningScenes({ beat, run }) {
  const frame = beat?.frame ?? run?.frames?.[0]
  if (!frame) return <p role="status">Enter valid input to see this scene.</p>
  return <>
    <IndexedSequence label="Base-9 digits, least significant first" length={frame.digits.length} valueAt={i => frame.digits[i]} />
    <p>Remaining quotient: <strong>{frame.quotient}</strong></p>
    <output aria-label="Result">{frame.result === null ? `Remaining quotient: ${frame.quotient}` : `Result: ${frame.result}`}</output>
  </>
}
