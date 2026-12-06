// Scenes for the guided story. Every picture is drawn from the trace frames of the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm'

// Each implementation scene shows the frames that match one part of the code. The narration names the code step first.
const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'start' || frame.phase === 'build',
  'impl-cell': frame => frame.phase === 'cell',
  'impl-read': frame => frame.phase === 'enter' || frame.phase === 'miss' || frame.phase === 'descend',
  'impl-found': frame => frame.phase === 'found',
  'impl-mark': frame => frame.phase === 'mark' || frame.phase === 'neighbour' || frame.phase === 'restore',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Build the trie from the words, and read the board size. Each word becomes one path from the root.',
  'impl-cell': 'The outer loops try every cell as the start of a path, with the whole trie as the current node.',
  'impl-read': 'Read the letter in the current cell. If the trie node has no child for it, the branch stops; otherwise follow that child.',
  'impl-found': 'When the trie child stores a word, that word is appended to the result and cleared so it cannot be added twice.',
  'impl-mark': 'Mark the cell so this path cannot reuse it, try each in-bounds unmarked neighbour, then restore the cell on the way back.',
  'impl-done': 'Every cell has been tried as a start, so the result holds every word found.',
}

// Own sample used when the run has no frame for a scene. Both words are spellable, and they share the prefix "xy".
const SAMPLE_INPUT = '[["x","y"],["z","x"]], ["xy","xyx"]'

const sampleTrace = () => buildTrace(parseInput(SAMPLE_INPUT))

// Scene ids: problem, requirement and intuition scenes show the whole run; implementation and edge scenes use frames.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({
      title: scene.title,
      narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`,
      frame,
    }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

const SCENE_TEXT = {
  'input-output': 'The input is a grid of single lowercase letters and a list of words. The output is every word that a path of adjacent cells can spell, without reusing a cell.',
  'expected-answer': 'A word counts only when its letters follow a path where each step moves up, down, left or right, and no cell is used twice on that path.',
  'req-adjacent-path': 'Cells are adjacent when they share an edge. Diagonal cells do not connect, and the same cell cannot appear twice in one word.',
  'req-prefix-prune': 'Checking each word separately would repeat work. A trie stores the shared beginnings once, so a path is abandoned as soon as its letters are not a prefix of any word.',
  'edge-shared-prefix': 'In this sample, xy and xyx share the first two letters. The search reaches the xy end and keeps going to the final x, so both words are found from the same path.',
}

const CELL = {
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 34, height: 34,
  borderRadius: 6, border: '1px solid var(--border)', fontFamily: 'monospace', fontWeight: 700,
  background: 'var(--surface)', color: 'var(--text)',
}

// Draws the grid of one frame. Path cells are blue, the current cell is amber, marked cells are grey, and the start cell is dashed.
function Grid({ frame }) {
  const pathKeys = new Set(frame.path.map(([i, j]) => `${i},${j}`))
  const at = frame.at ? `${frame.at[0]},${frame.at[1]}` : null
  const start = frame.start ? `${frame.start[0]},${frame.start[1]}` : null
  return <div aria-label="Grid" style={{ display: 'inline-block', padding: 8, borderRadius: 8, background: 'var(--surface2)' }}>
    {frame.board.map((row, i) => <div key={i} style={{ display: 'flex', gap: 3, marginBottom: 3 }}>
      {row.map((cell, j) => {
        const key = `${i},${j}`
        const style = {
          ...CELL,
          ...(cell === '#' ? { background: 'var(--text-muted)', color: 'var(--text-muted)' } : {}),
          ...(pathKeys.has(key) ? { background: '#93c5fd', color: '#111827' } : {}),
          ...(key === at ? { background: '#fbbf24', color: '#000' } : {}),
          ...(key === start ? { outline: '2px dashed #0ea5e9' } : {}),
        }
        return <span key={key} style={style}>{cell === '#' ? '#' : cell}</span>
      })}
    </div>)}
  </div>
}

function WordList({ words, found }) {
  return <div aria-label="Words" style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
    {words.map(word => {
      const hit = found.includes(word)
      return <span key={word} style={{ padding: '3px 8px', borderRadius: 4, fontFamily: 'monospace', border: '1px solid var(--border)', background: hit ? '#dcfce7' : 'var(--surface)', color: hit ? '#15803d' : 'var(--text)', fontWeight: hit ? 700 : 400 }}>
        {word}{hit ? ' ✓' : ''}
      </span>
    })}
  </div>
}

// The frame view: grid, the prefix read so far, the words found, and the step's comparison when the frame has one.
function FrameView({ frame, words }) {
  return <section aria-label="Search state">
    <Grid frame={frame} />
    <p>Current prefix: <code style={{ background: '#fed7aa', color: '#92400e', padding: '2px 6px', borderRadius: 4 }}>{frame.prefix || 'empty'}</code></p>
    <WordList words={words} found={frame.result} />
    {frame.compare && <p><strong>{frame.compare.left.label}</strong> {frame.compare.left.value} {frame.compare.op} {frame.compare.right.value}: {frame.compare.verdict}</p>}
    {frame.found && <p>Just found: <strong>{frame.found}</strong></p>}
  </section>
}

// Shows the whole run's result, with the words found and the board as the final frame left it.
function Outcome({ run }) {
  const last = run.frames[run.frames.length - 1]
  return <>
    <WordList words={run.input.words} found={run.result} />
    <p>Result for the current input: <output>{run.result.length ? run.result.join(', ') : 'no words found'}</output></p>
    {last && <p>Board at the end: {last.board.map(row => row.join(' ')).join(' / ')}</p>}
  </>
}

// Shows the trie idea on a small sample so the shared prefix is visible without relying on the run.
function TrieSample() {
  const { input, frames } = sampleTrace()
  const done = frames[frames.length - 1]
  return <section aria-label="Trie sample">
    <p>Sample words: {input.words.map(word => <code key={word} style={{ marginRight: 6 }}>{word}</code>)}</p>
    <p>Shared start: <code>x y</code> is stored once, then <code>x</code> extends it to <code>xyx</code>.</p>
    <WordList words={input.words} found={done.result} />
  </section>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const text = SCENE_TEXT[id]

  if (IMPLEMENTATION_FILTERS[id]) {
    if (beat?.frame) return <>
      <p>{IMPLEMENTATION_TEXT[id]}</p>
      <FrameView frame={beat.frame} words={run.input.words} />
      {beat.frame.why && <p><em>{beat.frame.why}</em></p>}
    </>
    return <p>{IMPLEMENTATION_TEXT[id]}</p>
  }

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{text}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-prefix-prune') return <>
    <p>{text}</p>
    <TrieSample />
  </>

  if (id === 'edge-shared-prefix') {
    const sample = sampleTrace()
    return <>
      <p>{text}</p>
      <WordList words={sample.input.words} found={sample.result} />
    </>
  }

  return <p>{text ?? scene.title}</p>
}
