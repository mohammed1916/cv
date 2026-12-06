// Scene renderer for the guided story. Pictures and beats come from the same trace the walkthrough uses.
import { buildTrace } from './algorithm.js'

// Scene ids map to trace phases. Each id lists the phase whose frames it narrates, in trace order.
const SCENE_PHASES = {
  start: { phase: 'start', reason: 'Before any move, all of the probability sits on the start square.' },
  step: { phase: 'step', reason: 'One move: every square with probability p hands p / 8 to each knight target that is still on the board. Shares aimed off the board are gone for good.' },
  inspect: { phase: 'step', reason: 'For each square that still holds probability, look at its eight knight targets and check which ones stay inside the board.' },
  update: { phase: 'step', reason: 'The new board is filled from the old one: each on-board target receives one eighth of the source square, and the old board is replaced.' },
  done: { phase: 'done', reason: 'After the last move, add every square together. That sum is the chance the knight never left the board.' },
}

const TEXT = {
  question: 'A knight starts on a square of an n by n board and makes k moves, choosing each of its eight moves at random. Once it jumps off the board it stops for good. We want the chance it is still on the board after all k moves.',
  'input-output': 'The input is the board size n, the number of moves k, and the start row and column. The output is one probability between 0 and 1.',
}

// Own example (not taken from the problem page): a corner start on a 4 by 4 board with two moves.
const DEFAULT_INPUT = { n: 4, k: 2, row: 0, column: 0 }

const fmt = v => Number(v ?? 0).toFixed(4)

function frameDetail(frame) {
  const live = frame.board.flat().filter(v => v > 0).length
  if (frame.phase === 'start') return `The start square holds 1 and the other squares hold 0.`
  if (frame.phase === 'step') return `After move ${frame.step}, ${live} square(s) hold probability, ${fmt(frame.onBoard)} in total. This move lost ${fmt(frame.lost)} off the edge.`
  if (frame.phase === 'done') return `Total on the board: ${fmt(frame.result)}. Over all moves, ${fmt(frame.lostTotal)} fell off.`
  return frame.message
}

function beatsFor(scene, run) {
  const frames = run?.frames ?? []
  const spec = SCENE_PHASES[scene.id]
  if (!spec) return frames.map(frame => ({ title: scene.title, narration: frame.message, frame }))
  const picked = frames.filter(frame => frame.phase === spec.phase)
  if (!picked.length) {
    return [{ title: scene.title, narration: `${spec.reason} With zero moves requested, this step never runs and the start board is the final board.`, frame: frames[0] }]
  }
  return picked.map(frame => ({ title: scene.title, narration: `${spec.reason} ${frameDetail(frame)}`, frame }))
}

export function getLearningSteps({ scene, run } = {}) {
  if (!scene) return []
  if (TEXT[scene.id]) return [{ title: scene.title, narration: TEXT[scene.id] }]
  return beatsFor(scene, run ?? buildTrace(DEFAULT_INPUT))
}

// Probability heat grid. Darker cells hold more probability; the start square has a heavy border.
function ProbabilityBoard({ board, start, previous }) {
  const n = board.length
  const max = Math.max(...board.flat(), 1e-12)
  const cell = n <= 8 ? 52 : n <= 14 ? 30 : 18
  const showText = n <= 8
  return <div role="img" aria-label={`Probability on a ${n} by ${n} board`}
    style={{ display: 'grid', gridTemplateColumns: `repeat(${n}, ${cell}px)`, gap: 2, margin: '8px 0' }}>
    {board.flatMap((row, r) => row.map((v, c) => {
      const isStart = start && r === start.row && c === start.column
      const gained = previous && v > 0 && previous[r][c] === 0
      const share = Math.round((v / max) * 70)
      return <div key={`${r}-${c}`} data-row={r} data-col={c} data-value={v} title={`(${r}, ${c}): ${fmt(v)}`} style={{
        width: cell, height: cell, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: 'monospace', fontSize: 11, color: 'var(--text)',
        background: v > 0 ? `color-mix(in srgb, var(--primary) ${10 + share}%, var(--surface2))` : 'var(--surface2)',
        border: `${isStart ? 2 : 1}px ${gained ? 'dashed' : 'solid'} ${isStart ? 'var(--text)' : 'var(--border)'}`,
      }}>{showText && v > 0 ? fmt(v) : ''}</div>
    }))}
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const trace = run ?? buildTrace(DEFAULT_INPUT)
  const narration = beat?.narration ?? getLearningSteps({ scene, run: trace })[0]?.narration
  if (TEXT[scene.id]) return <p>{narration}</p>
  const frame = beat?.frame ?? trace.frames?.[0]
  if (!frame) return <p>{narration}</p>
  const index = trace.frames.indexOf(frame)
  const previous = frame.phase === 'step' && index > 0 ? trace.frames[index - 1].board : null
  const { row, column } = trace.input
  return <>
    <p>{narration}</p>
    <ProbabilityBoard board={frame.board} start={{ row, column }} previous={previous} />
    <p>Moves made: <code>{frame.step}</code> of <code>{trace.input.k}</code>. Still on the board: <code>{fmt(frame.onBoard)}</code>.
      {frame.phase === 'step' && <> Lost this move: <code>{fmt(frame.lost)}</code>.</>}</p>
    {previous && <p>Dashed cells were empty before this move and received probability during it.</p>}
    {frame.phase === 'done' && <p>Answer: <code>{fmt(frame.result)}</code>.</p>}
  </>
}
