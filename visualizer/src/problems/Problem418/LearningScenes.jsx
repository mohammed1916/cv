// Scenes for the guided story. Every picture is drawn from the frame of the same run the walkthrough uses.
import ScreenFitScene from './ScreenFitScene.jsx'

// Scene id -> trace phase. Each matching frame becomes one beat of the story.
const PHASE_FOR_SCENE = {
  'row-start': 'row',
  'place-word': 'place',
  'row-stop': 'stop',
  'sentence-wrap': 'wrap',
  'done-count': 'done',
}

const SCENE_TEXT = {
  'input-output': 'The input is a sentence of words, the number of rows and the number of columns. The output is how many complete times the sentence can be read, in order, across the screen.',
  'row-start': 'Each row begins with all of its columns free. The word pointer keeps its place from the previous row, so a sentence can continue onto the next row.',
  'place-word': 'The next word is placed when its length fits in the free columns. One space follows it, so the free width drops by the word length plus one.',
  'row-stop': 'When the next word is too long for the free columns, the row ends. Words are never split, so the same word starts the next row.',
  'sentence-wrap': 'After the last word of the sentence is placed, the pointer returns to the first word and one full sentence is counted.',
  'done-count': 'All rows are filled. The count of completed sentences is the answer.',
}

// The first beat of the input-output scene uses the start frame, so the sentence and screen are visible.
export function getLearningSteps({ scene, run }) {
  if (!run || !run.frames?.length) return []
  if (scene.id === 'input-output') {
    return [{ title: scene.title, narration: SCENE_TEXT[scene.id], frame: run.frames[0] }]
  }
  const phase = PHASE_FOR_SCENE[scene.id]
  if (!phase) {
    const text = SCENE_TEXT[scene.id]
    return text ? [{ title: scene.title, narration: text, frame: run.frames[0] }] : []
  }
  return run.frames
    .filter(frame => frame.phase === phase)
    .map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.why}`, frame }))
}

export default function ScreenFitLearningScene({ beat, run }) {
  const frame = beat?.frame ?? run?.frames?.[0]
  if (!run || !frame) return null
  return <div className="sf-learning">
    <ScreenFitScene run={run} step={frame} />
    {frame.compare && <p aria-label="Comparison">
      {frame.compare.left.label} {frame.compare.left.value} {frame.compare.op} {frame.compare.right.label} {frame.compare.right.value}. {frame.compare.verdict}
    </p>}
  </div>
}
