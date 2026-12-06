// Scenes for the guided story. Every picture is drawn from the trace frames of the run the walkthrough uses,
// or from an authored sample run for the edge scenes.
import { buildTrace } from './algorithm.js'

// Stage layout for the guided tutorial. The shared wiring reads these ids.
export const GUIDED_STAGES = [
  { id: 'problem', label: 'Problem', title: 'Understand the problem', scenes: ['input-output', 'expected-answer'] },
  { id: 'intuition', label: 'Intuition', title: 'Develop intuition', scenes: ['intuition-prefix-check', 'intuition-memo-reuse'] },
  { id: 'implementation', label: 'Implement', title: 'Build the solution', scenes: ['impl-start', 'impl-check', 'impl-recurse', 'impl-memo', 'impl-finish'] },
]

// Authored sample inputs for the edge scenes. None of them is taken from a problem statement.
export const EDGE_EXAMPLES = {
  'edge-no-split': { label: 'No dictionary word fits', s: 'abx', wordDict: ['a', 'b'] },
}

// Implementation scenes show the trace frames that match one part of the code.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-check': frame => frame.phase === 'check',
  'impl-recurse': frame => frame.phase === 'recursive_search',
  'impl-memo': frame => frame.phase === 'cache_hit' || frame.phase === 'memo' || frame.phase === 'merge',
  'impl-finish': frame => frame.phase === 'solution' || frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Lines 2 and 3 build the set and the empty memo. The call dfs(start) then begins at index 0, where nothing has been split yet.',
  'impl-check': 'Line 9 tests the substring s[start:end] for every end. Only a listed substring moves the search forward, so an unlisted one is simply skipped.',
  'impl-recurse': 'Line 11 recurses on the suffix that begins at end. The word just matched is kept on the path while the recursion runs.',
  'impl-memo': 'Line 5 returns memo[start] at once when it exists. Line 13 stores the finished list for start, and line 14 hands it back to the caller that asked.',
  'impl-finish': 'Line 6 returns one empty sentence when start reaches the end of s. Line 16 joins each collected word list into a sentence, so every path becomes one answer.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
const SCENE_TEXT = {
  'input-output': 'The input is a string s and a list of dictionary words. The output is every way to split s into words from the list, with a space between words in each sentence. A sentence is returned once for each distinct split.',
  'expected-answer': 'The answer is a list of sentences. If the string cannot be split at all, the list is empty. The visualization shows the sentences as they are found, so each one can be traced back to the cuts that made it.',
  'intuition-prefix-check': 'Look at the start of the string. Each dictionary word that matches the beginning is a candidate first word. The rest of the string is then a smaller problem with the same question, so the search repeats on that suffix.',
  'intuition-memo-reuse': 'Different first-word choices can lead to the same suffix. Once the sentences for a suffix are known, they can be reused without searching that suffix again. The memo table stores each suffix by its start index.',
  'edge-no-split': 'No substring from the start matches a word that leads to the end, so no sentence is produced. The search still tries every prefix, then returns an empty list. The empty result is the answer, not an error.',
}

// Replays the frames of a run and returns the sentences found so far.
function sentencesUpTo(frame) {
  return frame.sentences ?? []
}

// Builds a trace for an authored sample, so the edge scenes show a real run of the same code.
export function traceFor(input) {
  return buildTrace({ s: input.s, wordDict: input.wordDict })
}

// Narration for each scene, with one step per matching frame for implementation scenes.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

const CELL = {
  base: { minWidth: 28, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  done: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.5 },
  hot: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  current: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700, outline: '2px solid var(--text)' },
  open: { background: 'var(--surface)', color: 'var(--text)' },
}

// The string as cells. Consumed letters are dimmed, the current candidate is highlighted, the rest stay open.
function StringStrip({ s, frame }) {
  const start = frame.start ?? -1
  const end = frame.end ?? null
  return <div aria-label="Input string" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'flex-start', margin: '8px 0' }}>
    {[...s].map((letter, index) => {
      let state = 'open'
      if (index < start) state = 'done'
      else if (end !== null && index >= start && index < end) state = 'hot'
      else if (end === null && index === start) state = 'current'
      return <span key={index} style={{ ...CELL.base, ...CELL[state] }}>
        <span>{letter}</span>
        <small style={{ fontSize: '0.7em' }}>{index}</small>
      </span>
    })}
    <small style={{ alignSelf: 'center', marginLeft: 6 }}>start = {start}{end !== null ? `, end = ${end}` : ''}</small>
  </div>
}

// The dictionary as chips. The matched word, when there is one, is highlighted.
function DictionaryChips({ words, match }) {
  return <div aria-label="Dictionary" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    <span>Words:</span>
    {words.map(word => <span key={word} className="guided-learning__piece" style={{ fontFamily: 'monospace', fontWeight: word === match ? 700 : 400 }}>{word}</span>)}
  </div>
}

// The memo table: one row for each start index that has been stored, with its completions.
function MemoTable({ memo }) {
  const keys = Object.keys(memo)
  if (!keys.length) return <p><em>memo is empty</em></p>
  return <table aria-label="Memo table" style={{ margin: '8px 0', borderCollapse: 'collapse' }}>
    <thead><tr><th style={{ textAlign: 'left', padding: '2px 8px' }}>start</th><th style={{ textAlign: 'left', padding: '2px 8px' }}>stored sentences</th></tr></thead>
    <tbody>{keys.map(key => <tr key={key}>
      <td style={{ padding: '2px 8px', fontFamily: 'monospace' }}>{key}</td>
      <td style={{ padding: '2px 8px', fontFamily: 'monospace' }}>{memo[key].map(words => words.join(' ')).join(' | ')}</td>
    </tr>)}</tbody>
  </table>
}

// The sentences collected so far, shown as a list.
function SentenceList({ sentences }) {
  if (!sentences.length) return <p><em>no sentence has been completed yet</em></p>
  return <ul aria-label="Sentences found">{sentences.map(sentence => <li key={sentence} style={{ fontFamily: 'monospace' }}>{sentence}</li>)}</ul>
}

// Shows the current frame's string and dictionary, with the match or miss stated under them.
function CheckView({ run, frame }) {
  const match = frame.inDict ? frame.currentWord : null
  return <>
    <StringStrip s={run.s} frame={frame} />
    <DictionaryChips words={run.wordDict} match={match} />
    <p>{frame.inDict ? `"${frame.currentWord}" is listed, so the search can go on from index ${frame.end}.` : `"${frame.currentWord}" is not listed, so this end is skipped.`}</p>
  </>
}

// Lists the frames of one scene, so each line of the code has a visible result.
function FrameList({ run, filter }) {
  const frames = run.frames.filter(filter)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>{frame.message}</li>)}</ol>
}

// Edge scene: the sample run, its letters and its result.
function EdgeExample({ scene }) {
  const example = EDGE_EXAMPLES[scene.id]
  if (!example) return null
  const sample = traceFor(example)
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <StringStrip s={sample.s} frame={{ start: 0, end: null }} />
    <p>Sentences for this example: <output>{sample.sentences.length ? sample.sentences.join(' | ') : 'none (empty list)'}</output></p>
  </section>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (EDGE_EXAMPLES[id]) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    const frame = frames[frames.length - 1]
    return <>
      <p>{IMPLEMENTATION_TEXT[id]}</p>
      {id === 'impl-check' && <CheckView run={run} frame={frame} />}
      {(id === 'impl-start' || id === 'impl-recurse') && <StringStrip s={run.s} frame={frame} />}
      {id === 'impl-memo' && <MemoTable memo={frame.memo} />}
      {id === 'impl-finish' && <SentenceList sentences={sentencesUpTo(frame)} />}
      <FrameList run={run} filter={IMPLEMENTATION_FILTERS[id]} />
    </>
  }

  if (id === 'input-output' || id === 'expected-answer') return <p>{SCENE_TEXT[id]}</p>

  if (id === 'intuition-prefix-check') {
    const frame = run.frames.find(f => f.phase === 'check' && f.inDict) ?? run.frames[0]
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <StringStrip s={run.s} frame={frame} />
      <DictionaryChips words={run.wordDict} match={frame.inDict ? frame.currentWord : null} />
    </>
  }

  if (id === 'intuition-memo-reuse') {
    const frame = run.frames.find(f => f.phase === 'cache_hit') ?? run.frames[run.frames.length - 1]
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <MemoTable memo={frame.memo} />
    </>
  }

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
