// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Each scene is one kind of decision in the backtracking search. Its beats are the trace frames of that kind,
// so the board shown always matches the code line the narration describes.
import SudokuSolverScene from './SudokuSolverScene'

// The scene ids a story stage can list. The title is shown in the scene navigation.
export const SCENES = [
  { id: 'sudoku-start', title: 'Start at the first cell' },
  { id: 'sudoku-clue', title: 'Skip a clue' },
  { id: 'sudoku-reject', title: 'Reject a digit' },
  { id: 'sudoku-fit', title: 'Accept a digit that fits' },
  { id: 'sudoku-place', title: 'Place a guess' },
  { id: 'sudoku-deeper', title: 'Go deeper' },
  { id: 'sudoku-undo', title: 'Undo a guess' },
  { id: 'sudoku-done', title: 'Board is solved' },
]

// Frame test for each scene. A rejected digit is a try frame that found a clash in its unit.
const MATCHES = {
  'sudoku-start': frame => frame.phase === 'init',
  'sudoku-clue': frame => frame.phase === 'skip',
  'sudoku-reject': frame => frame.phase === 'try' && frame.reason !== null,
  'sudoku-fit': frame => frame.phase === 'try' && frame.reason === null,
  'sudoku-place': frame => frame.phase === 'place',
  'sudoku-deeper': frame => frame.phase === 'recurse',
  'sudoku-undo': frame => frame.phase === 'backtrack',
  'sudoku-done': frame => frame.phase === 'done',
}

// One beat per matching frame. The narration is the frame's own explanation, which names the real cells and digits.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const matches = MATCHES[scene.id]
  if (!matches) return []
  return run.frames
    .filter(matches)
    .map(frame => ({ title: scene.title, narration: frame.why, frame }))
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame
  if (!frame || !run) return null
  return <div className="guided-learning__scene-body" aria-label={scene.title}>
    <SudokuSolverScene run={run} step={frame} />
    <p>{frame.why}</p>
    {frame.compare && <p>
      {frame.compare.left.label} {frame.compare.left.value} {frame.compare.op} {frame.compare.right.label} {String(frame.compare.right.value)}: {frame.compare.verdict}
    </p>}
  </div>
}

export { SCENES as learningScenes }
