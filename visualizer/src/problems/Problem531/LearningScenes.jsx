// Learning scenes for Lonely Pixel I. Beats are built from the real trace frames produced by buildTrace,
// so every narration line describes a state the algorithm actually reached.
import LonelyPixelIScene from './LonelyPixelIScene'

export default function LonelyPixelILearningScene({ step, run }) {
  return <LonelyPixelIScene step={step ?? run?.frames?.[0]} />
}

const PHASE_TITLES = {
  init: 'Start with empty tallies',
  scan: 'Read the next cell',
  count: 'Record a black pixel',
  count_done: 'Totals are final',
  check: 'Judge a pixel',
  lonely: 'Lonely pixel found',
  done: 'Answer ready',
}

function narrate(frame) {
  const { phase, r, c, rowCount, colCount, lonely, picture } = frame
  switch (phase) {
    case 'init':
      return `Before judging any pixel we need the number of black pixels in each line. There are ${rowCount.length} rows and ${colCount.length} columns, and every tally starts at zero.`
    case 'scan':
      return `The first pass visits [${r}, ${c}]. Only black cells add to a tally, so this white or black cell is inspected now.`
    case 'count':
      return `Cell [${r}, ${c}] is black. Its row now holds ${rowCount[r]} and its column now holds ${colCount[c]} black pixel${colCount[c] === 1 ? '' : 's'}.`
    case 'count_done':
      return 'The first pass is finished, so every row and column tally is the true total for that line. The second pass can rely on them.'
    case 'check': {
      const black = picture[r][c] === 'B'
      if (!black) return `[${r}, ${c}] is white, so it can never be a lonely pixel and the check moves on.`
      return `[${r}, ${c}] is black. Its row tally is ${rowCount[r]} and its column tally is ${colCount[c]}. It qualifies only if both are exactly 1.`
    }
    case 'lonely':
      return `[${r}, ${c}] is the only black pixel in both its row and its column, so it is counted. The running total is ${lonely}.`
    case 'done':
      return `Every pixel has been judged. The number of lonely pixels is ${lonely}, and that is the answer.`
    default:
      return frame.message ?? ''
  }
}

// Returns one beat per trace frame: {title, narration, frame}.
export function getLearningSteps({ scene, run } = {}) {
  void scene
  const frames = run?.frames
  if (!Array.isArray(frames) || frames.length === 0) {
    throw new Error('BLOCKED: no trace frames available for Lonely Pixel I.')
  }
  return frames.map(frame => ({
    title: PHASE_TITLES[frame.phase] ?? 'Step',
    narration: narrate(frame),
    frame,
  }))
}
