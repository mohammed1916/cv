// Guided-story scenes for Problem 72. Every picture is drawn from the trace frames the algorithm produced
// for the current run, so each scene shows the table state that the code line at that moment creates.
import { buildTrace, parseInput } from './algorithm.js'

// Each story scene picks a set of trace frames. Narration is written for this problem, not copied from a statement.
const SCENE_FRAMES = {
  'table-grid': frame => frame.phase === 'init',
  'empty-prefix': frame => frame.phase === 'base',
  'match-cell': frame => frame.phase === 'match',
  'mismatch-cell': frame => frame.phase === 'mismatch',
  'answer-cell': frame => frame.phase === 'done',
}

const SCENE_TEXT = {
  'table-grid': 'Build a table with one row for each prefix of word1 and one column for each prefix of word2. The extra first row and column stand for the empty prefix, so the table has one more row and column than the word lengths.',
  'empty-prefix': 'Fill the first column and the first row before anything else. Turning a prefix into the empty word costs one deletion per letter, and turning the empty word into a prefix costs one insertion per letter.',
  'match-cell': 'When the two letters at the end of the prefixes are equal, no edit is needed. The cell copies the value from the diagonal, the cell up and to the left, without adding anything.',
  'mismatch-cell': 'When the two letters differ, one edit is needed. Look at three earlier cells: the one above (delete), the one to the left (insert), and the diagonal (replace). Take the smallest of them and add one.',
  'answer-cell': 'The bottom-right cell covers both whole words, so its value is the answer. Every earlier cell was filled before this one, so the value here already includes all the cheaper sub-answers.',
  'edge-one-word-empty': 'When word2 is empty, the only way to match is to delete every letter of word1. The first column counts those deletions, and the table has a single column to fill.',
}

// Authored inputs for edge scenes. They are not taken from any problem statement.
const EDGE_INPUTS = {
  'edge-one-word-empty': 'ab\n',
}

const EDGE_SCENE_FRAMES = {
  'edge-one-word-empty': frame => frame.phase === 'init' || frame.phase === 'base' || frame.phase === 'done',
}

const cellStyle = {
  minWidth: 30, padding: '4px 7px', textAlign: 'center', border: '1px solid var(--border)', fontVariantNumeric: 'tabular-nums',
}

// Draws the table of the frame. Highlights the current cell and the neighbours it reads.
function DpGrid({ words, frame }) {
  const { word1, word2 } = words
  const { table, i, j, phase, neighbors } = frame
  const cols = [...word2]
  const rows = [...word1]
  const isNeighbor = (r, c) => {
    if (!neighbors || i < 1) return false
    if (phase === 'match') return r === i - 1 && c === j - 1
    return (r === i - 1 && c === j) || (r === i && c === j - 1) || (r === i - 1 && c === j - 1)
  }
  return <div style={{ overflow: 'auto', maxWidth: '100%' }}>
    <table aria-label="Edit distance table" style={{ borderCollapse: 'collapse', fontSize: 13 }}>
      <thead>
        <tr>
          <th style={cellStyle}>word1 \ word2</th>
          <th style={cellStyle}>ε</th>
          {cols.map((letter, c) => <th key={c} style={cellStyle}>{letter}</th>)}
        </tr>
      </thead>
      <tbody>
        {table.map((row, r) => <tr key={r}>
          <th style={cellStyle}>{r === 0 ? 'ε' : rows[r - 1]}</th>
          {row.map((value, c) => {
            const current = r === i && c === j
            const background = current
              ? (phase === 'match' ? '#bbf7d0' : '#fde68a')
              : isNeighbor(r, c) ? '#e0f2fe' : 'var(--surface)'
            return <td key={c} style={{ ...cellStyle, background, fontWeight: current ? 700 : 400, color: value === null ? 'var(--text-muted)' : '#0f172a' }}>
              {value ?? ''}
            </td>
          })}
        </tr>)}
      </tbody>
    </table>
  </div>
}

// Shows the three options of a mismatch cell and the min they produce.
function MismatchMath({ frame }) {
  if (frame.phase !== 'mismatch' || !frame.neighbors) return null
  const { delete: del, insert, replace } = frame.neighbors
  const best = Math.min(del, insert, replace)
  return <section aria-label="Mismatch options">
    <p>Delete reads the cell above: <output>{del}</output></p>
    <p>Insert reads the cell to the left: <output>{insert}</output></p>
    <p>Replace reads the diagonal: <output>{replace}</output></p>
    <p>Cell value: 1 + {best} = <output>{frame.table[frame.i][frame.j]}</output></p>
  </section>
}

// Shows the letters being compared at this cell.
function Comparison({ frame }) {
  if (!frame.compare) return null
  const { left, right, op, verdict } = frame.compare
  return <p aria-label="Letter comparison">
    <b>{left.value}</b> ({left.label}) {op} <b>{right.value}</b> ({right.label}). {verdict}
  </p>
}

// Chooses which frame to show and the words it belongs to. Falls back to the run when a beat is missing.
function currentFrame(beat, run) {
  if (beat?.frame) return { frame: beat.frame, words: beat.words ?? run.input }
  return { frame: run.frames.at(-1), words: run.input }
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const sceneFrames = SCENE_FRAMES[scene.id]
  if (sceneFrames) {
    const frames = run.frames.filter(sceneFrames)
    return frames.map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.message}`, frame, words: run.input }))
  }
  const edgeFrames = EDGE_SCENE_FRAMES[scene.id]
  if (edgeFrames) {
    const sample = buildTrace(parseInput(EDGE_INPUTS[scene.id]))
    return sample.frames.filter(edgeFrames).map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.message}`, frame, words: sample.input }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, beat, run }) {
  const { frame, words } = currentFrame(beat, run)
  return <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
    <p>{SCENE_TEXT[scene.id] ?? scene.title}</p>
    <DpGrid words={words} frame={frame} />
    <Comparison frame={frame} />
    <MismatchMath frame={frame} />
  </div>
}
