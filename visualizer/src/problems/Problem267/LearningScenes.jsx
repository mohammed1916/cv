// Guided-story scenes for Problem 267. Every picture is drawn from the trace frames of the same run:
// letter counts, odd letters, the half-count pool, the left half being built, and the palindromes found.
import { buildTrace, parseInput } from './algorithm.js'

export const SCENES = [
  { id: 'input-output', title: 'Input and output' },
  { id: 'count-letters', title: 'Count the letters' },
  { id: 'odd-check', title: 'Check the odd counts' },
  { id: 'half-pool', title: 'Set up the half pool' },
  { id: 'impl-choose', title: 'Place a letter' },
  { id: 'impl-undo', title: 'Undo a choice' },
  { id: 'impl-mirror', title: 'Mirror a complete left half' },
  { id: 'impl-done', title: 'Return the list' },
  { id: 'edge-single', title: 'One letter' },
  { id: 'edge-all-even', title: 'Every count even' },
  { id: 'edge-repeat', title: 'Repeated letter' },
  { id: 'edge-impossible', title: 'Two odd counts' },
]

// Frame phases that belong to each implementation scene.
const FILTERS = {
  'count-letters': frame => frame.phase === 'init',
  'odd-check': frame => frame.phase === 'check',
  'half-pool': frame => frame.phase === 'prepare',
  'impl-choose': frame => frame.phase === 'choose',
  'impl-undo': frame => frame.phase === 'undo',
  'impl-mirror': frame => frame.phase === 'found',
  'impl-done': frame => frame.phase === 'done',
}

// Used when the current input never reaches a step (for example, no pool when two letters are odd).
const SAMPLE = 'aab'

// Authored example inputs for the edge scenes.
const EDGE = {
  'edge-single': 'q',
  'edge-all-even': 'aabb',
  'edge-repeat': 'aaaa',
  'edge-impossible': 'abc',
}

const TEXT = {
  'input-output': 'The input is one string. The output lists every distinct palindrome that can be made from exactly those letters, each listed once. If no palindrome can be made, the output is an empty list.',
  'count-letters': 'Start by counting how many times each letter appears. These counts decide everything else: how many letters go on the left side and whether a middle letter is needed.',
  'odd-check': 'A palindrome reads the same both ways, so each letter must come in pairs, except that one letter may stand alone in the middle. Two or more odd counts mean no palindrome exists.',
  'half-pool': 'Each letter contributes half its count, rounded down, to the left side. The single odd letter, if there is one, is the middle. The pool holds the half-counts the left side still needs.',
  'impl-choose': 'Take a letter that still has half-count left and append it to the left half. Letters are tried in sorted order, so each left half is built in one fixed way.',
  'impl-undo': 'When the search for this choice is finished, the letter goes back into the pool and leaves the left half. The next letter can then be tried at the same position.',
  'impl-mirror': 'When the left half has as many letters as the pool needs, the palindrome is the left half, then the middle, then the left half reversed. It is added to the result.',
  'impl-done': 'Every choice has been tried, so the result list holds each distinct palindrome once.',
  'edge-single': 'One letter is a palindrome on its own. Its count is odd, so it becomes the middle and the left half is empty.',
  'edge-all-even': 'With every count even there is no middle letter. Each distinct arrangement of the left half gives one palindrome, so two arrangements give two results.',
  'edge-repeat': 'Repeated copies of one letter give one left half and one palindrome. The search does not list the same word twice.',
  'edge-impossible': 'Each of a, b and c appears once, so three letters have odd counts. The check stops before any building starts, and the answer is an empty list.',
}

function sampleTrace(text) {
  return buildTrace(parseInput(text))
}

// Story steps for one scene. Each implementation scene gives one step per matching frame of the run.
export function getLearningSteps({ scene, run }) {
  const text = TEXT[scene.id]
  if (!text) return []
  const filter = FILTERS[scene.id]
  if (!run || !filter) return [{ title: scene.title, narration: text }]
  const own = run.frames.filter(filter)
  const frames = own.length ? own : sampleTrace(SAMPLE).frames.filter(filter)
  if (!frames.length) return [{ title: scene.title, narration: text }]
  return frames.map(frame => ({ title: scene.title, narration: `${text} ${frame.message}`, frame }))
}

const chip = odd => ({
  display: 'inline-block', padding: '2px 6px', margin: 2, border: '1px solid var(--border)', borderRadius: 6,
  fontFamily: 'monospace', background: odd ? 'var(--primary)' : 'var(--surface)', color: odd ? 'var(--on-primary, #fff)' : 'var(--text)',
})

function Row({ label, children }) {
  return <div style={{ margin: '6px 0' }}><small>{label}: </small>{children}</div>
}

// Draws one frame: counts, the half pool, the left half so far, and the result so far.
function FrameView({ frame }) {
  const letters = Object.keys(frame.counts).sort()
  const impossible = frame.odd.length > 1
  const compare = frame.compare
  return <div>
    <p>{frame.message}</p>
    <Row label="Counts">{letters.length
      ? letters.map(letter => <span key={letter} style={chip(frame.odd.includes(letter))}>{letter}×{frame.counts[letter]}{frame.odd.includes(letter) ? ' odd' : ''}</span>)
      : <em>empty string</em>}</Row>
    {compare && <Row label="Check">{compare.left.label} {compare.left.value} {compare.op} {compare.right.label.toLowerCase()} {compare.right.value}: {compare.verdict}</Row>}
    {!impossible && frame.phase !== 'init' && frame.phase !== 'check' && <>
      <Row label="Middle">{frame.middle ? <span style={chip(true)}>{frame.middle}</span> : <em>none</em>}</Row>
      <Row label="Pool left">{letters.map(letter => <span key={letter} style={chip(false)}>{letter}: {frame.half[letter]}</span>)}</Row>
      <Row label="Left half so far">{frame.path ? [...frame.path].map((char, index) => <span key={index} style={chip(index === frame.path.length - 1 && frame.phase === 'choose')}>{char}</span>) : <em>empty</em>}</Row>
    </>}
    <Row label="Found so far">{frame.result.length ? frame.result.map(word => <code key={word} style={{ marginRight: 6 }}>{word}</code>) : <em>none yet</em>}</Row>
  </div>
}

function Outcome({ run }) {
  const words = run?.result ?? []
  return <>
    <p>Result for the current input:</p>
    {words.length ? <ul>{words.map(word => <li key={word}><code>{word}</code></li>)}</ul> : <p><output>empty list</output></p>}
  </>
}

// Runs one authored example and shows its odd-count check and final result.
function EdgeExample({ id }) {
  const trace = sampleTrace(EDGE[id])
  const check = trace.frames.find(frame => frame.phase === 'check')
  const last = trace.frames.at(-1)
  return <>
    <p>Example input: <code>{EDGE[id]}</code></p>
    {check && <FrameView frame={check} />}
    <p>Result: {last.result.length ? last.result.map(word => <code key={word} style={{ marginRight: 6 }}>{word}</code>) : <output>empty list</output>}</p>
  </>
}

export default function LearningScenes({ scene, run }) {
  const text = TEXT[scene.id] ?? scene.title

  if (EDGE[scene.id]) return <>
    <p>{text}</p>
    <EdgeExample id={scene.id} />
  </>

  if (scene.id === 'input-output') return <>
    <p>{text}</p>
    <Outcome run={run} />
  </>

  const filter = FILTERS[scene.id]
  if (!filter || !run) return <p>{text}</p>

  const own = run.frames.filter(filter)
  const frames = own.length ? own : sampleTrace(SAMPLE).frames.filter(filter)
  if (!frames.length) return <p>{text}</p>
  return <>
    <p>{text}</p>
    {!own.length && <p><em>This input never reaches this step, so the sample "{SAMPLE}" is shown.</em></p>}
    <ol>{frames.map((frame, index) => <li key={index}><FrameView frame={frame} /></li>)}</ol>
  </>
}
