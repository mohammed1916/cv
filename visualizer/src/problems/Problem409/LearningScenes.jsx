// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// One scene per group of pseudocode lines. Each scene reads only trace frames, never the solver result.
export const SCENES = [
  { id: 'input-output', title: 'Input and answer', lines: [1], text: 'The input is a string of letters, upper and lower case. The answer is the length of the longest palindrome that can be made from any subset of those letters, in any order.' },
  { id: 'start', title: 'Empty tally', lines: [2], text: 'Start with an empty tally and length 0. Nothing has been counted, so no palindrome has been built yet.' },
  { id: 'count', title: 'Count each letter', lines: [3, 4], text: 'Read each letter and add one to its count. Upper and lower case are separate keys, so a and A never share a count.' },
  { id: 'pair', title: 'Mirrored pairs', lines: [6, 7], text: 'A letter with count c supplies floor(c / 2) mirrored pairs, one copy on each side of the palindrome. Each pair adds 2 to the length.' },
  { id: 'odd', title: 'Odd leftovers', lines: [8], text: 'A count that is odd leaves one copy without a partner. That copy is a candidate for the centre, so the centre flag is set.' },
  { id: 'center', title: 'Centre character', lines: [9], text: 'If any count was odd, one centre character can sit in the middle and add 1. Only one centre is possible, however many odd counts there are.' },
  { id: 'done', title: 'Answer', lines: [10], text: 'Return the total length. The pairs form the two halves, and the centre, if any, sits between them.' },
]

const TEXT = Object.fromEntries(SCENES.map(scene => [scene.id, scene.text]))

const CELL_STYLE = {
  base: { minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  kept: { background: 'var(--surface)', color: 'var(--text)' },
  seen: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.7 },
  current: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  pair: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  spare: { background: 'var(--surface)', color: 'var(--text)', border: '1px dashed var(--primary)' },
  centre: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700, border: '2px solid var(--primary)' },
}

// Input letters in a row. The current position is highlighted and earlier positions are dimmed.
function InputStrip({ letters, current = -1, seenTo = -1 }) {
  return <div aria-label="Input letters" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {[...letters].map((letter, k) => <span key={k} style={{
      ...CELL_STYLE.base,
      ...(k === current ? CELL_STYLE.current : k <= seenTo ? CELL_STYLE.seen : CELL_STYLE.kept),
    }}>{letter}</span>)}
  </div>
}

// The tally as a row of letter columns: letter on top, count underneath.
function TallyRow({ tally, current = null, doneTo = -1 }) {
  if (!tally.length) return <p><em>the tally is empty</em></p>
  return <div aria-label="Tally" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {tally.map(({ char, count }, k) => {
      const style = char === current ? CELL_STYLE.current : k <= doneTo ? CELL_STYLE.seen : CELL_STYLE.kept
      return <span key={char} style={{ ...CELL_STYLE.base, ...style, minWidth: 40 }}>
        <span>{char}</span>
        <small style={{ fontSize: '0.75em' }}>{count}</small>
      </span>
    })}
  </div>
}

// The mirrored pairs for one letter, then the leftover copy if the count is odd.
function PairCells({ char, count }) {
  const pairs = Math.floor(count / 2)
  const odd = count % 2 === 1
  return <div aria-label={`${char}: ${pairs} pairs`} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center', margin: '8px 0' }}>
    {Array.from({ length: pairs }, (_, p) => <span key={p} style={{ ...CELL_STYLE.base, ...CELL_STYLE.pair }}>
      <span>{char}{char}</span>
      <small style={{ fontSize: '0.7em' }}>pair {p + 1}</small>
    </span>)}
    {odd && <span style={{ ...CELL_STYLE.base, ...CELL_STYLE.spare }}>
      <span>{char}</span>
      <small style={{ fontSize: '0.7em' }}>spare</small>
    </span>}
    {pairs === 0 && !odd && <em>no copies</em>}
  </div>
}

// Palindrome so far: the left half, the centre if one is set, then the left half reversed.
// Built from the tally in its current order. Each letter contributes floor(count / 2) copies to each side.
function buildPalindrome(tally, center) {
  const left = tally.map(({ char, count }) => char.repeat(Math.floor(count / 2))).join('')
  const centreEntry = center ? tally.find(({ count }) => count % 2 === 1) : null
  const middle = centreEntry ? centreEntry.char : ''
  return { left, middle, text: left + middle + [...left].reverse().join('') }
}

function PalindromePreview({ tally, center, length }) {
  const { left, middle, text } = buildPalindrome(tally, center)
  return <div aria-label="Palindrome so far" style={{ margin: '8px 0' }}>
    <p>Palindrome so far, length {length}:</p>
    {text === ''
      ? <em>empty</em>
      : <code style={{ fontSize: 18, letterSpacing: 2 }}>{left}<strong>{middle}</strong>{[...left].reverse().join('')}</code>}
  </div>
}

function Outcome({ run }) {
  return <>
    <InputStrip letters={run.input} />
    <p>Answer for the current input: <output>{run.result}</output></p>
  </>
}

// Counting: one frame per input letter. Each frame shows the letter just read and the tally after it.
function CountSteps({ run }) {
  const frames = run.frames.filter(frame => frame.phase === 'count')
  return <ol>{frames.map((frame, k) => <li key={k}>
    <p>{frame.message}</p>
    <InputStrip letters={run.input} current={frame.index} seenTo={frame.index} />
    <TallyRow tally={frame.tally} current={frame.current} />
  </li>)}</ol>
}

// Pairs: one frame per distinct letter, in tally order. Each shows the pairs its count makes.
function PairSteps({ run }) {
  const frames = run.frames.filter(frame => frame.phase === 'pair')
  return <ol>{frames.map((frame, k) => {
    const index = frame.tally.findIndex(({ char }) => char === frame.current)
    return <li key={k}>
      <p>{frame.message}</p>
      <TallyRow tally={frame.tally} current={frame.current} doneTo={index - 1} />
      <PairCells char={frame.current} count={frame.count} />
      <p>Length is now {frame.length}. {frame.compare?.verdict}</p>
    </li>
  })}</ol>
}

function OddSteps({ run }) {
  const frames = run.frames.filter(frame => frame.phase === 'odd')
  if (!frames.length) return <p>No letter has an odd count in this run, so no centre candidate appears.</p>
  return <ol>{frames.map((frame, k) => <li key={k}>
    <p>{frame.message}</p>
    <PairCells char={frame.current} count={frame.count} />
    <p>{frame.compare?.verdict}</p>
  </li>)}</ol>
}

function CenterStep({ run }) {
  const frame = run.frames.find(item => item.phase === 'center')
  if (!frame) return null
  return <>
    <p>{frame.message}</p>
    <PalindromePreview tally={frame.tally} center={frame.center} length={frame.length} />
  </>
}

function DoneStep({ run }) {
  const frame = run.frames.find(item => item.phase === 'done')
  if (!frame) return null
  return <>
    <p>{frame.message}</p>
    <PalindromePreview tally={frame.tally} center={frame.center} length={frame.length} />
    <p>Answer: <output>{run.result}</output></p>
  </>
}

function StartStep({ run }) {
  const frame = run.frames.find(item => item.phase === 'init')
  return <>
    <p>{frame ? frame.message : 'Start with an empty tally.'}</p>
    <TallyRow tally={[]} />
    <p>Length: <output>0</output></p>
  </>
}

// Narration for one scene: one beat per matching frame, or the scene text when no frame matches.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const text = TEXT[scene.id]
  if (!text) return []
  const phaseFor = {
    start: 'init', count: 'count', pair: 'pair', odd: 'odd', center: 'center', done: 'done',
  }[scene.id]
  if (!phaseFor) return [{ title: scene.title, narration: text }]
  const frames = run.frames.filter(frame => frame.phase === phaseFor)
  if (!frames.length) return [{ title: scene.title, narration: text }]
  return frames.map(frame => ({ title: scene.title, narration: `${text} ${frame.message}`, frame }))
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const text = TEXT[id]

  if (id === 'input-output') return <>
    <p>{text}</p>
    <Outcome run={run} />
  </>

  if (id === 'start') return <>
    <p>{text}</p>
    <StartStep run={run} />
  </>

  if (id === 'count') return <>
    <p>{text}</p>
    <CountSteps run={run} />
  </>

  if (id === 'pair') return <>
    <p>{text}</p>
    <PairSteps run={run} />
  </>

  if (id === 'odd') return <>
    <p>{text}</p>
    <OddSteps run={run} />
  </>

  if (id === 'center') return <>
    <p>{text}</p>
    <CenterStep run={run} />
  </>

  if (id === 'done') return <>
    <p>{text}</p>
    <DoneStep run={run} />
  </>

  return <p>{text ?? scene.title}</p>
}

// Re-exported so a reviewer can rebuild the trace for any input without the workspace.
export function traceFor(input) {
  return buildTrace(parseInput(input))
}
