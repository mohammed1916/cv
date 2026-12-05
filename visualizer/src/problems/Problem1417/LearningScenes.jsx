// Scenes for the guided story. Pictures are drawn from run.input, run.result and the trace snapshots.
import { buildTrace } from './algorithm'
import { edgeExamples } from './learningSteps'
export { getLearningSteps } from './learningSteps'

const IMPLEMENTATION_IDS = ['split-groups', 'check-counts', 'start-longer', 'interleave', 'result']
const kindOf = c => (/\d/.test(c) ? 'digit' : 'letter')

function countsOf(text) {
  const chars = [...text]
  const letters = chars.filter(c => kindOf(c) === 'letter').length
  return { letters, digits: chars.length - letters }
}

function groupsOf(text) {
  const chars = [...text]
  return { letters: chars.filter(c => kindOf(c) === 'letter'), digits: chars.filter(c => kindOf(c) === 'digit') }
}

// Factorial of the length, for the count of orderings brute force would try.
function factorialText(n) {
  let value = 1
  for (let i = 2; i <= n; i++) value *= i
  return Number.isFinite(value) ? value.toLocaleString('en-US') : 'too many to count'
}

function cellStyle({ active = false, kind = 'letter', flagged = false }) {
  return {
    minWidth: 28, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
    border: flagged ? '2px dashed var(--danger, #c0392b)' : '1px solid var(--border)',
    fontWeight: active ? 700 : 400,
    background: active ? 'var(--primary)' : kind === 'digit' ? 'var(--surface2)' : 'var(--surface)',
    color: active ? 'var(--on-primary, #fff)' : 'var(--text)',
  }
}

// The characters in order. Each cell shows its kind (L or D) below it.
// With checkClashes, neighbours of the same kind are outlined, because the rule forbids them.
function KindRow({ text, at = -1, label = 'Characters', checkClashes = false }) {
  const chars = [...text]
  const flagged = new Set()
  if (checkClashes) chars.forEach((c, i) => {
    if (i > 0 && kindOf(chars[i - 1]) === kindOf(c)) { flagged.add(i - 1); flagged.add(i) }
  })
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', justifyContent: 'center', margin: '8px 0' }}>
    {chars.length === 0 ? <small>no characters</small> : chars.map((c, i) => {
      const kind = kindOf(c)
      return <span key={i} style={{ display: 'grid', justifyItems: 'center', gap: 2 }}>
        <span style={cellStyle({ active: i === at, kind, flagged: flagged.has(i) })}>{c}</span>
        <small aria-hidden="true">{kind === 'digit' ? 'D' : 'L'}</small>
      </span>
    })}
  </div>
}

// A labelled row of characters, used for the letter group, the digit group and the output so far.
function GroupRow({ label, items, at = -1, emptyText = 'empty' }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', margin: '4px 0' }}>
    <span>{label}:</span>
    {items.length === 0 ? <small>{emptyText}</small> : items.map((c, i) => <span key={i} style={cellStyle({ active: i === at, kind: kindOf(c) })}>{c}</span>)}
  </div>
}

// Letter and digit counts as bars. The difference is what the rule limits to one.
function CountBars({ letters, digits }) {
  const gap = Math.abs(letters - digits)
  const bar = (name, count, color) => <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
    <span style={{ width: 70, fontFamily: 'monospace' }}>{name}</span>
    <span aria-hidden="true" style={{ display: 'inline-block', height: 14, width: count * 16, background: color, borderRadius: 4, border: '1px solid var(--border)' }} />
    <output aria-label={`${name} count`}>{count}</output>
  </div>
  return <figure aria-label="Group sizes" style={{ margin: '8px 0', display: 'grid', gap: 4 }}>
    {bar('Letters', letters, 'var(--primary)')}
    {bar('Digits', digits, 'var(--surface2)')}
    <figcaption>Difference {gap}: {gap <= 1 ? 'at most one, so an arrangement exists.' : 'more than one, so no arrangement exists.'}</figcaption>
  </figure>
}

// Shows an authored input with its kinds, counts and the answer the solver gives for it.
function Example({ text, label }) {
  const { result, frames } = buildTrace(text)
  const { letters, digits } = countsOf(text)
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <KindRow text={text} label={`${label} input`} checkClashes />
    <CountBars letters={letters} digits={digits} />
    <output aria-label={`${label} answer`}>{result === '' ? 'No valid arrangement: ""' : `Output: ${result}`}</output>
    <small>{frames.length} trace steps</small>
  </div>
}

// The state of one trace frame: the input with the current character, both groups, the counts and the output so far.
function StepBoard({ run, step }) {
  const snap = step.snapshot
  const longerIsLetters = snap.longer.length > 0 && kindOf(snap.longer[0]) === 'letter'
  const longerIsDigits = snap.longer.length > 0 && !longerIsLetters
  return <>
    <figure aria-label="Step state" style={{ margin: '8px 0', display: 'grid', gap: 4 }}>
      <KindRow text={run.input} at={snap.current} label="Input characters" />
      <GroupRow label={`Letter group${longerIsLetters ? ' (longer)' : ''}`} items={snap.letters} />
      <GroupRow label={`Digit group${longerIsDigits ? ' (longer)' : ''}`} items={snap.digits} />
      {step.phase === 'check' && <CountBars letters={snap.letters.length} digits={snap.digits.length} />}
      {(snap.output.length > 0 || step.phase === 'result') && <GroupRow label="Output so far" items={snap.output} at={snap.output.length - 1} emptyText="empty string" />}
    </figure>
    <p><strong>{step.message}</strong></p>
  </>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  if (IMPLEMENTATION_IDS.includes(id)) {
    if (beat?.step) return <StepBoard run={run} step={beat.step} />
    return <>
      <KindRow text={run.input} label="Input characters" />
      <CountBars {...countsOf(run.input)} />
      <p role="status">{beat?.narration ?? scene.title}</p>
    </>
  }
  if (id === 'input-output') return <>
    <p>Input: a string of lowercase letters and digits. Output: a rearranged string, or an empty string.</p>
    <KindRow text={run.input} label="Run input" />
    <Example text="k4m9t2" label="Example" />
  </>
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <KindRow text={run.input} label="Input" />
    <KindRow text={run.result} label="Output" checkClashes />
    <output aria-label="Expected answer">{run.result === '' ? '""' : run.result}</output>
  </>
  if (id === 'rule-alternate') return <>
    <p>Valid pattern: letter, digit, letter, digit.</p>
    <Example text="a1b2" label="Valid" />
    <p>Authored clash example: the outlined pair has two letters side by side.</p>
    <KindRow text="aab1" label="Clash" checkClashes />
  </>
  if (id === 'rule-count-gap') return <>
    <p>Two letters with one digit cannot be separated, so the counts are checked first.</p>
    <Example text={edgeExamples.impossible} label="Invalid" />
  </>
  if (id === 'edge-single-letter') return <>
    <p>Example: a single letter.</p>
    <Example text={edgeExamples.singleLetter} label="Single letter" />
  </>
  if (id === 'edge-single-digit') return <>
    <p>Example: a single digit.</p>
    <Example text={edgeExamples.singleDigit} label="Single digit" />
  </>
  if (id === 'edge-surplus-digit') return <>
    <p>Example: digits outnumber letters by one.</p>
    <Example text={edgeExamples.surplusDigit} label="Surplus digit" />
  </>
  if (id === 'edge-tie') return <>
    <p>Example: equal counts, so the letter group starts.</p>
    <Example text={edgeExamples.tie} label="Tie" />
  </>
  if (id === 'edge-impossible') return <>
    <p>Example: letters outnumber digits by two.</p>
    <Example text={edgeExamples.impossible} label="Impossible" />
  </>
  if (id === 'edge-only-one-kind') return <>
    <p>Example: letters only.</p>
    <Example text={edgeExamples.onlyOneKind} label="Letters only" />
  </>
  if (id === 'edge-empty') return <>
    <p role="note">An empty string is rejected by the input check, so no arrangement is shown.</p>
    <KindRow text="" label="Empty input" />
  </>
  if (id === 'two-groups') {
    const { letters, digits } = groupsOf(run.input)
    return <>
      <p>The input splits into a letter group and a digit group, each keeping its order.</p>
      <KindRow text={run.input} label="Run input" />
      <GroupRow label="Letter group" items={letters} />
      <GroupRow label="Digit group" items={digits} />
    </>
  }
  if (id === 'count-check') return <>
    <p>Only the two group sizes decide feasibility.</p>
    <CountBars {...countsOf(run.input)} />
  </>
  if (id === 'longer-first') {
    const { letters, digits } = groupsOf(run.input)
    const lettersFirst = letters.length >= digits.length
    const longer = lettersFirst ? letters : digits
    const shorter = lettersFirst ? digits : letters
    return <>
      <p>The longer group goes first, so its extra item sits at the front.</p>
      <GroupRow label="Longer group" items={longer} />
      <GroupRow label="Shorter group" items={shorter} />
      {run.result === ''
        ? <output aria-label="First character">No first character: the counts rule out an arrangement.</output>
        : <KindRow text={run.result} at={0} label="Output" />}
    </>
  }
  if (id === 'brute-force') return <>
    <p>Brute force would try every ordering of the characters.</p>
    <KindRow text={run.input} label="Run input" />
    <output aria-label="Orderings">{`${run.input.length} characters give ${factorialText(run.input.length)} orderings.`}</output>
  </>
  if (id === 'backtracking') return <>
    <p>Backtracking grows a prefix and removes the last character when it reaches a dead end.</p>
    {run.result === ''
      ? <KindRow text={run.input} label="Run input" />
      : <KindRow text={run.result} at={run.result.length - 1} label="Built prefix" />}
    <small>Each added character differs in kind from the one before it.</small>
  </>
  if (id === 'split-interleave') {
    const { letters, digits } = groupsOf(run.input)
    return <>
      <p>Count the groups, check the sizes, then interleave them in one pass.</p>
      <GroupRow label="Letter group" items={letters} />
      <GroupRow label="Digit group" items={digits} />
      <KindRow text={run.result} label="Interleaved output" />
    </>
  }
  if (id === 'chosen-strategy') {
    const { letters, digits } = groupsOf(run.input)
    return <>
      <p>Split, check the counts, then interleave from the longer group.</p>
      <KindRow text={run.input} label="Run input" />
      <GroupRow label="Letters" items={letters} />
      <GroupRow label="Digits" items={digits} />
      <CountBars letters={letters.length} digits={digits.length} />
      <KindRow text={run.result} label="Output" />
    </>
  }
  return <p role="status">{beat?.narration ?? scene.title}</p>
}
