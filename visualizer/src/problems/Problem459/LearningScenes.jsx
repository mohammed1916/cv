// Guided-learning scenes for Repeated Substring Pattern. Every picture is drawn from the trace frames
// of the same run the walkthrough uses, so each scene matches the pseudocode line it names.
import RepeatedSubstringScene from './RepeatedSubstringScene';

// Scene id -> the trace frames that show that decision, and the pseudocode line it corresponds to.
const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'start',
  'impl-length': frame => frame.phase === 'length' && frame.activeLine === 3,
  'impl-skip': frame => frame.phase === 'skip',
  'impl-extract': frame => frame.phase === 'extract',
  'impl-compare': frame => frame.phase === 'compare' || frame.phase === 'found',
  'impl-done': frame => frame.phase === 'done',
}

const SCENE_TITLES = {
  'impl-start': 'Read the length',
  'impl-length': 'Try a candidate length',
  'impl-skip': 'Skip lengths that do not divide n',
  'impl-extract': 'Take the first block',
  'impl-compare': 'Rebuild and compare',
  'impl-done': 'No length works',
  'input-output': 'Result for this input',
}

const SCENE_TEXT = {
  'impl-start': 'Read n first. Candidate block lengths run from 1 to n / 2, because a repeat needs at least two copies of the block.',
  'impl-length': 'Take the next candidate length. Only lengths that divide n can tile the string exactly, so this is checked first.',
  'impl-skip': 'The length does not divide n, so no whole number of copies fits. Nothing is built, and the loop moves to the next length.',
  'impl-extract': 'The first len characters become the candidate block. If any repeat exists at this length, this block is the one that must be copied.',
  'impl-compare': 'Copy the block n / len times and compare the result with s. Equal means a repeat was found; different means this length fails.',
  'impl-done': 'Every candidate length has been tried and none rebuilt s, so the answer is false.',
  'input-output': 'The answer for the input in the box above. Each candidate is judged by whether copying its block rebuilds s exactly.',
}

// Frame-to-scene matching, shared by the walkthrough and the picture.
function framesFor(run, id) {
  const filter = IMPLEMENTATION_FILTERS[id]
  if (!filter || !run?.frames) return []
  return run.frames.filter(filter)
}

// Narration for one scene: a sentence per frame, with the frame's own reasoning text.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const id = scene.id
  const title = SCENE_TITLES[id] ?? scene.title
  if (IMPLEMENTATION_FILTERS[id]) {
    return framesFor(run, id).map(frame => ({ title, narration: `${SCENE_TEXT[id]} ${frame.why}`, frame }))
  }
  const text = SCENE_TEXT[id]
  return text ? [{ title, narration: text }] : []
}

function Outcome({ run }) {
  const result = run?.result
  return <p>Result for the current input: <output>{result === undefined ? 'not finished' : String(result)}</output></p>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = framesFor(run, id)
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.why}</p>
      <RepeatedSubstringScene run={run} step={frame} />
      {frame.compare && <p aria-label="Comparison">
        {frame.compare.left.label}: <code>{String(frame.compare.left.value)}</code> {frame.compare.op} {frame.compare.right.label}: <code>{String(frame.compare.right.value)}</code>. {frame.compare.verdict}
      </p>}
    </li>)}</ol>
  }

  return <p>{SCENE_TEXT[id] ?? 'No picture is available for this scene.'}</p>
}
