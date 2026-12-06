// Scenes for the guided story of Word Squares. Every picture is drawn from the same
// run the walkthrough uses, or from a small authored input of our own for edge cases.
import { buildTrace } from './algorithm.js'

// Scene text written for this site. Example words here are our own, not statement examples.
const SCENE_TEXT = {
  'input-output': 'The input is a JSON array of distinct lowercase words that all share one length. The output lists every word square built from those words. A word may be reused in several rows.',
  'expected-answer': 'The answer is every full square, each one a list of words. Row i and column i must read the same, so the square is symmetric. An empty list means no square exists.',
  'req-equal-length': 'Every word has the same length n. The square has n rows and n columns, so each row is one whole word and each column is also one whole word.',
  'req-square-rule': 'Row r must equal column r. In the 2 by 2 square below, row 1 must start with the second letter of row 0, because column 1 is that same letter. Only "ba" can follow "ab", so the square is [ab, ba].',
  'impl-start': 'Start with an empty square and no results. Every word is still possible for row 0.',
  'impl-index': 'Store every prefix of every word, including the empty prefix, with the words that start with it. A later row is then a single lookup instead of a scan over all words.',
  'impl-choose': 'The letters already placed in column r of the rows above fix the first r letters of row r. Look up that prefix to get the candidate words.',
  'impl-place': 'Try one candidate as the next row, then fill the rows below it before deciding whether it was right.',
  'impl-record': 'Every row is placed, so the square is valid. A copy is stored because the square changes as the search continues.',
  'impl-backtrack': 'This branch is finished, so remove the last row and try the next candidate. This is the back step of the search.',
  'impl-done': 'Every candidate for row 0 has been tried. The results list holds every square found.',
  'intuition-forced-prefix': 'The forced prefix is what turns a large search into a small one. Only the words matching it are worth trying for this row.',
  'intuition-try-and-undo': 'Each candidate is placed, explored, and then removed. Trying the next one reuses the same square, so no work is copied for each choice.',
  'intuition-complete-square': 'A square is recorded only when every row is full. A row with no candidate ends its branch early, which is why the search stays small.',
  'chosen-strategy': 'Build the square row by row. Each row is restricted to the words with the prefix that the columns force, which keeps the search output-sensitive. Space is for the prefix index plus the recursion depth.',
  'edge-single-word': 'With one word of length one, the only square is that word itself. The search places it as row 0 and records it.',
  'edge-no-square': 'In ["ab","cd"], row 1 must start with "b" because of column 1, but no word starts with "b". Every branch stops, so the answer is an empty list.',
}

// Frame filters: which trace phase each scene draws.
const PHASE_FOR_SCENE = {
  'impl-start': ['init'],
  'impl-index': ['index'],
  'impl-choose': ['choose'],
  'impl-place': ['place'],
  'impl-record': ['record'],
  'impl-backtrack': ['backtrack'],
  'impl-done': ['done'],
  'intuition-forced-prefix': ['choose'],
  'intuition-try-and-undo': ['place', 'backtrack'],
  'intuition-complete-square': ['record'],
}

// Authored inputs for the static scenes. They are ours, not statement examples.
const DEMO_SQUARE = ['ab', 'ba']
const EDGE_INPUTS = { 'edge-single-word': ['q'], 'edge-no-square': ['ab', 'cd'] }

const CELL = {
  base: { width: 30, height: 30, textAlign: 'center', fontFamily: 'monospace', fontWeight: 700, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)' },
  forced: { background: '#fde68a', color: '#78350f' },
  diagonal: { boxShadow: 'inset 0 0 0 1px var(--primary)' },
  mirror: { background: '#e0f2fe', color: '#0f172a' },
}

const chip = (state) => ({
  padding: '3px 7px', borderRadius: 6, fontFamily: 'monospace', fontSize: 12, marginRight: 4,
  border: state === 'candidate' ? '2px solid #eab308' : state === 'placed' ? '2px solid #0284c7' : '1px solid var(--border)',
  background: state === 'candidate' ? '#fef08a' : state === 'placed' ? '#bae6fd' : 'var(--surface)',
  color: 'var(--text)',
})

// Draws the square as far as it is filled, with the column letters forced for the current row.
function SquareGrid({ n, rows, activeRow, forcedCount }) {
  return <table aria-label="Square" style={{ borderCollapse: 'collapse', margin: '8px 0' }}>
    <tbody>
      {Array.from({ length: n }, (_, r) => <tr key={r}>
        {Array.from({ length: n }, (_, c) => {
          const word = rows[r]
          const letter = word ? word[c] : ''
          const forced = r === activeRow && c < forcedCount
          const mirror = r > activeRow && c === activeRow && rows[c] !== undefined
          const style = { ...CELL.base, ...(forced ? CELL.forced : {}), ...(mirror ? CELL.mirror : {}), ...(r === c ? CELL.diagonal : {}) }
          return <td key={c} style={style}>{letter}</td>
        })}
      </tr>)}
    </tbody>
  </table>
}

// One frame of the search, drawn from the trace.
function FrameView({ frame, n, words }) {
  const rows = frame.square
  const prefixLength = frame.prefix ? frame.prefix.length : 0
  return <li>
    <p>{frame.message}</p>
    <SquareGrid n={n} rows={rows} activeRow={frame.row ?? -1} forcedCount={prefixLength} />
    {frame.phase === 'choose' || frame.phase === 'place' || frame.phase === 'backtrack'
      ? <div aria-label="Candidates">{(frame.candidates ?? []).map(word => <span key={word} style={chip(frame.candidate === word ? 'placed' : 'candidate')}>{word}</span>)}
        {(frame.candidates ?? []).length === 0 && <em>no candidate</em>}</div>
      : null}
    <p><small>Words available: {words.map(word => <span key={word} style={chip('')}>{word}</span>)}</small></p>
  </li>
}

// Static demo: a 2 by 2 square with the rule for row 1 marked.
function RuleDemo() {
  const [top, bottom] = DEMO_SQUARE
  return <>
    <SquareGrid n={2} rows={[top, bottom]} activeRow={1} forcedCount={1} />
    <p>Column 1 of row 0 is <strong>{top[1]}</strong>, so row 1 must start with {top[1]}. The square is [{DEMO_SQUARE.map(w => `"${w}"`).join(', ')}].</p>
  </>
}

// Static edge demo: runs the solver on an authored input and shows the result.
function EdgeDemo({ words }) {
  const trace = buildTrace(words)
  return <>
    <p>Input: {words.map(word => <span key={word} style={chip('')}>{word}</span>)}</p>
    <p>Result: <output>{trace.result.length === 0 ? 'empty list' : trace.result.map(sq => `[${sq.map(w => `"${w}"`).join(', ')}]`).join(', ')}</output></p>
  </>
}

// The scenes that depend on this run. Each frame gives its own message and square.
function FrameScene({ frames, words, n }) {
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <FrameView key={index} frame={frame} n={n} words={words} />)}</ol>
}

// Returns one beat per frame, or one beat for a static scene. Used by the guided walkthrough.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phases = PHASE_FOR_SCENE[scene.id]
  if (phases) {
    const frames = run.frames.filter(frame => phases.includes(frame.phase))
    return frames.map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id] ?? ''} ${frame.why ?? frame.message}`.trim(), frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const words = run?.input ?? []
  const n = words.length ? words[0].length : 0

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <p>Words: {words.map(word => <span key={word} style={chip('')}>{word}</span>)}</p>
    <p>Squares: <output>{run?.result?.length ? run.result.map(sq => `[${sq.map(w => `"${w}"`).join(', ')}]`).join(', ') : 'none'}</output></p>
  </>

  if (id === 'req-equal-length') return <>
    <p>{SCENE_TEXT[id]}</p>
    <p>Word length for this input: <output>{n}</output></p>
    <p>{words.map(word => <span key={word} style={chip('')}>{word}</span>)}</p>
  </>

  if (id === 'req-square-rule') return <>
    <p>{SCENE_TEXT[id]}</p>
    <RuleDemo />
  </>

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeDemo words={EDGE_INPUTS[id] ?? words} />
  </>

  if (id === 'chosen-strategy') return <p>{SCENE_TEXT[id]}</p>

  const phases = PHASE_FOR_SCENE[id]
  if (phases) {
    const frames = run.frames.filter(frame => phases.includes(frame.phase))
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <FrameScene frames={frames} words={words} n={n} />
    </>
  }

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
