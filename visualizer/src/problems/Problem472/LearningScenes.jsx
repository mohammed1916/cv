// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm'

const traceFor = input => buildTrace(parseInput(input))

// Authored sample inputs for scenes that need a fixed example. Each one is tied to a scene id.
export const edgeExamples = [
  { sceneId: 'edge-single-word', label: 'One word has no pieces', input: '["cat"]' },
  { sceneId: 'edge-reuse', label: 'The same piece is reused', input: '["ab","abab"]' },
  { sceneId: 'edge-no-pieces', label: 'No word splits into others', input: '["cat","dog"]' },
  { sceneId: 'edge-chain', label: 'A chain of short pieces', input: '["a","ab","abc","b","c"]' },
]

// Implementation scenes list the trace frames of one phase.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'setup',
  'impl-pick': frame => frame.phase === 'pick',
  'impl-table': frame => frame.phase === 'dp-init',
  'impl-try': frame => frame.phase === 'try',
  'impl-mark': frame => frame.phase === 'mark',
  'impl-verdict': frame => frame.phase === 'verdict',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Put every listed word in a set first, so each piece can be looked up in one step.',
  'impl-pick': 'Take the next word. Its pieces will come only from the other listed words, so a table is built for this word alone.',
  'impl-table': 'The table starts with dp[0] true for the empty prefix. Every other entry stays false until a listed piece reaches it.',
  'impl-try': 'A built prefix dp[start] is extended by the piece word[start..end). If that piece is listed and is not the whole word, dp[end] can become true.',
  'impl-mark': 'The piece was listed and its starting prefix was built, so the prefix ending at end is built too.',
  'impl-verdict': 'After the table is filled, the full-length entry decides the word. True keeps the word, false drops it.',
  'impl-done': 'Every word has been checked, so the kept words are returned in their input order.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is a JSON array of unique lowercase words. The output is every word that can be split into two or more pieces, where each piece is another word from the list. A word can use the same piece more than once.',
  'expected-answer': 'The answer keeps the input order. A word is kept when at least one split of it uses listed words that are shorter than the whole word. If no word qualifies, the answer is an empty list.',
  'req-piece-rule': 'Pieces come from the other listed words. The whole word never counts as its own piece. In teapot, tea and pot are both listed, so teapot is kept. The single piece teapot is not allowed, so it cannot justify itself.',
  'req-reuse-pieces': 'A piece may be used more than once. In abab, the piece ab appears at the start and again after it, so the word is built from two copies of the same listed word.',
  'edge-single-word': 'With only one word there is nothing else to use as a piece, so the list is empty. This checks that the solver never treats a word as a piece of itself.',
  'edge-reuse': 'In abab, both halves are the listed word ab. Reuse is allowed, so abab is kept even though the list has no other piece.',
  'edge-no-pieces': 'cat and dog share no piece with each other, so neither word can be split. The answer is an empty list.',
  'edge-chain': 'In abc, the pieces a, b and c are all listed, and ab is built from a and b. Both ab and abc are kept, and the single letters are not, because they have no split into two listed words.',
  'intuition-prefix-table': 'The table answers the question for every prefix, not just the whole word. The last column says whether the whole word can be built, and each earlier column is reused by later steps.',
  'alt-brute-split': 'A simpler method tries every split of the word recursively, with no table. It is easy to write, but the same suffix is split again and again, so long words can take far too long.',
  'chosen-strategy': 'The table method checks each prefix once for each possible piece length, so the work is bounded by the word length squared. Each lookup in the word set costs the length of the piece. The brute-force split repeats the same suffix work many times.',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    const frames = run.frames.filter(filter)
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

const cell = highlighted => ({
  minWidth: 26, textAlign: 'center', fontFamily: 'monospace', padding: '3px 5px', borderRadius: 6,
  border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center',
  background: highlighted ? 'var(--primary)' : 'var(--surface)',
  color: highlighted ? 'var(--on-primary, #fff)' : 'var(--text)',
})

// The word's letters over the dp row. Column 0 is the empty prefix, so letters start at column 1.
function DpStrip({ word, dp, start, end }) {
  const hasTable = dp && dp.length > 0
  return <div aria-label={`Table for ${word}`} style={{ display: 'flex', flexDirection: 'column', gap: 4, margin: '6px 0' }}>
    <div style={{ display: 'flex', gap: 3 }}>
      {hasTable && <span style={{ ...cell(false), opacity: 0.6 }}>-</span>}
      {[...word].map((letter, i) => <span key={i} style={cell(start !== undefined && start !== null && i >= start && i < end)}>{letter}</span>)}
    </div>
    {hasTable && <div style={{ display: 'flex', gap: 3 }}>
      {dp.map((ok, i) => <span key={i} style={cell(ok)}>{ok ? 'T' : 'F'}<small style={{ fontSize: '0.7em' }}>{i}</small></span>)}
    </div>}
  </div>
}

// The word cut into pieces. Each part is labelled, and an excluded part is struck through.
function Segments({ word, parts, excluded = false }) {
  return <div aria-label={`Split of ${word}`} style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {parts.map((part, i) => <span key={i} style={{
      ...cell(!excluded), padding: '4px 8px',
      opacity: excluded ? 0.5 : 1, textDecoration: excluded ? 'line-through' : 'none',
    }}>
      <span>{word.slice(part.from, part.to)}</span>
      <small style={{ fontSize: '0.7em' }}>{part.label}</small>
    </span>)}
  </div>
}

// Every listed word, marking the ones the run kept.
function ResultList({ run }) {
  return <>
    <ul aria-label="Listed words">
      {run.input.map(word => <li key={word}>{word}{run.result.includes(word) ? ' (concatenated)' : ''}</li>)}
    </ul>
    <p>Result for the current input: <output>{run.result.length ? run.result.join(', ') : 'empty list'}</output></p>
  </>
}

function FrameList({ run, filter }) {
  const frames = run.frames.filter(filter)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    {frame.word && <DpStrip word={frame.word} dp={frame.dp} start={frame.start} end={frame.end} />}
    {frame.compare && <p><small>{frame.compare.verdict}</small></p>}
  </li>)}</ol>
}

function EdgeExample({ scene }) {
  const example = edgeExamples.find(item => item.sceneId === scene.id)
  if (!example) return null
  const sample = traceFor(example.input)
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <ul aria-label="Example words">
      {sample.input.map(word => <li key={word}>{word}{sample.result.includes(word) ? ' (concatenated)' : ''}</li>)}
    </ul>
    <p>Result for this example: <output>{sample.result.length ? sample.result.join(', ') : 'empty list'}</output></p>
  </section>
}

// The final table of one kept word from the sample, to show how the last column decides it.
function PrefixTable() {
  const sample = traceFor('["a","ab","abc","b","c"]')
  const frame = sample.frames.find(f => f.phase === 'verdict' && f.word === 'abc')
  if (!frame) return null
  return <>
    <p>Full table for abc in the sample run. The last column is dp[3], which is true.</p>
    <DpStrip word="abc" dp={frame.dp} />
  </>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    return <FrameList run={run} filter={IMPLEMENTATION_FILTERS[id]} />
  }

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ResultList run={run} />
  </>

  if (id === 'req-piece-rule') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Segments word="teapot" parts={[{ from: 0, to: 3, label: 'tea' }, { from: 3, to: 6, label: 'pot' }]} />
    <Segments word="teapot" parts={[{ from: 0, to: 6, label: 'whole word, excluded' }]} excluded />
  </>

  if (id === 'req-reuse-pieces') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Segments word="abab" parts={[{ from: 0, to: 2, label: 'ab' }, { from: 2, to: 4, label: 'ab again' }]} />
  </>

  if (id === 'intuition-prefix-table') return <>
    <p>{SCENE_TEXT[id]}</p>
    <PrefixTable />
  </>

  if (id === 'chosen-strategy') {
    const checks = run.frames.filter(f => f.phase === 'try').length
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <p>This run made <output>{checks}</output> piece checks across {run.input.length} words.</p>
    </>
  }

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
