// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { CODE_LINES } from './algorithm.js'

const CELL = 44

const cellStyle = {
  width: CELL, height: CELL, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center',
  fontFamily: 'monospace', borderRadius: 6, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)',
}
const KIND = {
  head: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  body: { background: 'var(--surface2, #e5e7eb)', color: 'var(--text)' },
  food: { background: 'var(--warning, #d97706)', color: '#fff', fontWeight: 700 },
  next: { background: 'transparent', border: '2px dashed var(--primary)', color: 'var(--primary)', fontWeight: 700 },
  hit: { background: 'var(--danger, #dc2626)', color: '#fff', fontWeight: 700 },
}

// Draws the grid for one frame: the snake body (head marked H), food (F) and, when a move is pending, the target cell.
function Board({ run, frame }) {
  const { width, height } = run.input
  const kindAt = (r, c) => {
    const [hr, hc] = frame.body[0] ?? [-9, -9]
    if (frame.next && frame.next[0] === r && frame.next[1] === c) {
      if (frame.phase === 'lose') return { kind: 'hit', label: '×' }
      return { kind: 'next', label: '?' }
    }
    if (hr === r && hc === c) return { kind: 'head', label: 'H' }
    if (frame.body.some(([br, bc]) => br === r && bc === c)) return { kind: 'body', label: '' }
    if (frame.food.some(([fr, fc]) => fr === r && fc === c)) return { kind: 'food', label: 'F' }
    return null
  }
  return <div role="img" aria-label={`Snake board ${width} by ${height}`} style={{ display: 'inline-grid', gridTemplateColumns: `repeat(${width}, ${CELL}px)`, gap: 4, margin: '8px 0' }}>
    {Array.from({ length: height }, (_, r) => Array.from({ length: width }, (_, c) => {
      const cell = kindAt(r, c)
      return <span key={`${r}-${c}`} style={{ ...cellStyle, ...(cell ? KIND[cell.kind] : null) }}>{cell?.label ?? ''}</span>
    }))}
  </div>
}

// Shows the line of the solver that this frame is on, so the picture and the code line match.
function CodeLine({ frame }) {
  const text = CODE_LINES[frame.activeLine - 1]
  if (!text) return null
  return <pre aria-label="Current code line" style={{ margin: '6px 0', fontFamily: 'monospace' }}><code>{`${frame.activeLine}: ${text}`}</code></pre>
}

// For a wall loss, compares the offending coordinate with the grid limit.
function BoundsCheck({ frame }) {
  if (!frame.compare) return null
  const { left, right, op, verdict } = frame.compare
  return <p>{left.label} {left.value} {op} {right.label.toLowerCase()} {right.value}. {verdict}</p>
}

// The body is shown from the head to the tail, so the first cell is the head.
function BodyList({ frame }) {
  return <p>Body from head to tail: <output>{frame.body.map(c => `[${c}]`).join(' ')}</output></p>
}

function FrameCard({ run, frame, index }) {
  return <section aria-label={`Frame ${index + 1}`} style={{ margin: '8px 0' }}>
    {frame.move && <p><strong>Move {frame.move}</strong></p>}
    <Board run={run} frame={frame} />
    <CodeLine frame={frame} />
    <p>{frame.why}</p>
    <BoundsCheck frame={frame} />
    <p>Score <output>{frame.score}</output>, length <output>{frame.body.length}</output>.</p>
    <BodyList frame={frame} />
  </section>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const frames = run.frames.filter(frame => frame.phase === scene.id)
  return frames.map(frame => ({ title: scene.title, narration: frame.why, frame }))
}

export default function LearningScenes({ scene, run }) {
  if (!run) return <p>Run the input to see this step.</p>
  const frames = run.frames.filter(frame => frame.phase === scene.id)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <>
    {frames.map((frame, index) => <FrameCard key={index} run={run} frame={frame} index={index} />)}
  </>
}
