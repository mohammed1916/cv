// Scenes for the guided story. Each scene id is an algorithm phase id, and every picture is drawn from one trace frame.
import { phases, MOVES } from './algorithm'

const DIRECTION = Object.fromEntries(MOVES.map(([dr, dc, letter]) => [letter, [dr, dc]]))

const sameCell = (cell, r, c) => Array.isArray(cell) && cell[0] === r && cell[1] === c

// Cells the ball passes over on one roll, from the popped cell to the stop cell (inclusive of the stop).
function rollCells(frame) {
  if (!frame.roll || !frame.cell || frame.roll.steps === 0) return new Set()
  const [dr, dc] = DIRECTION[frame.roll.letter]
  const cells = new Set()
  for (let k = 1; k <= frame.roll.steps; k++) cells.add(`${frame.cell[0] + dr * k},${frame.cell[1] + dc * k}`)
  return cells
}

// The maze with walls, the ball and hole, finalized cells, the popped cell and the roll it makes.
function MazeGrid({ run, frame }) {
  const { maze, ball, hole } = run.input
  const cols = maze[0].length
  const passed = rollCells(frame)
  return <div role="img" aria-label="Maze state" style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 26px)`, gap: 2, margin: '8px 0', width: 'max-content' }}>
    {maze.map((row, r) => row.map((value, c) => {
      const key = `${r},${c}`
      const isFinal = Object.prototype.hasOwnProperty.call(frame.finalized, key)
      const isCurrent = sameCell(frame.cell, r, c)
      const isStop = frame.roll && frame.roll.steps > 0 && sameCell(frame.roll.to, r, c)
      const label = sameCell(hole, r, c) ? 'H' : sameCell(ball, r, c) ? 'B' : isCurrent ? '●' : isStop ? '→' : ''
      const background = value === 1 ? 'var(--text, #111)' : passed.has(key) ? 'var(--primary)' : isFinal ? 'var(--surface-muted, #e5e7eb)' : 'var(--surface)'
      return <span key={key} aria-label={`cell ${r},${c}${value === 1 ? ' wall' : ''}${isFinal ? ' finalized' : ''}`} style={{
        width: 26, height: 26, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'monospace', fontSize: 12,
        border: '1px solid var(--border)', borderRadius: 4, background, color: value === 1 ? '#fff' : 'var(--text)',
        outline: isCurrent ? '3px solid var(--primary)' : 'none', outlineOffset: 1, fontWeight: label ? 700 : 400,
      }}>{label}</span>
    }))}
  </div>
}

// The heap sorted the way the heap pops: smallest distance first, then smallest path.
function HeapList({ heap, popped }) {
  const sorted = [...heap].sort((a, b) => a.dist - b.dist || (a.path < b.path ? -1 : a.path > b.path ? 1 : 0))
  if (!sorted.length) return <p><em>heap is empty</em></p>
  return <ol aria-label="Candidate heap, smallest first" style={{ fontFamily: 'monospace', fontSize: 13, paddingLeft: 18 }}>
    {sorted.map((entry, index) => {
      const isPopped = popped && entry.dist === popped.dist && entry.path === popped.path && entry.r === popped.r && entry.c === popped.c
      return <li key={`${entry.r}-${entry.c}-${entry.path}-${entry.dist}`} style={{ fontWeight: isPopped || index === 0 ? 700 : 400 }}>
        ({entry.r},{entry.c}) · dist {entry.dist} · "{entry.path || 'empty'}"{isPopped ? ' (popped)' : ''}
      </li>
    })}
  </ol>
}

function Finalized({ frame }) {
  const entries = Object.entries(frame.finalized)
  if (!entries.length) return <p>No cell is finalized yet.</p>
  return <p>Finalized cells: {entries.map(([key, path]) => <span key={key} style={{ fontFamily: 'monospace', marginRight: 8 }}>({key}) "{path || 'empty'}"</span>)}</p>
}

function Roll({ frame }) {
  if (!frame.roll) return null
  const { letter, to, steps } = frame.roll
  return <p role="status">Roll {letter}: {steps} step(s), stop at ({to[0]},{to[1]}).</p>
}

// One picture per phase. The text under it is the real reason recorded for this frame.
export default function LearningScenes({ scene, run }) {
  const info = phases.find(phase => phase.id === scene.id)
  if (!run) return <p>Enter valid input to see this step.</p>
  const frames = run.frames.filter(frame => frame.phase === scene.id)
  if (!frames.length) return <p>{info?.description ?? scene.title} This step does not run for the current input.</p>
  return <ol style={{ paddingLeft: 0, listStyle: 'none', margin: 0 }}>
    {frames.map((frame, index) => <li key={index} style={{ marginBottom: 12 }}>
      <p>{frame.why}</p>
      <MazeGrid run={run} frame={frame} />
      {frame.phase !== 'init' && <p>Heap size: {frame.heap.length}</p>}
      <Roll frame={frame} />
      {frame.compare && <p><strong>{frame.compare.verdict}</strong></p>}
      {(frame.phase === 'pop' || frame.phase === 'skip' || frame.phase === 'finalize' || frame.phase === 'push' || frame.phase === 'roll' || frame.phase === 'init') && <HeapList heap={frame.heap} popped={frame.popped} />}
      <Finalized frame={frame} />
      {frame.phase === 'done' && <p role="status">Best route to hole: <output>{frame.best ?? 'impossible'}</output></p>}
    </li>)}
  </ol>
}

// Each step is one frame of the phase the scene is for, so the narration is that frame's own reason.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  return run.frames
    .filter(frame => frame.phase === scene.id)
    .map(frame => ({ title: scene.title, narration: frame.why, frame }))
}
