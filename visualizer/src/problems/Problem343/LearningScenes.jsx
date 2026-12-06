// Scenes for the guided story of Integer Break. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace } from './algorithm.js'

// Scene ids used by this file. The shared storyGuide wiring should list these ids in its stages.
export const SCENE_IDS = [
  'input-output',
  'req-two-parts',
  'intuition-sides',
  'edge-smallest',
  'impl-init',
  'impl-outer',
  'impl-try',
  'impl-update',
  'impl-done',
]

const PHASE_FOR_SCENE = {
  'impl-init': 'init',
  'impl-outer': 'outer',
  'impl-try': 'try',
  'impl-update': 'update',
  'impl-done': 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-init': 'Create the table with zeros for sizes 0 to n, then set dp[1] = 1 as the base case. Every later entry is built from these smaller entries.',
  'impl-outer': 'Move to the next size i. Its entry is computed from smaller entries that are already final.',
  'impl-try': 'Try one split of i into j and i - j. Each side uses its best value, and the product of the two sides is the candidate.',
  'impl-update': 'Compare the candidate with the best product seen so far for i, and keep the larger one.',
  'impl-done': 'Every size has been processed, so dp[n] holds the answer.',
}

const TEXT_SCENES = {
  'input-output': 'The input is one integer n. The output is the largest product that can be made by writing n as a sum of at least two positive whole numbers and multiplying those numbers together.',
  'req-two-parts': 'The parts must be positive whole numbers, and there must be at least two of them. Keeping n as a single part is not allowed. For n = 5 the splits 1 + 4 give 4, 2 + 3 give 6, and 1 + 1 + 3 give 3, so the answer is 6.',
  'intuition-sides': 'A split i = j + (i - j) has two sides. Each side may stay whole, or be split further using its own best product, which is a smaller problem already solved. So each side takes the larger of its size and its dp value.',
  'edge-smallest': 'For n = 2 the only split is 1 + 1, which gives product 1. The loop runs once and returns dp[2] = 1. This case checks that a split is always made, even when the product is small.',
}

const SIDE_CHANGES = frame => frame.phase === 'try' && (frame.factorA !== frame.j || frame.factorB !== frame.i - frame.j)

// First split in a run where one side uses its dp value instead of staying whole.
function findSideFrame(frames) {
  return frames.find(SIDE_CHANGES) ?? null
}

// Frames for the edge case. A fixed two-element run is used so the case always appears.
const EDGE_FRAMES = () => buildTrace(2).frames

function framesForScene(sceneId, run) {
  if (sceneId === 'edge-smallest') return EDGE_FRAMES()
  if (sceneId === 'impl-init' || sceneId === 'impl-outer' || sceneId === 'impl-try' || sceneId === 'impl-update' || sceneId === 'impl-done') {
    return run ? run.frames.filter(frame => frame.phase === PHASE_FOR_SCENE[sceneId]) : []
  }
  return []
}

// Narration beats for the guided walkthrough. Each implementation beat carries the frame it describes.
export function getLearningSteps({ scene, run }) {
  const id = scene.id
  if (PHASE_FOR_SCENE[id] || id === 'edge-smallest') {
    const frames = framesForScene(id, run)
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[id] ?? ''} ${frame.message}`.trim(), frame }))
  }
  if (id === 'input-output' && run) {
    return [{ title: scene.title, narration: `${TEXT_SCENES[id]} For n = ${run.input}, the answer is ${run.result}.` }]
  }
  if (id === 'intuition-sides') {
    const frame = run ? findSideFrame(run.frames) : null
    const beat = { title: scene.title, narration: TEXT_SCENES[id] }
    return frame ? [{ ...beat, frame, narration: `${TEXT_SCENES[id]} ${frame.message}` }] : [beat]
  }
  const text = TEXT_SCENES[id]
  return text ? [{ title: scene.title, narration: text }] : []
}

const CELL = {
  minWidth: 34, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
  border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)',
  display: 'inline-flex', flexDirection: 'column', alignItems: 'center',
}
const HOT = { outline: '2px solid var(--primary)' }
const SPLIT = { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }

// The dp table as a row of cells. The current size i is outlined; the two split sides are filled.
function DpRow({ dp, i = null, j = null }) {
  return <div aria-label="dp table" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {dp.map((value, index) => {
      const split = j !== null && (index === j || index === i - j)
      const hot = i !== null && index === i
      return <span key={index} style={{ ...CELL, ...(hot ? HOT : {}), ...(split ? SPLIT : {}) }}>
        <small>{index}</small>
        <strong>{value}</strong>
      </span>
    })}
  </div>
}

// One frame of the implementation: the table, the split under test and the candidate it gives.
function FrameDetail({ frame }) {
  const inTry = frame.phase === 'try'
  const inUpdate = frame.phase === 'update'
  const showI = frame.phase !== 'init'
  return <li>
    <p>{frame.message}</p>
    <DpRow dp={frame.dp} i={showI ? frame.i : null} j={inTry || inUpdate ? frame.j : null} />
    {inTry && <small>factors {frame.factorA} × {frame.factorB} = {frame.candidate}</small>}
    {inUpdate && frame.compare && <small>{frame.compare.left.label} {frame.compare.left.value} {frame.compare.op} {frame.compare.right.label} {frame.compare.right.value}. {frame.compare.verdict}</small>}
  </li>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (id === 'edge-smallest') {
    const frames = EDGE_FRAMES()
    return <>
      <p>{TEXT_SCENES[id]}</p>
      <ol>{frames.map((frame, index) => <FrameDetail key={index} frame={frame} />)}</ol>
    </>
  }

  if (PHASE_FOR_SCENE[id]) {
    const frames = framesForScene(id, run)
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <>
      <p>{IMPLEMENTATION_TEXT[id]}</p>
      <ol>{frames.map((frame, index) => <FrameDetail key={index} frame={frame} />)}</ol>
    </>
  }

  if (id === 'input-output') return <>
    <p>{TEXT_SCENES[id]}</p>
    {run && <p>For n = <output>{run.input}</output>, the answer is <output>{run.result}</output>.</p>}
  </>

  if (id === 'intuition-sides') {
    const frame = run ? findSideFrame(run.frames) : null
    return <>
      <p>{TEXT_SCENES[id]}</p>
      {frame
        ? <figure>
          <DpRow dp={frame.dp} i={frame.i} j={frame.j} />
          <figcaption>{frame.message}</figcaption>
        </figure>
        : <p>No side uses a stored value for this input. Larger inputs such as 6 show it.</p>}
    </>
  }

  const text = TEXT_SCENES[id]
  return text ? <p>{text}</p> : null
}
