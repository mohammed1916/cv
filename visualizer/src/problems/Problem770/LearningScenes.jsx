// Guided-story scenes for Basic Calculator IV. Every picture is drawn from a frame of buildTrace,
// so the consumed tokens, nesting depth, operands and polynomials match the solver exactly.
import { buildTrace } from './algorithm.js'

// Scene ids. This folder has no storyGuide.json, so the ids are declared and exported here.
export const SCENES = [
  { id: 'problem-goal', title: 'What we are producing' },
  { id: 'intuition-precedence', title: 'Why three nested readers handle precedence' },
  { id: 'build-tokens', title: 'Split the text into tokens' },
  { id: 'build-operands', title: 'Turn each operand into a polynomial' },
  { id: 'build-groups', title: 'Parentheses build their own polynomial' },
  { id: 'build-multiply', title: 'Multiply: every term meets every term' },
  { id: 'build-add', title: 'Add or subtract: merge like terms' },
  { id: 'done', title: 'Sort and format the answer' },
  { id: 'edge-cancel', title: 'Terms that cancel disappear' },
  { id: 'edge-known-zero', title: 'A known variable equal to zero' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

const TEXT = {
  'problem-goal': 'We receive a formula made of numbers, lowercase variable names, plus, minus, times and brackets, together with values for some of the variables. The task is to simplify it: substitute the values we know, expand every product, merge terms that use the same variables, and drop anything whose coefficient becomes zero. The result is a list of terms such as "3*x*y", written with the coefficient first, the variables in alphabetical order, highest-degree terms first and ties broken alphabetically.',
  'intuition-precedence': 'Reason first: times must happen before plus and minus, and brackets must happen before either. A clean way to get that order is three readers that call one another. The sum reader asks the product reader for each piece it adds; the product reader asks the operand reader for each factor it multiplies; and the operand reader, on seeing "(", calls the sum reader again for the inside. Every reader returns a polynomial stored as a map from a sorted variable list to a coefficient, so "b*a" and "a*b" land on the same key automatically.',
}

// Authored edge inputs (not from the problem statement). Each expected answer is checked against the solver.
const EDGE_CASES = {
  'edge-cancel': { input: { expression: 'x * y - y * x + 2', evalvars: [], evalints: [] }, answer: ['2'] },
  'edge-known-zero': { input: { expression: 'k * m + m', evalvars: ['k'], evalints: [0] }, answer: ['1*m'] },
}

const FILTER_BY_SCENE = {
  'build-tokens': f => f.phase === 'start',
  'build-operands': f => f.phase === 'atom' && f.kind !== 'open' && f.kind !== 'close',
  'build-groups': f => f.kind === 'open' || f.kind === 'close',
  'build-multiply': f => f.kind === 'mul',
  'build-add': f => f.kind === 'add' || f.kind === 'sub',
  done: f => f.phase === 'done',
}

function sceneTitle(scene) {
  return SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
}

const plural = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`
const termCount = poly => (!poly || poly === '0' ? 0 : poly.split(' + ').length)

// Narration for one frame, built only from fields the trace records.
function narrate(frame, run) {
  const tokens = run.input.tokens
  switch (frame.phase) {
    case 'start': {
      const known = run.input.evalvars.map((v, i) => `${v} = ${run.input.evalints[i]}`)
      return `The text becomes ${plural(tokens.length, 'token')}: ${tokens.join('  ')}. ${known.length ? `Values we know: ${known.join(', ')}; these names turn into numbers as soon as they are read.` : 'No values are given, so every variable stays symbolic.'} The read position starts at 0.`
    }
    case 'atom':
      switch (frame.kind) {
        case 'open': return `Token ${frame.pos} is "(". The operand reader hands control back to the sum reader for the inside, one level deeper (depth ${frame.depth}). The outer product waits until the bracket closes.`
        case 'close': return `The inner sum reader stopped at ")". The whole bracket collapses into one polynomial, ${frame.poly}, and the reader climbs back to depth ${frame.depth}, where the bracket acts as a single factor.`
        case 'known': return `Token "${frame.token}" is a variable with a known value, so it is replaced by a constant at once: ${frame.poly}. ${frame.poly === '0' ? 'A zero polynomial has no terms at all.' : ''}`.trim()
        case 'unknown': return `Token "${frame.token}" has no value given, so it stays as a symbol: the polynomial ${frame.poly}, one term with coefficient 1.`
        default: return `Token "${frame.token}" is a plain number, so it becomes a constant polynomial: ${frame.poly}.`
      }
    case 'combine': {
      const before = termCount(frame.left), with_ = termCount(frame.right), after = termCount(frame.poly)
      if (frame.kind === 'mul') {
        return `The product reader saw "*". It multiplies (${frame.left}) by (${frame.right}): ${before} x ${with_} = ${plural(before * with_, 'pairing')}, each pairing multiplies coefficients and joins variable lists in sorted order. After merging equal keys, ${after === 1 ? '1 term remains' : `${after} terms remain`}: ${frame.poly}.`
      }
      const verb = frame.kind === 'add' ? 'adds' : 'subtracts'
      const vanished = before + with_ - after
      return `The sum reader saw "${frame.token}". It ${verb} (${frame.right}) ${frame.kind === 'add' ? 'to' : 'from'} (${frame.left}), key by key. ${vanished > 0 ? `${before + with_} terms went in but only ${after} came out, because matching keys merged and any zero coefficient was dropped. Result: ` : 'No keys overlapped, so the terms simply sit side by side: '}${frame.poly}.`
    }
    case 'done':
      return run.result.length
        ? `Every token is consumed, so the outer sum is final: ${frame.poly}. Sorting by degree (highest first) and then alphabetically gives ${JSON.stringify(run.result)}.`
        : 'Every token is consumed and nothing survived: all coefficients cancelled, so the answer is an empty list.'
    default:
      return frame.message
  }
}

function toBeats(run, keep, title) {
  return run.frames.filter(keep).map(frame => ({ title, narration: narrate(frame, run), frame }))
}

// Pure beat list. Frames always come from buildTrace: the current run, or a checked authored edge input.
export function getLearningSteps({ scene, run }) {
  const id = scene?.id
  const title = sceneTitle(scene ?? {})
  if (TEXT[id]) return [{ title, narration: TEXT[id], frame: null }]
  if (EDGE_CASES[id]) {
    const { input, answer } = EDGE_CASES[id]
    const trace = buildTrace(input)
    if (JSON.stringify(trace.result) !== JSON.stringify(answer)) throw new Error(`Edge scene ${id} expects ${JSON.stringify(answer)}, solver gives ${JSON.stringify(trace.result)}`)
    return toBeats(trace, () => true, title).map(beat => ({ ...beat, run: trace }))
  }
  if (!run?.input || !run.frames) return []
  const keep = FILTER_BY_SCENE[id]
  // Unknown scene id: show the whole run so the scene is never empty.
  return toBeats(run, keep ?? (() => true), title)
}

function TokenStrip({ tokens, frame }) {
  const consumed = frame.phase === 'done' ? tokens.length : frame.pos
  const current = frame.phase === 'start' ? -1 : frame.phase === 'done' ? -1 : frame.pos - 1
  return <div role="list" aria-label="Tokens" style={{ display: 'flex', flexWrap: 'wrap', gap: 4, margin: '6px 0' }}>
    {tokens.map((t, i) => <span role="listitem" key={i} style={{
      padding: '2px 6px', borderRadius: 4, fontFamily: 'monospace',
      border: i === current ? '2px solid #be185d' : '1px solid #94a3b8',
      background: i === current ? '#fce7f3' : i < consumed ? '#e2e8f0' : 'transparent',
      color: i < consumed && i !== current ? '#475569' : 'inherit',
    }}>{t}</span>)}
  </div>
}

function PolyChips({ label, poly }) {
  const terms = !poly ? [] : poly === '0' ? [] : poly.split(' + ')
  return <div style={{ margin: '4px 0' }}>
    <span style={{ marginRight: 6 }}>{label}:</span>
    {terms.length ? terms.map((t, i) => <code key={i} style={{ marginRight: 6, padding: '1px 5px', background: '#f1f5f9', borderRadius: 4 }}>{t}</code>) : <em>{poly === '' ? 'pending' : 'empty (zero)'}</em>}
  </div>
}

function BeatView({ beat, run }) {
  const { frame } = beat
  const isCombine = frame.phase === 'combine'
  return <li style={{ marginBottom: 12 }}>
    <p><strong>{frame.message}</strong></p>
    <TokenStrip tokens={run.input.tokens} frame={frame} />
    <p style={{ fontSize: '0.85em' }}>Grey tokens are consumed; the outlined token was read last. Bracket depth: <output>{frame.depth}</output></p>
    {isCombine && <PolyChips label="Left" poly={frame.left} />}
    {isCombine && <PolyChips label={frame.kind === 'mul' ? 'Times' : frame.kind === 'add' ? 'Plus' : 'Minus'} poly={frame.right} />}
    {frame.phase !== 'start' && <PolyChips label={isCombine ? 'Result' : 'Polynomial'} poly={frame.poly} />}
    {frame.phase === 'done' && <p>Answer: <output>{JSON.stringify(run.result)}</output></p>}
    <p>{beat.narration}</p>
  </li>
}

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  if (!beats.length) return <p>{run ? 'This step does not occur for the current input.' : 'No valid input.'}</p>
  const pictured = beats.filter(beat => beat.frame)
  if (!pictured.length) return <>{beats.map((beat, index) => <p key={index}>{beat.narration}</p>)}</>
  const source = beats[0].run ?? run
  return <>
    <h3>{beats[0].title}</h3>
    {beats[0].run && <p><em>This scene uses a separate authored expression ({source.input.expression}{source.input.evalvars.length ? `, with ${source.input.evalvars.map((v, i) => `${v} = ${source.input.evalints[i]}`).join(', ')}` : ''}) so the case can be seen on its own.</em></p>}
    <ol>{pictured.map((beat, index) => <BeatView key={index} beat={beat} run={source} />)}</ol>
  </>
}
