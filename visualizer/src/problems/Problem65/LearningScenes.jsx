// Scenes for the guided story of Valid Number. Every picture is drawn from the same scan frames the walkthrough uses,
// and each frame shows the pseudocode line it highlights, so the picture and the code line stay in step.
import { buildTrace, parseInput, code } from './algorithm.js'

const SCAN_PHASES = new Set(['digit', 'sign', 'dot', 'exp'])

// Authored inputs for the edge scenes. They are our own strings, not statement examples.
export const EDGE_EXAMPLES = [
  { sceneId: 'edge-lone-sign', label: 'A sign with nothing after it', input: '+' },
  { sceneId: 'edge-dot-only', label: 'A dot with no digits', input: '.' },
  { sceneId: 'edge-exp-no-digits', label: 'An exponent with no digit after it', input: '5e' },
  { sceneId: 'edge-dot-after-exp', label: 'A dot after the exponent', input: '3e4.5' },
  { sceneId: 'edge-dot-both-sides', label: 'Dots with digits on one side only', input: '+.5' },
  { sceneId: 'edge-sign-after-digit', label: 'A minus sign in the middle of digits', input: '4-1' },
  { sceneId: 'edge-signed-exp', label: 'A signed exponent', input: '8e+2' },
  { sceneId: 'edge-two-dots', label: 'Two dots in the mantissa', input: '1..2' },
]

export const SCENE_TEXT = {
  'input-output': 'The input is one string s of 1 to 20 characters, made of letters, digits, plus, minus and dot. The output is true when s is a well-formed decimal number, and false otherwise. The string must be the whole number, with no spaces around it.',
  'expected-answer': 'A well-formed number has an optional sign, then a mantissa with at least one digit, then an optional exponent. The exponent is an e or E, an optional sign, and at least one digit. Anything else makes the answer false.',
  'req-shape': 'The valid shape is an optional sign, then digits with at most one dot, then an optional exponent. The dot can sit at either end of the digits, as in a leading or trailing dot, but it needs at least one digit somewhere in the mantissa. The exponent must have digits after it and cannot contain a dot.',
  'req-flags': 'The scan keeps four flags. seenDigit records a digit, seenDot records the one allowed dot, seenExp records the one allowed exponent marker, and digitAfterExp records whether the exponent so far has its digits. Each rule checks one flag before it changes.',
  'edge-lone-sign': 'A sign at the start is allowed, but a sign alone is not a number because no digit appears. The scan accepts the sign and then ends with seenDigit still false.',
  'edge-dot-only': 'A dot alone has no digit, so it is not a number, even though one dot is allowed. The scan accepts the dot and then finds that seenDigit is still false at the end.',
  'edge-exp-no-digits': 'The exponent marker has no digit after it. The scan accepts the marker, but digitAfterExp stays false, so the final check rejects the string.',
  'edge-dot-after-exp': 'The mantissa ends before the exponent, so a dot there is out of place. The scan rejects the dot as soon as it sees that seenExp is already set.',
  'edge-dot-both-sides': 'A dot may have digits on only one side, so a leading dot and a trailing dot are both allowed. The scan needs one digit somewhere in the mantissa, which the 5 supplies here.',
  'edge-sign-after-digit': 'A minus sign can only start the number or follow e or E. Here it follows a digit, so the scan rejects it immediately.',
  'edge-signed-exp': 'The exponent may carry its own sign. The plus sign follows e, which is the one place a sign is allowed after the start, and the digit after it satisfies digitAfterExp.',
  'edge-two-dots': 'One dot is allowed in the mantissa, so a second dot is rejected at the moment it appears, and the rest of the string is not read.',
  'impl-start': 'Start with all four flags cleared. Nothing has been read, so no digit, dot or exponent has been seen yet.',
  'impl-scan': 'Read the characters from left to right. Each character is either a legal step at its position, which updates the flags, or it is rejected.',
  'impl-reject': 'When a character breaks the rule for its position, the scan stops with false. A later character cannot repair the string.',
  'impl-done': 'Every character was accepted. The result is true only if a digit was seen and the exponent, if any, has at least one digit after it.',
  'intuition-flags-explain': 'Four flags are enough because each rule only asks something simple about the past. Was there a digit? Was there a dot? Was there an exponent? Does the exponent have a digit after it? The scan never looks back at earlier characters.',
  'intuition-one-pass': 'Every character is checked once against the flags, so the scan takes one pass. Checking a sign only needs the character before it, which is always available during the same pass.',
  'alt-regex': 'A regular expression can describe the same shapes in one line. It gives the same answers but hides which rule rejects a string, so it cannot show the flags or name the failing character.',
  'alt-split-parts': 'Another method splits the string at e or E and checks the two halves separately. This needs extra cases for a missing half and for a sign in each half, so the flag scan is shorter and easier to explain.',
  'chosen-strategy': 'The flag scan reads the string once, keeps four booleans, and rejects at the first illegal character. It uses O(n) time and O(1) space, and every rejection can be shown on the character that caused it.',
}

// Implementation scenes show the trace frames that match one kind of decision.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-scan': frame => SCAN_PHASES.has(frame.phase),
  'impl-reject': frame => frame.phase === 'invalid',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with the flags cleared.',
  'impl-scan': 'Read the next character and apply the rule for its position.',
  'impl-reject': 'This character breaks the grammar, so the answer is false.',
  'impl-done': 'Return the verdict from the flags.',
}

export function traceFor(input) {
  return buildTrace(parseInput(input))
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

const BASE = { background: 'var(--surface)', color: 'var(--text)', border: '2px solid var(--border)' }
const CELL = { display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 34, padding: '4px 6px', borderRadius: 8, fontFamily: 'monospace' }
const CHAR_STATE = {
  base: BASE,
  past: { background: '#eef2ff', border: '2px solid #c7d2fe', color: '#4338ca' },
  current: { background: '#ede9fe', border: '2px solid #8b5cf6', color: '#5b21b6', fontWeight: 700 },
  bad: { background: '#fee2e2', border: '2px solid #dc2626', color: '#991b1b', fontWeight: 700 },
}
const FLAG_ON = { background: '#dcfce7', border: '2px solid #16a34a', color: '#14532d' }

// The characters of the string, with the current one highlighted and any rejected one marked.
function Chars({ chars, idx, rejected }) {
  if (!chars.length) return <em>(empty string)</em>
  return <div aria-label="Characters" style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
    {chars.map((c, i) => {
      const current = i === idx
      const past = idx >= 0 && i < idx
      const state = current ? (rejected ? CHAR_STATE.bad : CHAR_STATE.current) : past ? CHAR_STATE.past : CHAR_STATE.base
      return <span key={i} style={{ ...CELL, ...state }}><small>{i}</small><span>{c}</span></span>
    })}
  </div>
}

// The four flags, lit when true.
function Flags({ flags }) {
  const items = [['seenDigit', flags.seenDigit], ['seenDot', flags.seenDot], ['seenExp', flags.seenExp], ['digitAfterExp', flags.digitAfterExp]]
  return <div aria-label="Flags" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
    {items.map(([label, on]) => <span key={label} style={{ ...CELL, minWidth: 96, ...BASE, ...(on ? FLAG_ON : {}) }}>
      <small style={{ fontFamily: 'monospace' }}>{label}</small><strong>{on ? 'true' : 'false'}</strong>
    </span>)}
  </div>
}

// The comparison a frame made, written out in words so the rule is visible.
function Compare({ compare }) {
  return <p aria-label="Comparison" style={{ margin: 0 }}>
    {compare.left.label} {String(compare.left.value)} {compare.op} {compare.right.label} {String(compare.right.value)}. {compare.verdict}
  </p>
}

// One scan frame: the characters, the flags, the rule it used, and the code line that ran.
function ScanFrame({ frame }) {
  const { chars, flags, idx, phase, valid, compare, message, activeLine } = frame
  return <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
    <Chars chars={chars} idx={idx} rejected={valid === false && idx >= 0} />
    <Flags flags={flags} />
    {compare && <Compare compare={compare} />}
    <p style={{ margin: 0 }}>{message}</p>
    <small>Code line {activeLine}: <code>{code[activeLine - 1]}</code> (phase {phase})</small>
  </div>
}

function Outcome({ run }) {
  if (!run) return null
  const last = run.frames.at(-1)
  return <>
    <Chars chars={[...run.input]} idx={-1} rejected={false} />
    <p>Result for the current input: <output>{run.result ? 'true' : 'false'}</output>. {last.message}</p>
  </>
}

// The grammar as labelled parts, with the solver's verdict on our own strings beside it.
function Shape() {
  const parts = [['sign', 'optional + or -'], ['digits', 'mantissa, with at most one dot'], ['exponent', 'optional e or E, optional sign, then digits']]
  const samples = ['+.5', '6.', '8e+2', '4-1']
  return <>
    <ol style={{ display: 'flex', gap: 8, flexWrap: 'wrap', listStyle: 'none', padding: 0 }}>
      {parts.map(([name, text]) => <li key={name} style={{ ...CELL, ...BASE, minWidth: 150 }}><strong>{name}</strong><small>{text}</small></li>)}
    </ol>
    <ul aria-label="Sample strings">
      {samples.map(s => {
        const run = traceFor(s)
        return <li key={s}><code>{s}</code>: <output>{run.result ? 'true' : 'false'}</output></li>
      })}
    </ul>
  </>
}

// What each flag records and the rule that sets it.
function FlagRules() {
  const rows = [
    ['seenDigit', 'A digit sets it. A sign, dot or exponent marker needs it to be true before an exponent can start.'],
    ['seenDot', 'A dot sets it. A second dot, or a dot after the exponent, is rejected.'],
    ['seenExp', 'An e or E sets it. A second exponent marker is rejected.'],
    ['digitAfterExp', 'An e or E clears it. A digit sets it again, so it is true only if the exponent has a digit.'],
  ]
  return <table>
    <thead><tr><th>Flag</th><th>Set or cleared by</th></tr></thead>
    <tbody>{rows.map(([flag, text]) => <tr key={flag}><td><code>{flag}</code></td><td>{text}</td></tr>)}</tbody>
  </table>
}

// An edge input, run through the same scan, with every frame shown in order.
function EdgeExample({ sceneId }) {
  const example = EDGE_EXAMPLES.find(item => item.sceneId === sceneId)
  if (!example) return null
  const sample = traceFor(example.input)
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong>: <code>{example.input}</code></p>
    <ol style={{ paddingLeft: 18 }}>
      {sample.frames.map((frame, index) => <li key={index}><ScanFrame frame={frame} /></li>)}
    </ol>
    <p>Result for this example: <output>{sample.result ? 'true' : 'false'}</output></p>
  </section>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run ? run.frames.filter(IMPLEMENTATION_FILTERS[id]) : []
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}><ScanFrame frame={frame} /></li>)}</ol>
  }

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample sceneId={id} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-shape') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Shape />
  </>

  if (id === 'req-flags' || id === 'intuition-flags-explain') return <>
    <p>{SCENE_TEXT[id]}</p>
    <FlagRules />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
