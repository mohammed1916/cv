// Guided scenes for Problem 539. Every beat is drawn from a real trace frame of the run the walkthrough uses,
// so the picture and the narration always describe the same solver step.
import DayClockScene from './DayClockScene'

const hhmm = minute => `${String(Math.floor(minute / 60)).padStart(2, '0')}:${String(minute % 60).padStart(2, '0')}`

// Each scene id selects the frames that belong to it. Frames keep their own message, so the beat text
// reports the real numbers from that step.
const SCENE_FRAMES = {
  'input-output': frame => frame.phase === 'init' && frame.activeLine === 1,
  convert: frame => frame.phase === 'convert',
  sort: frame => frame.phase === 'sort',
  compare: frame => frame.phase === 'compare' && frame.diff !== null,
  wrap: frame => frame.phase === 'wrap',
  done: frame => frame.phase === 'done',
}

const SCENE_TEXT = {
  'input-output': 'The input is a list of clock times written as HH:MM. The answer is the smallest number of minutes between any two of them, measured on a 24-hour circle, so 23:59 and 00:01 are only two minutes apart.',
  convert: 'Each time is split into hours and minutes, and the hours are multiplied by 60 and added to the minutes. Once every time is a plain count of minutes after midnight, subtraction gives a gap directly.',
  sort: 'After sorting, two times that are close on the clock sit next to each other in the list. That lets the scan check only neighbouring pairs instead of every pair.',
  compare: 'The gap between two neighbours is the later minute minus the earlier one. The scan keeps the smallest gap seen so far, and a new gap replaces it only when it is strictly smaller.',
  wrap: 'The last time and the first time may be close through midnight, which a neighbour check never sees. Their gap is 1440 minus the later time plus the earlier time, and it competes with the best neighbour gap.',
  done: 'Every neighbouring pair and the midnight gap have now been compared. The best value left is the minimum difference, and it is the answer returned by the function.',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const text = SCENE_TEXT[scene.id]
  const pick = SCENE_FRAMES[scene.id]
  if (!text || !pick) return []
  const frames = run.frames.filter(pick)
  if (frames.length === 0) return []
  return frames.map(frame => ({
    title: scene.title,
    narration: `${text} In this step: ${frame.message}`,
    frame,
  }))
}

// Draws the same 24-hour axis as the normal view, for whichever trace frame the walkthrough is showing.
export default function LearningScene({ run, step }) {
  if (!run || !step) return null
  return <div className="learning-539" data-minutes={(step.minutes ?? []).map(hhmm).join(' ')}>
    <DayClockScene run={run} step={step} />
  </div>
}
