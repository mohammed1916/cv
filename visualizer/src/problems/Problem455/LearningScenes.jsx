// Scenes for the guided story. Every picture is drawn from the frames of the same run the walkthrough uses.
import CookieMatchScene from './CookieMatchScene'

// Each scene shows the trace frames with one phase, in the order the code runs them.
const SCENE_PHASES = {
  start: ['start'],
  sort: ['sorted'],
  pointers: ['init_pointers'],
  compare: ['checking'],
  satisfied: ['matched'],
  'skip-cookie': ['skip_cookie'],
  done: ['done'],
}

// Narration for each scene. Frame-specific reasons come from the trace itself.
export const SCENE_TEXT = {
  start: 'Read the greed factors and the cookie sizes as given. Nothing is matched yet, and the two lists are not in order.',
  sort: 'Sort both lists in ascending order. Then the least demanding child and the smallest cookie are at the front, so one scan can meet them in order.',
  pointers: 'Set i to the first child and j to the first cookie. The loop runs while both pointers are still inside their lists.',
  compare: 'Compare the cookie at j with the greed factor of the child at i. The cookie works only when it is at least that large.',
  satisfied: 'The cookie is big enough, so the child is satisfied and takes it. Both pointers move on, because each cookie serves one child.',
  'skip-cookie': 'The cookie is too small even for this child. The children are sorted, so no later child needs less, and this cookie is passed over.',
  done: 'One of the lists has run out. The number of satisfied children is the answer.',
}

// Reads the frames that belong to one scene. Returns a step per frame, with narration from the trace.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phases = SCENE_PHASES[scene.id]
  if (!phases) return []
  const frames = run.frames.filter(frame => phases.includes(frame.phase))
  if (!frames.length) return [{ title: scene.title, narration: SCENE_TEXT[scene.id] }]
  return frames.map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.why}`, frame }))
}

// Describes the comparison made on a checking frame, using the values from the trace.
function Comparison({ compare }) {
  return <p role="status">
    {compare.left.label} {compare.left.value} {compare.op} {compare.right.label.toLowerCase()} {compare.right.value}. {compare.verdict}
  </p>
}

export default function LearningScenes({ scene, run }) {
  const phases = SCENE_PHASES[scene.id]
  const text = SCENE_TEXT[scene.id] ?? scene.title
  if (!phases) return <p>{text}</p>

  const frames = run.frames.filter(frame => phases.includes(frame.phase))
  if (!frames.length) {
    const emptyCookies = scene.id === 'compare' && run.input.cookies.length === 0
    return <>
      <p>{text}</p>
      <p>{emptyCookies ? 'No cookie is compared, because the cookie list is empty.' : 'This step does not run for the current input.'}</p>
    </>
  }

  return <>
    <p>{text}</p>
    <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.why}</p>
      <CookieMatchScene run={run} step={frame} />
      {frame.compare && <Comparison compare={frame.compare} />}
    </li>)}</ol>
  </>
}
