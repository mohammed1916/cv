// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import BurstBalloonsScene from './BurstBalloonsScene';

// Narration for the scenes that are not tied to one trace frame. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is a row of balloon values. Bursting one balloon earns the product of its value and the values of its two current neighbours. The output is the most coins you can collect after every balloon has burst.',
  'padding': 'Add a virtual balloon of value 1 at each end. Balloons at the ends have only one real neighbour, and the padding gives them the second neighbour the formula needs. The padded row is the one the table is built on.',
  'last-balloon': 'Instead of asking which balloon bursts first, ask which balloon bursts last inside an interval. Its two outside neighbours are still present at that moment, so the two sides of the interval become independent smaller problems.',
  'choose-k': 'For each interval (l, r), try every balloon k strictly between them as the last one burst. Its coins are the product of the two outside neighbours and its own value, plus the best totals already stored for the two sides.',
  'keep-best': 'Compare the total for this k with the best total seen so far for the same interval. The table keeps the larger value, so after all choices of k the cell holds the best possible result for that interval.',
  'answer': 'Shorter intervals are finished before longer ones, so every table cell the answer needs is ready. The whole padded row is the last interval, and its cell is the maximum number of coins.',
}

// Stable scene ids that the story wiring can refer to. Frame-driven scenes follow the trace phases.
export const FRAME_SCENES = {
  'choose-k': frame => frame.phase === 'choose',
  'keep-best': frame => frame.phase === 'update',
}

// Frames for the phases that come before the table is filled.
const isInitFrame = frame => frame.phase === 'init'
const isDoneFrame = frame => frame.phase === 'done'

// Shows what the frame is about: the interval, the candidate k, and the arithmetic when it exists.
function Arithmetic({ frame }) {
  if (frame.left === null || frame.left === undefined) return null
  return <p aria-label="Interval being scored">
    Interval ({frame.left}, {frame.right}){frame.k !== null && frame.k !== undefined ? <>, candidate k = {frame.k}</> : null}
    {frame.coins !== null && frame.coins !== undefined ? <>, coins for k = {frame.coins}</> : null}
  </p>
}

// Shows the comparison of the new total with the stored best, when the frame has one.
function Compare({ frame }) {
  if (!frame.compare) return null
  return <div aria-label="Compare totals" style={{ display: 'flex', gap: 12, flexWrap: 'wrap', fontFamily: 'monospace' }}>
    <span>{frame.compare.left.label}: <output>{frame.compare.left.value}</output></span>
    <span>{frame.compare.op}</span>
    <span>{frame.compare.right.label}: <output>{frame.compare.right.value}</output></span>
    <p style={{ width: '100%', margin: 0 }}>{frame.compare.verdict}</p>
  </div>
}

// The scene shows the frame's real state: the padded row, the table and the current candidate.
function FrameScene({ run, frame, text }) {
  return <>
    <p>{text}</p>
    <Arithmetic frame={frame} />
    <BurstBalloonsScene run={run} step={frame} />
    <Compare frame={frame} />
    {frame.why ? <p>{frame.why}</p> : null}
  </>
}

// Replays the table from the first frame without any input from the story. The padded row comes from the run.
function PaddingScene({ run }) {
  const frame = run.frames.find(isInitFrame)
  return <>
    <p>{SCENE_TEXT.padding}</p>
    {frame ? <BurstBalloonsScene run={run} step={frame} /> : null}
  </>
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene?.id
  const text = SCENE_TEXT[id]

  if (id === 'input-output' || id === 'last-balloon') {
    const frame = run?.frames?.find(isInitFrame)
    return <>
      <p>{text}</p>
      {id === 'last-balloon' && frame ? <BurstBalloonsScene run={run} step={frame} /> : null}
    </>
  }

  if (id === 'padding') return <PaddingScene run={run} />

  if (FRAME_SCENES[id] && run?.frames) {
    // The beat carries the frame it narrates, so each step shows its own state.
    const frame = beat?.frame ?? run.frames.find(FRAME_SCENES[id])
    if (!frame) return <p>{text}</p>
    return <FrameScene run={run} frame={frame} text={text} />
  }

  if (id === 'answer') {
    const frame = run?.frames?.find(isDoneFrame)
    return <>
      <p>{text}</p>
      {frame ? <FrameScene run={run} frame={frame} text={text} /> : null}
    </>
  }

  return <p>{text ?? scene?.title}</p>
}

// One beat per trace frame for the frame-driven scenes, and one authored beat for the rest.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = FRAME_SCENES[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({
      title: scene.title,
      narration: `${SCENE_TEXT[scene.id]} ${frame.message}`,
      frame,
    }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}
