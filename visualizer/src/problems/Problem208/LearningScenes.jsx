// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import ImplementTrieScene from './ImplementTrieScene'

// One scene per kind of decision the trie makes. Each scene picks its frames from the run by phase.
export const SCENES = [
  { id: 'input-operations', title: 'Operations in order' },
  { id: 'start-root', title: 'Start at the root' },
  { id: 'insert-walk', title: 'Insert walks one letter at a time' },
  { id: 'insert-create', title: 'Create a missing letter' },
  { id: 'insert-mark', title: 'Mark the word end' },
  { id: 'find-walk', title: 'Search and startsWith follow the path' },
  { id: 'find-missing', title: 'A missing letter ends the walk' },
  { id: 'find-answer', title: 'Answer from the path' },
  { id: 'structure', title: 'The trie after the operations' },
  { id: 'done', title: 'Every operation applied' },
]

const TEXT = {
  'input-operations': 'Each line is one operation: insert a word, search for a whole word, or check a prefix with startsWith. Operations run in order, so a search only sees words inserted above it.',
  'start-root': 'Every operation starts at the root, the empty prefix shared by all words. The root has no letter of its own.',
  'insert-walk': 'Insert moves along the word one letter at a time. The current node is always the node for the letters read so far.',
  'insert-create': 'When the current node has no child for the letter, insert creates that child. Existing children are reused, so shared prefixes are stored once.',
  'insert-mark': 'After the last letter, the node reached is marked as a word end. The path may already exist as a prefix of another word; the mark is what makes it a stored word.',
  'find-walk': 'Search and startsWith follow only children that already exist. They never create nodes, so a query leaves the trie unchanged.',
  'find-missing': 'If the next letter has no child, no stored word follows this path. The walk stops and the answer is no.',
  'find-answer': 'When every letter is found, search returns the word-end flag of the final node, and startsWith returns yes because the path exists.',
  'structure': 'The tree shows the shared branches and the word ends for the operations so far. The highlighted path is the one the current operation walked.',
  'done': 'All operations have been applied. The answers are listed in the order the operations ran, with null for each insert.',
}

// Frames that belong to each scene. The filters only read frame fields the algorithm already records.
const FILTERS = {
  'input-operations': () => false,
  'start-root': frame => frame.phase === 'start' || frame.phase === 'init',
  'insert-walk': frame => frame.kind === 'insert' && frame.phase === 'walk',
  'insert-create': frame => frame.kind === 'insert' && frame.phase === 'create',
  'insert-mark': frame => frame.kind === 'insert' && frame.phase === 'mark',
  'find-walk': frame => frame.kind !== 'insert' && (frame.phase === 'find'),
  'find-missing': frame => frame.kind !== 'insert' && frame.phase === 'missing',
  'find-answer': frame => frame.kind !== 'insert' && frame.phase === 'result',
  'structure': frame => frame.phase === 'mark' || frame.phase === 'result',
  'done': frame => frame.phase === 'done',
}

// Shows the word being walked. Letters before the current one are kept; the current letter is highlighted.
function WordStrip({ word, consumed, current }) {
  return <div aria-label={`Word ${word}`} style={{ display: 'flex', gap: 4, margin: '6px 0' }}>
    {[...word].map((letter, i) => {
      const hot = i === current
      const done = i < consumed
      return <span key={i} style={{
        minWidth: 26, textAlign: 'center', fontFamily: 'monospace', padding: '3px 6px', borderRadius: 6,
        border: '1px solid var(--border)', fontWeight: hot ? 700 : 400,
        background: hot ? 'var(--primary)' : done ? 'var(--surface)' : 'transparent',
        color: hot ? 'var(--on-primary, #fff)' : 'var(--text)', opacity: done || hot ? 1 : 0.5,
      }}>{letter}</span>
    })}
  </div>
}

// One frame of the walk: the word with the letters consumed so far, plus the frame's own message.
function FrameVisual({ frame }) {
  if (!frame.word) return <p>{frame.message}</p>
  const consumed = frame.path.length > 0 ? frame.path.length - 1 : 0
  const current = frame.ch !== null && frame.ch !== undefined ? consumed : -1
  return <>
    <WordStrip word={frame.word} consumed={consumed} current={current} />
    <p>{frame.message}</p>
    {frame.phase === 'missing' && <p><output>No child for "{frame.ch}"</output>, so the walk stops here.</p>}
    {frame.compare && <p>{frame.compare.verdict}</p>}
  </>
}

// Narration for one scene: the authored text, then the frame's own message, for each matching frame.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const text = TEXT[scene.id]
  if (!text) return []
  const filter = FILTERS[scene.id]
  const frames = filter ? run.frames.filter(filter) : []
  if (scene.id === 'input-operations' || frames.length === 0) return [{ title: scene.title, narration: text }]
  return frames.map(frame => ({ title: scene.title, narration: `${text} ${frame.message}`, frame }))
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const text = TEXT[id]
  if (!text) return null

  if (id === 'input-operations') return <>
    <p>{text}</p>
    <ol>{run.input.map((op, index) => <li key={index}><code>{op.kind} {op.word}</code></li>)}</ol>
  </>

  if (id === 'structure') {
    const matching = run.frames.filter(FILTERS.structure)
    if (!matching.length) return <p>This step does not run for the current input.</p>
    return <>
      <p>{text}</p>
      <ImplementTrieScene run={run} step={matching[matching.length - 1]} />
    </>
  }

  const frames = run.frames.filter(FILTERS[id])
  if (!frames.length) return <>
    <p>{text}</p>
    <p>This step does not run for the current input.</p>
  </>
  return <>
    <p>{text}</p>
    <ol>{frames.map((frame, index) => <li key={index}>
      <FrameVisual frame={frame} />
    </li>)}</ol>
  </>
}
