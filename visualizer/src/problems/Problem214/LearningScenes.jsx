// Scenes for the guided story of Problem 214. Every picture is drawn from frames of the same run the walkthrough uses,
// or from authored sample inputs for the edge and alternative scenes.
import { buildTrace, parseInput } from './algorithm.js'

const traceFor = text => buildTrace(parseInput(text))
const inputText = run => (typeof run.input === 'string' ? run.input : run.input?.s ?? '')

// Narration for every scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is a string s of lowercase letters. The output is the shortest string made by adding letters only at the front of s so that the whole result reads the same forwards and backwards.',
  'expected-answer': 'Adding letters at the end is not allowed, so the original characters must stay in their order as a suffix of the answer. The answer is the reverse of the part that must be copied in front, followed by s.',
  'req-prepend-only': 'Only the front can change. The longest prefix of s that is already a palindrome can stay where it is, because nothing has to be added after it. Every character after that prefix must be mirrored in front of s.',
  'intuition-palindromic-prefix': 'The longest palindromic prefix is the longest part of s that already works as the start of a palindrome. Its length decides how many characters must be added. A shorter palindromic prefix would add more characters, so the longest one is the goal.',
  'intuition-combined': 'Build the string s + "#" + reverse(s). A prefix of s is a palindrome exactly when it equals a suffix of reverse(s). The border at the end of this combined string is the longest palindromic prefix of s. The separator stops a border from crossing the boundary.',
  'impl-start': 'Build the combined string and a failure table of zeros. The value k counts the length of the current border, and it starts at 0 because nothing has been matched yet.',
  'impl-scan': 'Move the scan pointer i to the next character of the combined string. The current border length k is kept from the previous position, and the scan tries to extend it with this character.',
  'impl-fallback': 'The character at i does not continue the current border. The border shrinks to the value stored in the failure table just before k, so a shorter border can be tested without starting again.',
  'impl-match': 'The character at i equals the character after the current border. The border grows by one, and the failure table will record the new length at this position.',
  'impl-mismatch': 'No border can be extended, so k stays at 0. The character at i does not match the first character of the combined string, so no border ends at this position.',
  'impl-store': 'The value k is stored in fail[i]. A later position that falls back can read this value to find the next shorter border.',
  'impl-done': 'The scan has reached the last position. The final k is the length of the longest palindromic prefix of s, so the characters after it are reversed and placed in front of s.',
  'edge-empty': 'An empty string is already a palindrome, so nothing is added. The result is the empty string. This case shows that the code must not index into an empty table.',
  'edge-single': 'A single letter is always a palindrome by itself. The longest palindromic prefix is the whole string, so nothing is added in front.',
  'edge-already': 'When s is already a palindrome, the longest palindromic prefix covers the whole string. The result is s itself, with nothing prepended.',
  'edge-partial': 'In cbxab, only the first letter is a palindromic prefix. The rest, bxab, is reversed and placed in front, which gives a palindrome.',
  'edge-long-run': 'In aaab, the longest palindromic prefix is aaa, so only the last letter is mirrored in front. Repeated letters let the border grow many times in one scan.',
  'alt-try-prefixes': 'A direct method tries each prefix from the longest to the shortest and tests whether it reads the same both ways. Each test costs time proportional to the prefix length, so long strings take O(n squared) time.',
  'chosen-strategy': 'The failure table finds the longest palindromic prefix in one pass over the combined string of length 2n + 1. Each position moves the border forward or back a bounded amount, so the total time is O(n) and the extra space is O(n).',
}

// Each implementation scene shows the frames of one decision kind.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-scan': frame => frame.phase === 'scan',
  'impl-fallback': frame => frame.phase === 'fallback',
  'impl-match': frame => frame.phase === 'match',
  'impl-mismatch': frame => frame.phase === 'mismatch',
  'impl-store': frame => frame.phase === 'store',
  'impl-done': frame => frame.phase === 'done',
}

const EDGE_EXAMPLES = {
  'edge-empty': '',
  'edge-single': 'q',
  'edge-already': 'level',
  'edge-partial': 'cbxab',
  'edge-long-run': 'aaab',
}

const CELL = {
  base: { minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  plain: { background: 'var(--surface)', color: 'var(--text)' },
  sep: { background: 'var(--border)', color: 'var(--text)' },
  scan: { outline: '2px solid #2563eb' },
  border: { background: '#fde68a', color: '#0f172a' },
  prefix: { background: '#bbf7d0', color: '#0f172a' },
  dim: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.4 },
}

// The combined string with the scan pointer i (outlined) and the border k (amber).
function CombinedStrip({ frame }) {
  const cells = [...frame.combined].map((ch, index) => {
    const styles = [CELL.base, index === frame.sepIndex ? CELL.sep : CELL.plain]
    if (frame.prefixLen !== undefined && index < frame.prefixLen) styles.push(CELL.prefix)
    if (index === frame.k && index !== frame.i) styles.push(CELL.border)
    if (index === frame.i) styles.push(CELL.scan)
    return <span key={index} style={Object.assign({}, ...styles)}>
      <span>{ch}</span>
      <small style={{ fontSize: '0.7em' }}>{index === frame.i ? `i=${index}` : index === frame.k ? `k=${index}` : index}</small>
    </span>
  })
  return <div aria-label="Combined string" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>{cells}</div>
}

// The failure table. Positions after the scan pointer are not filled in yet.
function FailTable({ frame }) {
  return <div aria-label="Failure table" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {frame.fail.map((value, index) => <span key={index} style={Object.assign({}, CELL.base, index > frame.i ? CELL.dim : CELL.plain, index === frame.i ? CELL.scan : null)}>
      <span>{value}</span>
      <small style={{ fontSize: '0.7em' }}>{index}</small>
    </span>)}
  </div>
}

// Compares the two characters the current decision uses, when the frame names them.
function Compare({ compare }) {
  if (!compare) return null
  return <p aria-label="Comparison">
    <code>{compare.left.label} = '{compare.left.value}'</code> {compare.op} <code>{compare.right.label} = '{compare.right.value}'</code>. {compare.verdict}
  </p>
}

// Shows a frame of the real run: the strips, the current comparison and the frame's message.
function Machine({ frame }) {
  return <>
    <CombinedStrip frame={frame} />
    <FailTable frame={frame} />
    <Compare compare={frame.compare} />
    <p>{frame.message}</p>
  </>
}

// Brute-force version for the alternative scene: each candidate prefix is tested for being a palindrome.
function TryPrefixes({ text }) {
  const rows = []
  for (let p = text.length; p >= 0; p--) {
    const prefix = text.slice(0, p)
    const isPalindrome = prefix === [...prefix].reverse().join('')
    rows.push({ prefix, isPalindrome })
    if (isPalindrome) break
  }
  return <ol>{rows.map((row, index) => <li key={index}>
    <code>{row.prefix === '' ? '(empty)' : row.prefix}</code>: {row.isPalindrome ? 'palindrome, so stop here' : 'not a palindrome, try a shorter prefix'}
  </li>)}</ol>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const text = SCENE_TEXT[id] ?? scene.title

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <Machine frame={frame} />
    </li>)}</ol>
  }

  if (EDGE_EXAMPLES[id] !== undefined) {
    const sample = traceFor(EDGE_EXAMPLES[id])
    const final = sample.frames.at(-1)
    return <>
      <p>{text}</p>
      <p>Example input: <code>{EDGE_EXAMPLES[id] === '' ? '(empty)' : EDGE_EXAMPLES[id]}</code></p>
      <CombinedStrip frame={final} />
      <p>Result for this example: <output>{sample.result === '' ? 'empty string' : sample.result}</output></p>
    </>
  }

  if (id === 'input-output' || id === 'expected-answer' || id === 'req-prepend-only' || id === 'intuition-palindromic-prefix') {
    const finalFrame = run.frames.at(-1)
    return <>
      <p>{text}</p>
      <p>Input: <code>{inputText(run) || '(empty)'}</code></p>
      <p>Result for the current input: <output>{run.result === '' ? 'empty string' : run.result}</output></p>
      {finalFrame.prefixLen !== undefined && <p>Longest palindromic prefix length: <output>{finalFrame.prefixLen}</output></p>}
    </>
  }

  if (id === 'intuition-combined') {
    const first = run.frames.find(frame => frame.phase === 'scan') ?? run.frames[0]
    return <>
      <p>{text}</p>
      <CombinedStrip frame={first} />
    </>
  }

  if (id === 'alt-try-prefixes') return <>
    <p>{text}</p>
    <TryPrefixes text={inputText(run)} />
  </>

  if (id === 'chosen-strategy') return <>
    <p>{text}</p>
    <p>The scan visits {run.frames.filter(frame => frame.phase === 'scan').length} positions for the current input.</p>
  </>

  return <p>{text}</p>
}
