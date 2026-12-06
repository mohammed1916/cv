// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { WORDS } from './algorithm'

// Scene id -> trace phase whose frames it draws. Scenes not listed here are text-only.
const PHASE_FOR_SCENE = {
  'count-letters': 'count_letters',
  'unique-letters': 'unique',
  'subtract-shared': 'subtract',
  'build-output': 'build',
}

// The letter each digit is resolved by, in the order the trace uses them.
const KEY_LETTER = { 0: 'z', 2: 'w', 4: 'u', 6: 'x', 8: 'g', 1: 'o', 3: 'h', 5: 'f', 7: 's', 9: 'i' }

const SCENE_TEXT = {
  'input-output': 'The input is a jumbled string made from the English words for the digits 0 to 9, with the letters shuffled. The output is those digits in increasing order, each repeated as often as it occurs.',
  'count-letters': 'Count how many times each letter appears. The order of the letters does not matter, only the totals, so one pass over the string is enough.',
  'unique-letters': 'Some digits own a letter that no other digit word uses: z only in zero, w only in two, u only in four, x only in six, g only in eight. Each count of that letter is the count of its digit, so these five digits are known immediately.',
  'subtract-shared': 'The remaining digits share letters with the digits already known. Subtract the copies those known digits use. What is left of the key letter is the count of the new digit: o for one, h for three, f for five, s for seven, i for nine.',
  'build-output': 'Append each digit as many times as its count, from 0 to 9. Because the digits are visited in increasing order, the output is already sorted.',
  'done': 'All ten counts are known, so the sorted digits are the answer.',
}

// The scene ids this file understands, in story order.
export const SCENE_ORDER = ['input-output', 'count-letters', 'unique-letters', 'subtract-shared', 'build-output', 'done']

function framesFor(run, phase) {
  return (run?.frames ?? []).filter(frame => frame.phase === phase)
}

// Letters of one frame, shown as chips. Key letters are highlighted.
function LetterTotals({ letters }) {
  const keys = Object.keys(letters).sort()
  const keyLetters = new Set(Object.values(KEY_LETTER))
  return <div aria-label="Letter totals" style={{ display: 'flex', flexWrap: 'wrap', gap: 4, margin: '8px 0' }}>
    {keys.map(letter => <span key={letter} style={{
      fontFamily: 'monospace', padding: '2px 6px', borderRadius: 4, border: '1px solid var(--border)',
      fontWeight: keyLetters.has(letter) ? 700 : 400,
    }}>{letter}×{letters[letter]}</span>)}
  </div>
}

// A digit row: the digit, its word, its key letter and the count known so far.
function DigitRow({ digit, count, active }) {
  return <div aria-label={`Digit ${digit}`} style={{
    display: 'flex', gap: 8, alignItems: 'baseline', padding: '3px 6px', borderRadius: 4,
    background: active ? 'var(--primary)' : 'transparent', color: active ? 'var(--on-primary, #fff)' : 'var(--text)',
  }}>
    <strong style={{ minWidth: 16 }}>{digit}</strong>
    <span style={{ minWidth: 48 }}>{WORDS[digit]}</span>
    <span style={{ minWidth: 40, fontFamily: 'monospace' }}>key {KEY_LETTER[digit]}</span>
    <span>{count === null ? '?' : `count ${count}`}</span>
  </div>
}

// Digits resolved up to and including this frame, in trace order. Unresolved digits show '?'.
function CountsTable({ frame, resolved }) {
  return <div>
    {WORDS.map((_, digit) => <DigitRow key={digit} digit={digit} count={resolved.has(digit) ? frame.counts[digit] : null} active={frame.digit === digit} />)}
  </div>
}

// Each unique or shared step as its own picture: the letter total, what is removed, and the count left.
function ResolveFrame({ frame, resolved }) {
  const digit = frame.digit
  const left = frame.compare?.left
  const right = frame.compare?.right
  return <div aria-label={`Resolve digit ${digit}`}>
    <p>Key letter <strong>{KEY_LETTER[digit]}</strong> for digit {digit} ({WORDS[digit]}).</p>
    {left && <p>{left.label}: <output>{left.value}</output>{right ? <>, {right.label.toLowerCase()}: <output>{right.value}</output></> : null}</p>}
    <p>{frame.compare?.verdict ?? frame.message}</p>
    <CountsTable frame={frame} resolved={resolved} />
  </div>
}

// Output grows one digit block at a time. Each row is the output after appending that digit.
function BuildRows({ run }) {
  const frames = framesFor(run, 'build')
  return <ol>{frames.map((frame, k) => <li key={k}>
    <p>Append {frame.digit} × {frame.counts[frame.digit]}: <output style={{ fontFamily: 'monospace' }}>{frame.output === '' ? '(empty)' : frame.output}</output></p>
  </li>)}</ol>
}

function Outcome({ run }) {
  const done = framesFor(run, 'done')[0] ?? run.frames[run.frames.length - 1]
  return <>
    <p>Input: <code>{run.input}</code></p>
    <p>Result: <output style={{ fontFamily: 'monospace' }}>{done?.output ?? run.result}</output></p>
  </>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const text = SCENE_TEXT[id] ?? scene.title

  if (!run) return <p>{text}</p>

  if (id === 'input-output' || id === 'done') return <>
    <p>{text}</p>
    <Outcome run={run} />
  </>

  if (id === 'count-letters') {
    const frame = framesFor(run, 'count_letters')[0]
    return <>
      <p>{text}</p>
      {frame && <LetterTotals letters={frame.letters} />}
    </>
  }

  if (id === 'unique-letters' || id === 'subtract-shared') {
    const frames = framesFor(run, PHASE_FOR_SCENE[id])
    // Digits known at each frame: the unique digits (for the shared step) plus this phase's digits so far.
    const base = id === 'subtract-shared' ? framesFor(run, 'unique').map(f => f.digit) : []
    return <>
      <p>{text}</p>
      <ol>{frames.map((frame, k) => {
        const resolved = new Set([...base, ...frames.slice(0, k + 1).map(f => f.digit)])
        return <li key={k}><ResolveFrame frame={frame} resolved={resolved} /></li>
      })}</ol>
    </>
  }

  if (id === 'build-output') return <>
    <p>{text}</p>
    <BuildRows run={run} />
  </>

  return <p>{text}</p>
}

// Narration for each scene: one step per trace frame where the scene has frames, otherwise one text step.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = PHASE_FOR_SCENE[scene.id]
  if (phase) {
    return framesFor(run, phase).map(frame => ({ title: scene.title, narration: frame.why, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}
