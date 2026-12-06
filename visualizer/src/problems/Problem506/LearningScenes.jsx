// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput, code } from './algorithm'

// Each scene shows the trace frames of one phase. The phase names come from algorithm.js.
export const STEP_PHASES = {
  'sort-order': 'sort',
  'rank-walk': 'rank',
  'medal-labels': 'medal',
  'numeric-labels': 'plain',
  'write-answer': 'assign',
  'finished': 'done',
}

// Authored inputs for the edge scenes. They are our own small examples, not statement examples.
export const edgeExamples = [
  { sceneId: 'edge-two-athletes', label: 'Two athletes: only medals', input: '7,9' },
  { sceneId: 'edge-medal-boundary', label: 'Four athletes: the first numeric label is 4', input: '10,30,20,40,5' },
]

// Narration for every scene. Each frame adds its own sentence from the trace.
export const SCENE_TEXT = {
  'input-output': 'The input is a list of unique non-negative scores. The output has one label per athlete, in the same order as the input: a medal name for the top three, and the rank number as text for everyone else.',
  'expected-answer': 'The label of each athlete depends only on how many scores are larger than theirs. Sorting the positions by score gives that rank directly.',
  'sort-order': 'Sort the positions by score, highest first. The position in this order is the rank, and the original position is kept so the label can be written back.',
  'rank-walk': 'Walk the sorted order from rank 1 to rank n. Each step takes the athlete at the next rank.',
  'medal-labels': 'Ranks 1, 2 and 3 are the medal places. The check rank <= 3 decides the medal name.',
  'numeric-labels': 'Ranks from 4 onward have no medal. Their label is the rank number written as text.',
  'write-answer': 'Write the label into the answer at the athlete original position, so each athlete keeps their own result.',
  'finished': 'Every rank from 1 to n has been written. The answer array is complete and is returned.',
}

// Runs the same trace the walkthrough uses. Returns the frames and the answer for a small authored input.
export function traceFor(input) {
  return buildTrace(parseInput(input))
}

// One step per frame of the scene's phase. The narration is the trace text for that frame.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = STEP_PHASES[scene.id]
  if (phase) {
    return run.frames
      .filter(frame => frame.phase === phase)
      .map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.why}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

const CELL = {
  display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 52, padding: '4px 8px',
  border: '1px solid var(--border)', borderRadius: 6, fontFamily: 'monospace', fontSize: 12,
}
const HOT = { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }
const DONE = { background: 'var(--surface)', color: 'var(--text)' }
const MEDAL_STYLE = { background: '#fef3c7', color: '#0f172a' }

const ROW = { display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }

// The scores at their original positions. The athlete handled by this frame is highlighted.
function ScoreRow({ frame }) {
  return <div aria-label="Scores at original positions" style={ROW}>
    {frame.scores.map((score, index) => <span key={index} style={{ ...CELL, ...(index === frame.idx ? HOT : DONE) }}>
      <small>{index}</small>
      <b>{score}</b>
    </span>)}
  </div>
}

// The sorted order, highest score first. The chip at the current rank is highlighted.
function OrderRow({ frame }) {
  if (!frame.order.length) return null
  return <div aria-label="Sorted order, highest first" style={ROW}>
    <span>Order:</span>
    {frame.order.map((position, k) => {
      const current = frame.rank > 0 && k === frame.rank - 1
      const placed = k < frame.placed
      return <span key={k} style={{ ...CELL, ...(current ? HOT : placed ? DONE : { ...DONE, opacity: 0.6 }) }}>
        <small>rank {k + 1}</small>
        <b>{frame.scores[position]}</b>
      </span>
    })}
  </div>
}

// The answer array. The cell written by this frame is highlighted, and medal labels are tinted.
function AnswerRow({ frame }) {
  return <div aria-label="Answer array" style={ROW}>
    <span>answer[]:</span>
    {frame.answer.map((text, index) => {
      const written = index === frame.idx && frame.label !== null && frame.phase === 'assign'
      const medal = text.endsWith('Medal')
      return <span key={index} style={{ ...CELL, ...(written ? HOT : medal ? MEDAL_STYLE : DONE) }}>
        <small>{index}</small>
        <b>{text || '-'}</b>
      </span>
    })}
  </div>
}

// The pseudocode line this frame is on, so the picture and the code line can be compared.
function CodeLine({ frame }) {
  const line = code[frame.activeLine - 1]
  if (!line) return null
  return <p><code>{line.trim()}</code></p>
}

function FrameView({ frame }) {
  return <>
    <CodeLine frame={frame} />
    <ScoreRow frame={frame} />
    <OrderRow frame={frame} />
    <AnswerRow frame={frame} />
    <p>{frame.message}</p>
  </>
}

function EdgeExample({ sceneId }) {
  const example = edgeExamples.find(item => item.sceneId === sceneId)
  if (!example) return null
  const sample = traceFor(example.input)
  const last = sample.frames[sample.frames.length - 1]
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <AnswerRow frame={last} />
    <p>Result for this example: <output>{sample.result.map(text => `"${text}"`).join(', ')}</output></p>
  </section>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (STEP_PHASES[id]) {
    const frames = run.frames.filter(frame => frame.phase === STEP_PHASES[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.why}</p>
      <FrameView frame={frame} />
    </li>)}</ol>
  }

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id] ?? scene.title}</p>
    <EdgeExample sceneId={id} />
  </>

  if (id === 'input-output' || id === 'expected-answer') {
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <ScoreRow frame={run.frames[0]} />
      <p>Result for the current input: <output>{run.result.map(text => `"${text}"`).join(', ')}</output></p>
    </>
  }

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
