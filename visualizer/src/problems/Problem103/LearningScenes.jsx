// Scenes for the guided story. Every picture is drawn from the trace frames the walkthrough uses.
import { buildTrace } from './algorithm.js'

// Our own sample tree. Its levels are [4], [7, 2] and [1, 5, 9], so one odd row is reversed.
const SAMPLE_INPUT = '[4,2,7,1,5,null,9]'

// Scene ids map to one kind of trace frame, and each narration states the code line that produces it.
const FRAME_SCENES = {
  'impl-root': { phase: 'init', text: 'Line 4 puts the root in the queue, so the queue starts with one waiting node.' },
  'impl-level-size': { phase: 'level-start', text: 'The code freezes the number of nodes in the queue before it takes any of them.' },
  'impl-take': { phase: 'dequeue', text: 'The front node is removed from the queue, so nodes are taken in first-in, first-out order.' },
  'impl-add-value': { phase: 'visit', text: 'The taken node value is appended to the row for this level.' },
  'impl-queue-children': { phase: 'enqueue', text: 'Each child is queued at the back, behind every node still waiting from this level.' },
  'impl-save-row': { phase: 'level-done', text: 'When the frozen count is used up, the finished row is saved as one level.' },
  'impl-reverse': { phase: 'reverse', text: 'An odd-numbered level is reversed for the output only, and the queue is not changed.' },
  'impl-flip': { phase: 'direction', text: 'The direction flips after each saved row, so the next row runs the other way.' },
  'impl-finish': { phase: 'done', text: 'When the queue is empty, the loop ends and the saved rows are the answer.' },
}

const EDGE_INPUTS = {
  'edge-empty': { input: '[]', label: 'An empty tree has no rows.' },
  'edge-single': { input: '[7]', label: 'A single root gives one row.' },
  'edge-sparse': { input: '[1,null,2,null,3]', label: 'A chain that leans right gives one value per row.' },
}

const framesFor = (run, phase) => {
  const own = run?.frames?.filter(frame => frame.phase === phase) ?? []
  if (own.length) return { frames: own, borrowed: false }
  return { frames: buildTrace(SAMPLE_INPUT).frames.filter(frame => frame.phase === phase), borrowed: true }
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const spec = FRAME_SCENES[scene.id]
  if (spec) {
    const { frames, borrowed } = framesFor(run, spec.phase)
    const note = borrowed ? ' This sample tree shows the step, because the current input does not reach it.' : ''
    return frames.map(frame => ({ title: scene.title, narration: `${spec.text} ${frame.message}${note}`, frame }))
  }
  if (scene.id === 'input-output' || scene.id === 'expected-answer') {
    return [{ title: scene.title, narration: scene.id === 'input-output'
      ? 'The input is a level-order array of at most 15 entries, where null marks a missing child. The output is the list of rows, each row holding the values of one level.'
      : 'Each output row runs left to right for even levels and right to left for odd levels. The queue itself always visits nodes in the same order.' }]
  }
  if (EDGE_INPUTS[scene.id]) return [{ title: scene.title, narration: EDGE_INPUTS[scene.id].label }]
  return []
}

const CELL = { display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 32, padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', fontFamily: 'monospace', background: 'var(--surface)', color: 'var(--text)' }
const HOT = { ...CELL, background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }

// Queue drawn front to back. The first chip is the node the next dequeue will take.
function QueueStrip({ queue }) {
  if (!queue?.length) return <p><em>the queue is empty</em></p>
  return <div aria-label="Queue, front to back" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '6px 0' }}>
    {queue.map((node, index) => <span key={node.id} style={index === 0 ? HOT : CELL}>
      <span>{node.val}</span>
      <small style={{ fontSize: '0.7em' }}>#{node.id}{index === 0 ? ' front' : ''}</small>
    </span>)}
  </div>
}

function RowStrip({ label, values }) {
  if (!values?.length) return <p><small>{label}: none yet</small></p>
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '6px 0' }}>
    <small style={{ alignSelf: 'center' }}>{label}:</small>
    {values.map((value, index) => <span key={index} style={CELL}>{value}</span>)}
  </div>
}

// Saved output rows, each arrow showing the direction that row is printed in.
function OutputRows({ rows }) {
  if (!rows?.length) return <p><small>No output rows are saved yet.</small></p>
  return <ol aria-label="Output rows">{rows.map((row, index) => <li key={index}>
    {index % 2 ? '← ' : '→ '}[{row.join(', ')}]
  </li>)}</ol>
}

function FrameCard({ frame }) {
  const parity = frame.levelNum % 2
  return <li>
    <p>{frame.message}</p>
    <QueueStrip queue={frame.queue} />
    <RowStrip label="Working row" values={frame.level} />
    <OutputRows rows={frame.result} />
    {(frame.phase === 'reverse' || frame.phase === 'direction') && <p>
      Level {frame.levelNum}: level number mod 2 is {parity}, so the row {parity ? 'is reversed' : 'keeps its order'}.
    </p>}
  </li>
}

function Outcome({ run }) {
  const last = run.frames.at(-1)
  return <>
    <OutputRows rows={last.result} />
    <p>Result for the current input: <output>{JSON.stringify(run.result)}</output></p>
  </>
}

function EdgeExample({ scene }) {
  const example = EDGE_INPUTS[scene.id]
  if (!example) return null
  const sample = buildTrace(example.input)
  return <section aria-label="Edge example">
    <p><strong>{example.input}</strong></p>
    <OutputRows rows={sample.frames.at(-1).result} />
    <p>Result for this example: <output>{JSON.stringify(sample.result)}</output></p>
  </section>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (FRAME_SCENES[id]) {
    const { frames, borrowed } = framesFor(run, FRAME_SCENES[id].phase)
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <>
      {borrowed && <p><small>Shown on the sample tree {SAMPLE_INPUT}.</small></p>}
      <ol>{frames.map((frame, index) => <FrameCard key={index} frame={frame} />)}</ol>
    </>
  }

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{getLearningSteps({ scene, run })[0].narration}</p>
    <Outcome run={run} />
  </>

  if (EDGE_INPUTS[id]) return <>
    <p>{EDGE_INPUTS[id].label}</p>
    <EdgeExample scene={scene} />
  </>

  return <p>{scene.title}</p>
}
