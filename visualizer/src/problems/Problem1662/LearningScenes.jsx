import { buildTrace } from './algorithm.js'
import { EDGE_SCENES } from './learningSteps.js'

export { getLearningSteps } from './learningSteps.js'

const IMPLEMENTATION = ['start', 'pull', 'compare', 'done']

const cellStyle = (on, tone) => ({
  minWidth: 22, textAlign: 'center', fontFamily: 'monospace', padding: '2px 4px', borderRadius: 4,
  border: '1px solid var(--border)', fontWeight: on ? 700 : 400,
  background: on ? (tone === 'bad' ? 'var(--danger, #c0392b)' : 'var(--primary)') : 'var(--surface)',
  color: on ? 'var(--on-primary, #fff)' : 'var(--text)',
  opacity: tone === 'spent' ? 0.45 : 1,
})

// Each chunk is drawn as its own box of letters. The cursor sits on one letter of one chunk.
// Chunks before the cursor's chunk are dimmed because the walk has already used them.
function CursorChunks({ label, chunks, cursor, bad = false }) {
  return <div aria-label={`${label} chunks`} style={{ margin: '6px 0' }}>
    <strong>{label}</strong>
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 4 }}>
      {chunks.map((chunk, ci) => <span key={ci} data-chunk={ci} style={{
        display: 'inline-flex', gap: 2, padding: 3, borderRadius: 6,
        border: `1px dashed ${cursor && cursor.chunk === ci ? 'var(--primary)' : 'var(--border)'}`,
      }}>
        {[...chunk].map((ch, pos) => {
          const on = cursor && cursor.chunk === ci && cursor.pos === pos
          const spent = cursor && ci < cursor.chunk
          return <span key={pos} style={cellStyle(on, on && bad ? 'bad' : spent ? 'spent' : undefined)}>{ch}</span>
        })}
      </span>)}
    </div>
  </div>
}

// The spelled text so far, with the letters that matched in order.
function MatchedStrip({ word, matched, bad }) {
  const done = word.slice(0, matched)
  return <p aria-label="Matched letters">
    Matched so far: <span style={{ fontFamily: 'monospace' }}>{done || '(none)'}</span>
    {bad ? <span> · mismatch at position {matched}</span> : null}
  </p>
}

// Draws one trace frame: both chunk rows with cursors, plus the matched text.
function FrameView({ input, frame, run }) {
  const { left, right, matched, mismatch } = frame.snapshot
  const spelled = input.word1.join('')
  return <div>
    <CursorChunks label="word1" chunks={input.word1} cursor={left} bad={mismatch} />
    <CursorChunks label="word2" chunks={input.word2} cursor={right} bad={mismatch} />
    {left && right ? <p>Comparing word1 "{left.ch}" with word2 "{right.ch}".</p> : null}
    <MatchedStrip word={spelled} matched={matched} bad={mismatch} />
    {frame.phase === 'done' ? <p>Answer: <output>{String(run.result)}</output></p> : null}
  </div>
}

// The frame where the decision is visible: the mismatch, or the last matched letter, or the start.
function decisiveFrame(run) {
  return run.frames.findLast(f => f.snapshot.mismatch)
    ?? run.frames.findLast(f => f.snapshot.left)
    ?? run.frames[0]
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const edgeInput = EDGE_SCENES[id]
  const input = edgeInput ?? run?.input
  if (!input) return null
  const trace = edgeInput ? buildTrace(edgeInput) : run

  if (IMPLEMENTATION.includes(id)) {
    const frames = trace.frames.filter(frame => frame.phase === id)
    return <>
      {frames.map((frame, index) => <div key={index} style={{ marginBottom: 8 }}>
        <FrameView input={input} frame={frame} run={trace} />
        <p>{frame.message}</p>
      </div>)}
    </>
  }

  if (edgeInput) {
    const frame = decisiveFrame(trace)
    return <>
      <FrameView input={input} frame={frame} run={trace} />
      <p role="status">Answer: {String(trace.result)}</p>
    </>
  }

  if (id === 'intuition-stream') {
    const stream = [...input.word1.join('')]
    return <>
      <CursorChunks label="word1" chunks={input.word1} />
      <p>Flattened stream: <span style={{ fontFamily: 'monospace' }}>{stream.join(' ')}</span></p>
    </>
  }

  if (id === 'intuition-cursors' || id === 'intuition-stop') {
    const start = { chunk: 0, pos: 0 }
    return <>
      <CursorChunks label="word1" chunks={input.word1} cursor={start} />
      <CursorChunks label="word2" chunks={input.word2} cursor={start} />
      <p>Each array keeps one cursor: a chunk index and a position inside that chunk.</p>
    </>
  }

  return <>
    <CursorChunks label="word1" chunks={input.word1} />
    <CursorChunks label="word2" chunks={input.word2} />
    {run ? <p role="status">Answer: {String(run.result)}</p> : null}
  </>
}
