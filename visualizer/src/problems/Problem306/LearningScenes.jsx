// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

const range = (from, to) => Array.from({ length: Math.max(0, to - from) }, (_, k) => from + k)

// Authored sample inputs, used only when the current input never reaches a decision a scene shows.
const SAMPLE = {
  split: '{"num":"5712"}',
  match: '{"num":"5712"}',
  mismatch: '{"num":"5713"}',
  skip: '{"num":"1023"}',
  found: '{"num":"5712"}',
  zeros: '{"num":"000"}',
}

const SEGMENT_STYLE = {
  plain: { background: 'var(--surface)', color: 'var(--text)' },
  first: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  second: { background: 'var(--surface-alt, #e0e7ff)', color: 'var(--text)', fontWeight: 700, border: '2px solid var(--primary)' },
  rest: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.6 },
  term: { background: '#dcfce7', color: '#166534', fontWeight: 700 },
  bad: { background: '#fecaca', color: '#7f1d1d', fontWeight: 700 },
}

const CELL = { minWidth: 28, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)' }

// A row of digits. Each digit's colour shows which term it belongs to, or whether it is part of a check.
function DigitStrip({ label, digits, styles, captions = [] }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'flex-start', margin: '8px 0' }}>
    {[...digits].map((digit, index) => <span key={index} style={{ ...CELL, ...SEGMENT_STYLE[styles[index] ?? 'plain'] }}>
      <span>{digit}</span>
      {captions[index] && <small style={{ display: 'block', fontSize: '0.7em' }}>{captions[index]}</small>}
    </span>)}
  </div>
}

// Colours the string by term: first term, second term, the rest.
function splitStyles(num, firstEnd, secondEnd) {
  return [...num].map((_, i) => {
    if (firstEnd === null) return 'plain'
    if (i < firstEnd) return 'first'
    if (i < secondEnd) return 'second'
    return 'rest'
  })
}

// Finds the frames of one phase. If the run has none, uses an authored sample run instead.
function framesFor(run, phase) {
  const own = run.frames.filter(frame => frame.phase === phase)
  if (own.length) return { frames: own, sampled: false }
  const sample = buildTrace(parseInput(SAMPLE[phase] ?? SAMPLE.split))
  return { frames: sample.frames.filter(frame => frame.phase === phase), sampled: true, num: sample.input }
}

function Outcome({ run }) {
  const num = run.frames[0]?.num ?? ''
  const result = run.result
  return <>
    <DigitStrip label="Digits" digits={num} styles={[...num].map(() => 'plain')} />
    <p>Result for the current input: <output>{result === undefined ? 'pending' : String(result)}</output></p>
  </>
}

// The rule the walkthrough uses: the first two terms decide everything after them.
function FirstTwoRule() {
  const sample = buildTrace(parseInput(SAMPLE.match))
  const frame = sample.frames.find(f => f.phase === 'match')
  const num = sample.input
  const styles = splitStyles(num, 1, 2)
  return <>
    <DigitStrip label="Sample digits" digits={num} styles={styles} captions={['first', 'second', 'third']} />
    <p>
      Here the first term is <output>{frame.first}</output> and the second is <output>{frame.second}</output>.
      The third term must be their sum, <output>{frame.terms[2]}</output>, and it appears right after them.
    </p>
  </>
}

// A multi-digit term that starts with 0 is rejected before any sum is tried.
function LeadingZeroSkip({ run }) {
  const { frames, sampled, num } = framesFor(run, 'skip')
  if (!frames.length) return <p>This step does not run for the current input.</p>
  const frame = frames[0]
  const digits = sampled ? num : frame.num
  return <>
    <DigitStrip label="Skipped split" digits={digits}
      styles={splitStyles(digits, frame.firstEnd, frame.secondEnd)} />
    <p>{frame.message} Terms like <output>02</output> are not allowed, so the split is skipped.</p>
  </>
}

// One list entry per frame of a phase. Each entry shows the digits as they are at that frame.
function PhaseFrames({ run, phase, intro }) {
  const { frames } = framesFor(run, phase)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <>
    {intro && <p>{intro}</p>}
    <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      <DigitStrip label={`Digits for ${phase} ${index + 1}`} digits={frame.num}
        styles={splitStyles(frame.num, frame.firstEnd, frame.secondEnd)} />
      {frame.expected !== null && <p>Expected next term: <output>{frame.expected}</output> at position {frame.cursor}.</p>}
    </li>)}</ol>
  </>
}

// Shows the expected sum, the digits found at the cursor, and whether they match.
function MatchCheck({ run }) {
  const { frames, sampled, num } = framesFor(run, 'match')
  if (!frames.length) return <p>This step does not run for the current input.</p>
  const frame = frames[0]
  const source = sampled ? num : frame.num
  const start = frame.cursor - frame.expected.length
  const styles = [...source].map((_, i) => {
    if (i >= start && i < frame.cursor) return 'term'
    return 'plain'
  })
  return <>
    <DigitStrip label="Matched term" digits={source} styles={styles} />
    <p>{frame.message}</p>
    <p>The digits at position {start} are <output>{frame.expected}</output>, the sum of the two terms before them.</p>
  </>
}

// The check fails: the digits at the cursor are not the expected sum.
function MismatchCheck({ run }) {
  const { frames, sampled, num } = framesFor(run, 'mismatch')
  if (!frames.length) return <p>This step does not run for the current input.</p>
  const frame = frames[0]
  const source = sampled ? num : frame.num
  const styles = [...source].map((_, i) => (i >= frame.cursor && i < frame.cursor + frame.expected.length ? 'bad' : 'plain'))
  return <>
    <DigitStrip label="Mismatch" digits={source} styles={styles} />
    <p>{frame.message}</p>
    {frame.compare && <p>{frame.compare.left.label}: <output>{frame.compare.left.value}</output>, {frame.compare.right.label}: <output>{frame.compare.right.value}</output>. {frame.compare.verdict}</p>}
  </>
}

// The whole string is covered by the sequence found.
function Found({ run }) {
  const { frames, sampled, num } = framesFor(run, 'found')
  if (!frames.length) return <p>This step does not run for the current input.</p>
  const frame = frames[0]
  const source = sampled ? num : frame.num
  return <>
    <DigitStrip label="Covered digits" digits={source} styles={[...source].map(() => 'term')} />
    <p>{frame.message}</p>
    <p>Terms found: {frame.terms.map((term, i) => <output key={i}> {term}</output>)}</p>
  </>
}

// The zero edge: a single 0 is a valid term, so zeros can repeat as terms.
function ZeroEdge() {
  const sample = buildTrace(parseInput(SAMPLE.zeros))
  return <>
    <DigitStrip label="Zero example" digits={sample.input} styles={[...sample.input].map(() => 'term')} />
    <p>Here every term is 0, and 0 + 0 = 0. A single digit 0 is allowed, so the answer is <output>{String(sample.result)}</output>.</p>
  </>
}

const IMPLEMENTATION_PHASE = {
  'impl-init': 'init',
  'impl-split': 'split',
  'impl-skip': 'skip',
  'impl-match': 'match',
  'impl-mismatch': 'mismatch',
  'impl-found': 'found',
  'impl-done': 'done',
}

// Narration for every scene. Each beat is two to four sentences, written for this problem.
export const SCENE_TEXT = {
  'input-output': 'The input is a digit string num. The output is true when the digits can be read as at least three numbers in which each one after the first two is the sum of the two before it. Otherwise the output is false.',
  'expected-answer': 'The answer is true only when one split of the string covers every digit. Each term must be written without a leading zero, unless the term is the single digit 0.',
  'req-first-two': 'Choosing the first two terms fixes the rest of the sequence. The third term must be their sum, the fourth must be the sum of the second and third, and so on. The check either matches all the way to the end or fails at some point.',
  'req-no-leading-zero': 'A multi-digit term may not start with 0. A split that gives a term such as 02 is rejected before any sum is tried.',
  'impl-init': 'Start by trying each split of the first two terms. The first term can end early or late, but at least one digit must remain for a third term.',
  'impl-split': 'Take the first two terms from this split and write them down. The sum of these two gives the value the next digits must match.',
  'impl-skip': 'A term with a leading zero is invalid, so this split is skipped and the next one is tried.',
  'impl-match': 'The digits at the cursor match the expected sum, so this term is accepted. The window moves on and the next expected sum is computed from the two latest terms.',
  'impl-mismatch': 'The digits at the cursor do not match the expected sum. Later terms cannot repair this, so the loop stops and the next split is tried.',
  'impl-found': 'The cursor has reached the end of the string, so every digit belongs to the sequence. The function returns true.',
  'impl-done': 'The search is over. The function returns true when a split covered the whole string, and false when every split failed.',
  'edge-zeros': 'The string 000 is additive: each term is 0 and 0 + 0 = 0. Zeros are allowed as terms because a single digit 0 has no leading zero.',
  'chosen-strategy': 'Trying every split and extending each one while the sums match is enough here. Each extension uses BigInt, so large sums need no overflow handling. The string has at most 35 digits, so the work stays small.',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = IMPLEMENTATION_PHASE[scene.id]
  if (phase) {
    const { frames } = framesFor(run, phase)
    return frames.map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_PHASE[id]) return <>
    <p>{SCENE_TEXT[id]}</p>
    <PhaseFrames run={run} phase={IMPLEMENTATION_PHASE[id]} intro="" />
  </>

  if (id === 'impl-match') return <>
    <p>{SCENE_TEXT[id]}</p>
    <MatchCheck run={run} />
  </>

  if (id === 'impl-mismatch') return <>
    <p>{SCENE_TEXT[id]}</p>
    <MismatchCheck run={run} />
  </>

  if (id === 'impl-found') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Found run={run} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-first-two') return <>
    <p>{SCENE_TEXT[id]}</p>
    <FirstTwoRule />
  </>

  if (id === 'req-no-leading-zero') return <>
    <p>{SCENE_TEXT[id]}</p>
    <LeadingZeroSkip run={run} />
  </>

  if (id === 'edge-zeros') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ZeroEdge />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
