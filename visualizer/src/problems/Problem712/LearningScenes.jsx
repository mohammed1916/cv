// Guided-story scenes for Problem 712. Every picture comes from the trace frames that buildTrace produced
// for the current run, so each beat shows the exact cost table the highlighted code line has just written.
import { buildTrace, parseInput } from './algorithm.js'

// Scene ids used by this story, in teaching order. Narration is original, not taken from any statement.
export const scenes = [
  { id: 'cost-borders', title: 'Borders: delete everything' },
  { id: 'match-cell', title: 'Equal letters cost nothing' },
  { id: 'choose-cell', title: 'Different letters: pay the cheaper deletion' },
  { id: 'answer-cell', title: 'Read the answer' },
  { id: 'edge-no-shared', title: 'Edge: no letter in common' },
]

const SCENE_FRAMES = {
  'cost-borders': frame => frame.phase === 'start',
  'match-cell': frame => frame.phase === 'match',
  'choose-cell': frame => frame.phase === 'choose',
  'answer-cell': frame => frame.phase === 'done',
}

const SCENE_TEXT = {
  'cost-borders': 'Row i, column j holds the cheapest deletion bill that makes the first i letters of s1 equal to the first j letters of s2. If one side is empty, the only option is to delete every letter on the other side, so the top row and left column are running sums of character codes.',
  'match-cell': 'When the last letters of both prefixes are the same, we can keep them as a pair. Nothing is paid, and the cell simply copies the bill from the diagonal neighbour, which covers the shorter prefixes.',
  'choose-cell': 'When the last letters differ, at least one of them has to go. Dropping the s1 letter means reading the cell above and adding its code; dropping the s2 letter means reading the cell to the left and adding its code. The smaller total wins.',
  'answer-cell': 'The bottom-right cell covers both complete strings. Every cell it depends on was filled earlier in row order, so its value is the smallest possible deletion bill.',
  'edge-no-shared': 'If the strings share no letter, no pair can ever be kept. Every cell ends up paying for deletions, and the answer is the code sum of both strings added together.',
}

// Authored input for the edge scene. It is not taken from any problem statement.
const EDGE_INPUTS = { 'edge-no-shared': '{"s1":"ab","s2":"cd"}' }
const EDGE_SCENE_FRAMES = { 'edge-no-shared': frame => frame.phase === 'start' || frame.phase === 'done' }

const cellStyle = {
  minWidth: 34, padding: '4px 7px', textAlign: 'center', border: '1px solid var(--border)', fontVariantNumeric: 'tabular-nums',
}

// Draws the cost table of one frame, marking the cell being written and the cells it reads.
function CostGrid({ strings, frame }) {
  const { s1, s2 } = strings
  const { table, row, column, phase, sources = [] } = frame
  const isSource = (r, c) => sources.some(([sr, sc]) => sr === r && sc === c)
  const isBorder = (r, c) => phase === 'start' && (r === 0 || c === 0)
  return <div style={{ overflow: 'auto', maxWidth: '100%' }}>
    <table aria-label="Deletion cost table" style={{ borderCollapse: 'collapse', fontSize: 13 }}>
      <thead>
        <tr>
          <th style={cellStyle}>s1 \ s2</th>
          <th style={cellStyle}>ε</th>
          {[...s2].map((ch, c) => <th key={c} style={cellStyle} title={`code ${ch.charCodeAt(0)}`}>{ch}</th>)}
        </tr>
      </thead>
      <tbody>
        {table.map((line, r) => <tr key={r}>
          <th style={cellStyle} title={r ? `code ${s1.charCodeAt(r - 1)}` : 'empty prefix'}>{r === 0 ? 'ε' : s1[r - 1]}</th>
          {line.map((value, c) => {
            const current = phase !== 'start' && r === row && c === column
            const background = current
              ? (phase === 'match' ? '#bbf7d0' : phase === 'done' ? '#c7d2fe' : '#fde68a')
              : isSource(r, c) ? '#e0f2fe' : isBorder(r, c) ? '#f1f5f9' : 'var(--surface)'
            const filled = phase === 'done' || r === 0 || c === 0 || r < row || (r === row && c <= column)
            return <td key={c} style={{ ...cellStyle, background, fontWeight: current ? 700 : 400, color: filled ? '#0f172a' : 'var(--text-muted)' }}>
              {filled ? value : ''}
            </td>
          })}
        </tr>)}
      </tbody>
    </table>
  </div>
}

// Shows the arithmetic of the cell the frame wrote, using the values read from its source cells.
function CellMath({ strings, frame }) {
  const { s1, s2 } = strings
  const { phase, row, column, table } = frame
  if (phase === 'match') {
    return <p aria-label="Cell arithmetic">dp[{row}][{column}] = dp[{row - 1}][{column - 1}] = <output>{table[row][column]}</output></p>
  }
  if (phase === 'choose') {
    const up = table[row - 1][column] + s1.charCodeAt(row - 1)
    const left = table[row][column - 1] + s2.charCodeAt(column - 1)
    return <section aria-label="Cell arithmetic">
      <p>Drop '{s1[row - 1]}' from s1: {table[row - 1][column]} + {s1.charCodeAt(row - 1)} = <output>{up}</output></p>
      <p>Drop '{s2[column - 1]}' from s2: {table[row][column - 1]} + {s2.charCodeAt(column - 1)} = <output>{left}</output></p>
      <p>dp[{row}][{column}] = min({up}, {left}) = <output>{table[row][column]}</output></p>
    </section>
  }
  if (phase === 'done') return <p aria-label="Answer">Minimum deletion cost: <output>{frame.result}</output></p>
  return <p aria-label="Border sums">Left column: {table.map(r => r[0]).join(', ')}. Top row: {table[0].join(', ')}.</p>
}

// Chooses the frame and strings for the current beat; falls back to the final frame of the run.
function currentFrame(beat, run) {
  if (beat?.frame) return { frame: beat.frame, strings: beat.strings ?? run.input }
  return { frame: run.frames.at(-1), strings: run.input }
}

const beatFor = (title, id, frame, strings) => ({ title, narration: `${SCENE_TEXT[id]} ${frame.message}`, frame, strings })

export function getLearningSteps({ scene, run }) {
  if (!run || !scene) return []
  const pick = SCENE_FRAMES[scene.id]
  if (pick) return run.frames.filter(pick).map(frame => beatFor(scene.title, scene.id, frame, run.input))
  const edgePick = EDGE_SCENE_FRAMES[scene.id]
  if (edgePick) {
    const sample = buildTrace(parseInput(EDGE_INPUTS[scene.id]))
    return sample.frames.filter(edgePick).map(frame => beatFor(scene.title, scene.id, frame, sample.input))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, beat, run }) {
  if (!run) return null
  const { frame, strings } = currentFrame(beat, run)
  return <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
    <p>{SCENE_TEXT[scene?.id] ?? scene?.title}</p>
    <CostGrid strings={strings} frame={frame} />
    <CellMath strings={strings} frame={frame} />
  </div>
}
