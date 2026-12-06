// Guided-story scenes for Reverse Words in String III. Each scene is one phase of the trace
// (split, iterate, reverse, append, join, done). Every beat is a real frame from buildTrace,
// and the drawing reads only that frame, through the same ReverseWordsScene used by the normal view.
import ReverseWordsScene from './ReverseWordsScene'

// Independently authored narration for each phase. The frame's own message and reason are appended.
const PHASE_TEXT = {
  split: 'First, the sentence is cut at every space. Each piece becomes one list item, and the list keeps the original order.',
  iterate: 'Next, the loop picks up one piece from the list, moving left to right. Only that piece is changed on this turn.',
  reverse: 'Now the letters inside this piece are flipped end to end. The piece keeps its length, and the spaces around it are untouched.',
  append: 'The flipped piece is added to the output list at the same position it had before, so the word order does not change.',
  join: 'When every piece has been handled, the pieces are glued back together with single spaces, which restores the original separators.',
  done: 'The loop is finished, and the joined string is returned as the answer.',
}

const PHASE_TITLE = {
  split: 'Split the sentence at spaces',
  iterate: 'Take the next word',
  reverse: 'Reverse the letters of the word',
  append: 'Collect the reversed word',
  join: 'Join with the original spaces',
  done: 'Return the result',
}

// Returns one beat per frame on the scene's phase. Unknown scene ids produce no beats.
export function getLearningSteps({ scene, run }) {
  if (!run || !scene || !PHASE_TEXT[scene.id]) return []
  return run.frames
    .filter(frame => frame.phase === scene.id)
    .map(frame => ({
      title: scene.title ?? PHASE_TITLE[scene.id],
      narration: `${PHASE_TEXT[scene.id]} ${frame.message} ${frame.why}`,
      frame,
    }))
}

// Draws the frame of the current beat. Without a step, it shows the first frame of the scene's phase.
export default function LearningScene({ scene, run, step }) {
  if (!run) return null
  const frame = step ?? run.frames.find(item => item.phase === scene?.id) ?? run.frames[0]
  return <ReverseWordsScene run={run} step={frame} />
}
