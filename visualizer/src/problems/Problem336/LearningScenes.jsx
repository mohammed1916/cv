// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

const isPal = s => s === [...s].reverse().join('')
const show = s => (s === '' ? 'ε' : s)

// Scene ids used by the guided story. The wiring reads this list to build the walkthrough.
export const SCENE_IDS = [
  'input-words',
  'impl-start',
  'impl-word',
  'impl-split',
  'impl-check-prefix',
  'impl-check-suffix',
  'impl-done',
  'intuition-reverse-lookup',
  'req-ordered-pairs',
  'edge-empty-word',
  'expected-answer',
]

// Narration for every scene. Each beat is two to four sentences, written for this visual.
export const SCENE_TEXT = {
  'input-words': 'The input is a list of distinct lowercase words. The solver numbers them from 0 and stores each word with its number in a lookup table, so any word can be found by its text in one step.',
  'impl-start': 'Start by building the lookup table from each word to its index, then start with an empty result list. Nothing is recorded until a palindrome side and its partner are both found.',
  'impl-word': 'Take the next word and try every cut point in it, from before the first letter to after the last. Each word is handled on its own before the next one starts.',
  'impl-split': 'Split the word into a prefix and a suffix at the current cut. A pair needs one side to be a palindrome, so both sides are checked first.',
  'impl-check-prefix': 'The prefix is a palindrome, so its partner must be the reverse of the suffix. Look that reverse up, and skip it when it is the word itself. The pair is stored with the partner first, because the partner goes in front of the word.',
  'impl-check-suffix': 'The suffix is a palindrome, so its partner must be the reverse of the prefix. The pair is stored with the current word first, because the current word goes in front of the partner.',
  'impl-done': 'Every word has been tried at every cut, so the list of ordered pairs is complete. Each pair appears once for each direction that forms a palindrome.',
  'intuition-reverse-lookup': 'A palindrome side does not need to be compared with every other word. Reversing the other side gives the only word that could complete it, so one lookup is enough.',
  'req-ordered-pairs': 'A pair is ordered. If both concatenations are palindromes, then (a, b) and (b, a) are both answers. Each entry below shows the concatenation in the order the answer lists it.',
  'edge-empty-word': 'The empty word can pair with a palindrome, because its cut leaves the whole palindrome on one side. The solver still must not pair a word with itself, which is why the self-match is skipped.',
  'expected-answer': 'The answer is every ordered pair of different word indices whose concatenation is a palindrome. The list below is the answer for the current input.',
}

// Authored sample inputs for scenes that need a case the current input may not reach.
const SAMPLES = {
  'edge-empty-word': '["","a"]',
  'intuition-reverse-lookup': '["abcd","dcba","aba"]',
}

// Narration shown above each implementation step. Each frame adds its own message.
const IMPLEMENTATION_TEXT = {
  'impl-start': SCENE_TEXT['impl-start'],
  'impl-word': SCENE_TEXT['impl-word'],
  'impl-split': SCENE_TEXT['impl-split'],
  'impl-check-prefix': SCENE_TEXT['impl-check-prefix'],
  'impl-check-suffix': SCENE_TEXT['impl-check-suffix'],
  'impl-done': SCENE_TEXT['impl-done'],
}

const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-word': frame => frame.phase === 'word',
  'impl-split': frame => frame.phase === 'split',
  'impl-check-prefix': frame => frame.phase === 'check-prefix',
  'impl-check-suffix': frame => frame.phase === 'check-suffix',
  'impl-done': frame => frame.phase === 'done',
}

// Finds the first frame matching test in the run. If the run never reaches it, uses an authored sample run instead.
function pickFrame(run, test, fallbackId) {
  const own = run.frames.find(test)
  if (own) return { run, frame: own }
  const sample = traceFor(SAMPLES[fallbackId])
  return { run: sample, frame: sample.frames.find(test) }
}

function traceFor(input) {
  return buildTrace(parseInput(input))
}

// A row of words. The word in focus is highlighted, and each word keeps its index.
function WordRow({ words, focus, label }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {words.map((word, index) => {
      const hot = index === focus
      return <span key={index} style={{
        padding: '4px 8px', borderRadius: 6, fontFamily: 'monospace', border: '1px solid var(--border)',
        background: hot ? 'var(--primary)' : 'var(--surface)', color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
        fontWeight: hot ? 700 : 400,
      }}>
        <small style={{ fontSize: '0.7em', marginRight: 4 }}>{index}</small>{show(word)}
      </span>
    })}
  </div>
}

// The lookup table: each word and its index. Shown whole, so the reverse check has something to search.
function LookupTable({ words, highlight }) {
  return <table aria-label="Lookup table" style={{ borderCollapse: 'collapse', fontFamily: 'monospace', margin: '8px 0' }}>
    <thead><tr><th style={{ padding: '2px 8px', textAlign: 'left' }}>word</th><th style={{ padding: '2px 8px', textAlign: 'left' }}>index</th></tr></thead>
    <tbody>{words.map((word, index) => <tr key={index} style={{ background: index === highlight ? 'var(--primary)' : 'transparent', color: index === highlight ? 'var(--on-primary, #fff)' : 'var(--text)' }}>
      <td style={{ padding: '2px 8px' }}>{show(word)}</td><td style={{ padding: '2px 8px' }}>{index}</td>
    </tr>)}</tbody>
  </table>
}

// The prefix and suffix at one cut, with a palindrome badge for each side.
function Split({ prefix, suffix }) {
  const side = (label, text) => {
    const ok = isPal(text)
    return <div>
      <div style={{ fontSize: 12, marginBottom: 4 }}>{label} <strong style={{ color: ok ? 'var(--primary)' : 'var(--text-muted)' }}>{ok ? 'palindrome' : 'not a palindrome'}</strong></div>
      <code style={{ padding: '3px 6px', border: '1px solid var(--border)', borderRadius: 4 }}>{show(text)}</code>
    </div>
  }
  return <div aria-label="Split" style={{ display: 'flex', gap: 24, flexWrap: 'wrap', margin: '8px 0' }}>
    {side('prefix', prefix)}
    {side('suffix', suffix)}
  </div>
}

// The reverse lookup for one palindrome side: the reverse, then whether it is in the word list.
function ReverseLookup({ frame, words }) {
  return <div aria-label="Reverse lookup" style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', margin: '8px 0' }}>
    <span>Look up <code>{show(frame.back)}</code></span>
    <span style={{ fontWeight: 700, color: frame.found ? 'var(--primary)' : 'var(--text-muted)' }}>
      {frame.found ? `found at index ${words.indexOf(frame.back)}` : 'not in the word list'}
    </span>
  </div>
}

// The pairs collected so far. The newest pair is shown in bold.
function PairList({ pairs, words, newest }) {
  if (!pairs.length) return <p><em>no pairs yet</em></p>
  return <ul aria-label="Pairs found" style={{ margin: '6px 0' }}>
    {pairs.map(([a, b], index) => {
      const isNew = newest && newest[0] === a && newest[1] === b && index === pairs.length - 1
      return <li key={`${a}-${b}-${index}`} style={{ fontWeight: isNew ? 700 : 400 }}>
        ({a}, {b}): {show(words[a])} + {show(words[b])} = <code>{show(words[a] + words[b])}</code>
      </li>
    })}
  </ul>
}

// Shows one frame of an implementation step: the words, the frame's own message, and a picture for the phase.
function ImplFrame({ frame, run, id }) {
  const words = run.input
  return <>
    <p>{frame.message}</p>
    <WordRow words={words} focus={frame.i} label="Words in the list" />
    {id === 'impl-start' && <LookupTable words={words} highlight={-1} />}
    {(id === 'impl-split' || id === 'impl-check-prefix' || id === 'impl-check-suffix') && frame.k !== null && <Split prefix={frame.prefix} suffix={frame.suffix} />}
    {(id === 'impl-check-prefix' || id === 'impl-check-suffix') && <ReverseLookup frame={frame} words={words} />}
    {id !== 'impl-start' && <PairList pairs={frame.pairs} words={words} newest={frame.newPair} />}
    <p><small>{frame.why}</small></p>
  </>
}

// Only the relevant frames are shown for an implementation scene. Each frame is one step of the code.
function ImplementationScene({ id, run }) {
  const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <>
    <p>{IMPLEMENTATION_TEXT[id]}</p>
    <ol>{frames.map((frame, index) => <li key={index}><ImplFrame frame={frame} run={run} id={id} /></li>)}</ol>
  </>
}

// Shows the reverse lookup in a palindrome case. The frame is taken from the run or from an authored sample.
function ReverseIntuition({ run }) {
  const { run: source, frame } = pickFrame(run, f => f.phase === 'check-prefix' || f.phase === 'check-suffix', 'intuition-reverse-lookup')
  return <>
    <p>{SCENE_TEXT['intuition-reverse-lookup']}</p>
    <WordRow words={source.input} focus={frame.i} label="Words in the list" />
    <Split prefix={frame.prefix} suffix={frame.suffix} />
    <ReverseLookup frame={frame} words={source.input} />
    <p>{frame.why}</p>
  </>
}

// Each entry is an ordered pair. Its concatenation is shown in the listed order, and the palindrome check is applied to it.
function OrderedPairs({ run }) {
  const pairs = run.result
  return <>
    <p>{SCENE_TEXT['req-ordered-pairs']}</p>
    {pairs.length === 0 ? <p><em>no ordered pairs for this input</em></p> : <ul aria-label="Ordered pairs">
      {pairs.map(([a, b], index) => {
        const joined = run.input[a] + run.input[b]
        return <li key={index}>({a}, {b}): <code>{show(joined)}</code> is {isPal(joined) ? 'a palindrome' : 'not a palindrome'}</li>
      })}
    </ul>}
  </>
}

// The empty word case: its cut gives the whole palindrome on one side, so it pairs with words that are palindromes.
function EmptyWordExample() {
  const sample = traceFor(SAMPLES['edge-empty-word'])
  return <>
    <p>{SCENE_TEXT['edge-empty-word']}</p>
    <WordRow words={sample.input} focus={-1} label="Sample words" />
    <PairList pairs={sample.result} words={sample.input} newest={null} />
    <p>Sample result: <output>{JSON.stringify(sample.result)}</output>.</p>
  </>
}

function ExpectedAnswer({ run }) {
  return <>
    <p>{SCENE_TEXT['expected-answer']}</p>
    <PairList pairs={run.result} words={run.input} newest={null} />
    <p>Result for the current input: <output>{JSON.stringify(run.result)}</output></p>
  </>
}

function InputWords({ run }) {
  return <>
    <p>{SCENE_TEXT['input-words']}</p>
    <WordRow words={run.input} focus={-1} label="Input words" />
    <LookupTable words={run.input} highlight={-1} />
  </>
}

// Each scene is built from the same run as the walkthrough, so the picture and the code line match.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const text = SCENE_TEXT[scene.id]
  if (IMPLEMENTATION_FILTERS[scene.id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[scene.id])
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (IMPLEMENTATION_FILTERS[id]) return <ImplementationScene id={id} run={run} />
  if (id === 'input-words') return <InputWords run={run} />
  if (id === 'intuition-reverse-lookup') return <ReverseIntuition run={run} />
  if (id === 'req-ordered-pairs') return <OrderedPairs run={run} />
  if (id === 'edge-empty-word') return <EmptyWordExample />
  if (id === 'expected-answer') return <ExpectedAnswer run={run} />
  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
