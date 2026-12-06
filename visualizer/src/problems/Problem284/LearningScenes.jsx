// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// The wrapper keeps one value of look-ahead in a buffer, so each scene shows the underlying
// sequence, which cell the buffer holds, and which values have already been returned.

const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-peek': frame => frame.phase === 'peek',
  'impl-next': frame => frame.phase === 'next',
  'impl-hasnext': frame => frame.phase === 'hasNext',
  'impl-done': frame => frame.phase === 'done',
}

const SCENE_TEXT = {
  'input-output': 'The input lists the underlying values, then the operations to run in order. The answer is the list of outputs from peek, next and hasNext, in call order.',
  'expected-answer': 'Each output comes from the buffer or from the underlying sequence at that moment. peek never consumes a value, so repeated peeks return the same value.',
}

const CELL = {
  base: { minWidth: 34, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', fontWeight: 700 },
  plain: { background: 'var(--surface)', color: 'var(--text)' },
  consumed: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.45, textDecoration: 'line-through' },
  buffer: { background: 'var(--primary)', color: 'var(--on-primary, #fff)' },
}

// Replays the sequence cells for one frame: returned values are struck through, the buffer is highlighted.
function Sequence({ run, frame }) {
  const values = run.input.values
  const buffered = frame.buffer !== null
  const bufferIndex = buffered ? frame.pulled - 1 : -1
  const returned = frame.pulled - (buffered ? 1 : 0)
  if (!values.length) return <p><em>The underlying sequence is empty.</em></p>
  return <div aria-label="Underlying sequence" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {values.map((value, index) => {
      const state = index === bufferIndex ? 'buffer' : index < returned ? 'consumed' : 'plain'
      const caption = index === bufferIndex ? 'buffer' : index < returned ? 'returned' : index >= frame.pulled ? 'not pulled' : ''
      return <span key={index} style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
        <span style={{ ...CELL.base, ...CELL[state] }}>{value}</span>
        <small style={{ fontSize: '0.7em', minHeight: 14 }}>{caption}</small>
      </span>
    })}
  </div>
}

// The operation list. The current call is highlighted, and calls before it are dimmed.
function Operations({ run, frame }) {
  return <div aria-label="Operations" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {run.input.ops.map((op, index) => <span key={index} style={{
      padding: '3px 8px', borderRadius: 4, border: '1px solid var(--border)', fontFamily: 'monospace', fontSize: '0.9em',
      opacity: frame.opIndex >= 0 && index < frame.opIndex ? 0.5 : 1,
      fontWeight: index === frame.opIndex ? 700 : 400,
      background: index === frame.opIndex ? 'var(--primary)' : 'var(--surface)',
      color: index === frame.opIndex ? 'var(--on-primary, #fff)' : 'var(--text)',
    }}>{op}</span>)}
  </div>
}

function Outputs({ frame }) {
  if (!frame.output.length) return <p><small>No outputs yet.</small></p>
  return <p>Outputs so far: {frame.output.map((value, index) => <output key={index} style={{ marginRight: 6, fontFamily: 'monospace', fontWeight: 700 }}>{String(value)}</output>)}</p>
}

// Shows the frame's own explanation from the trace, so the picture and the code line match the same step.
function FrameScene({ run, frame }) {
  return <>
    <Sequence run={run} frame={frame} />
    <Operations run={run} frame={frame} />
    <p>Buffer: <strong>{frame.buffer === null ? 'NONE (end)' : frame.buffer}</strong></p>
    <p>{frame.message}</p>
    <Outputs frame={frame} />
  </>
}

// Whole-run scene for the input and the final answer. Shows the sequence before any call runs.
function Overview({ run }) {
  const finalFrame = run.frames[run.frames.length - 1]
  return <>
    <Sequence run={run} frame={run.frames[0]} />
    <Operations run={run} frame={{ opIndex: -1 }} />
    <p>Result for the current input: <output>{JSON.stringify(run.result)}</output></p>
    <Outputs frame={finalFrame} />
  </>
}

// Each scene narrates the trace frames of one kind of step. The narration is the frame's own text.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: frame.why, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (!run) return <p>No valid input for this scene.</p>

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <FrameScene run={run} frame={frame} />
    </li>)}</ol>
  }

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Overview run={run} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
