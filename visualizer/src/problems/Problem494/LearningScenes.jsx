// Guided-story scenes for Target Sum. Every picture is drawn from the frames of the same run the
// walkthrough uses: the sign chosen for each number, the running total, and the comparison with the target.

// Scene narration written for this problem. Each beat is short and matches the scene it sits in.
export const SCENE_TEXT = {
  'input-output': 'The input is an object with nums, a list of 1 to 20 non-negative integers, and a target. The output is how many ways the numbers can each take a + or - sign so that the signed sum equals the target.',
  'expected-answer': 'Each full sign pattern is one way. Two patterns that differ in any single sign are counted separately, even when their totals match.',
  'edge-zero': 'A zero has two signs, + and -, and both give the same total. Both patterns count, so a zero doubles the number of ways.',
  'edge-no-match': 'When no pattern reaches the target, every leaf of the search is skipped and the count stays at zero.',
}

// Implementation scenes each show the trace frames of one phase of the code.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'start',
  'impl-choose': frame => frame.phase === 'choose',
  'impl-check': frame => frame.phase === 'check',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with no signs chosen and a total of zero.',
  'impl-choose': 'Give the current number one sign and recurse on the next number. The + branch is fully explored before the - branch starts.',
  'impl-check': 'Every number has a sign, so the total is compared with the target. Only an exact match adds one to the count.',
  'impl-done': 'The recursion has returned from every branch, so the count is the answer.',
}

const CELL = {
  base: { minWidth: 44, textAlign: 'center', fontFamily: 'monospace', padding: '6px', borderRadius: 6, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)' },
  plus: { background: '#dcfce7', borderColor: '#22c55e', color: '#0f172a' },
  minus: { background: '#fee2e2', borderColor: '#ef4444', color: '#0f172a' },
  current: { outline: '3px solid #ec4899' },
  pending: { opacity: 0.5 },
}

const TOTAL_BOX = { display: 'inline-flex', gap: 8, alignItems: 'baseline', padding: '8px 10px', borderRadius: 6, border: '1px solid #ec4899', background: '#fce7f3', color: '#831843' }

// The numbers in a row, each with the sign chosen so far. The number being decided is outlined.
function SignRow({ nums, signs, currentIndex = -1 }) {
  return <div aria-label="Sign choices" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {nums.map((value, index) => {
      const sign = signs[index]
      const style = {
        ...CELL.base,
        ...(sign === '+' ? CELL.plus : sign === '-' ? CELL.minus : CELL.pending),
        ...(index === currentIndex ? CELL.current : null),
      }
      return <span key={index} style={style}>
        <small style={{ display: 'block', fontWeight: 800 }}>{sign ?? '?'}</small>
        <strong>{value}</strong>
      </span>
    })}
  </div>
}

// The counted patterns so far, each as its sign string.
function Hits({ hits, count }) {
  return <div aria-label="Counted patterns" style={{ margin: '8px 0' }}>
    <p>Counted so far: <output>{count}</output></p>
    {hits.length === 0 ? <em>none yet</em> : hits.map((pattern, index) => <code key={`${pattern}-${index}`}
      style={{ marginRight: 6, padding: '3px 6px', borderRadius: 4, background: '#dcfce7', border: '1px solid #22c55e', color: '#166534', fontWeight: 700 }}>{pattern}</code>)}
  </div>
}

// The problem input as the search sees it: the numbers and the target.
function Setup({ run }) {
  return <>
    <SignRow nums={run.input.nums} signs={[]} />
    <p>Target: <output>{run.input.target}</output></p>
  </>
}

// One step of choosing a sign, with the arithmetic that produced the new total.
function ChooseStep({ run, frame }) {
  const value = run.input.nums[frame.i]
  const previous = frame.sign === '+' ? frame.total - value : frame.total + value
  return <>
    <SignRow nums={run.input.nums} signs={frame.signs} currentIndex={frame.i} />
    <p aria-label="Running total">
      Running total: <span style={TOTAL_BOX}>{previous} {frame.sign} {value} = <strong>{frame.total}</strong></span>
    </p>
    <p>{frame.why}</p>
  </>
}

// The final comparison: the total of a full sign pattern against the target.
function CheckStep({ run, frame }) {
  const { compare } = frame
  return <>
    <SignRow nums={run.input.nums} signs={frame.signs} currentIndex={-1} />
    {compare && <p aria-label="Comparison" style={TOTAL_BOX}>
      {compare.left.label} {compare.left.value} {compare.op} {compare.right.label} {compare.right.value}
    </p>}
    {compare && <p>{compare.verdict}</p>}
    <Hits hits={frame.hits} count={frame.count} />
    <p>{frame.why}</p>
  </>
}

// Used by the edge scene: a tiny authored input with two equal sign patterns for a zero.
function ZeroExample() {
  const nums = [0]
  return <>
    <SignRow nums={nums} signs={['+']} currentIndex={-1} />
    <SignRow nums={nums} signs={['-']} currentIndex={-1} />
    <p>Target 0: both patterns give a total of 0, so the answer is <output>2</output>.</p>
  </>
}

// The scene is computed from one run. Any run, including an authored sample, gives the same picture.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  if (!run) return <p>Enter valid input to see this step.</p>
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      {id === 'impl-start' && <><Setup run={run} /><p>{frame.why}</p></>}
      {id === 'impl-choose' && <ChooseStep run={run} frame={frame} />}
      {id === 'impl-check' && <CheckStep run={run} frame={frame} />}
      {id === 'impl-done' && <>
        <Hits hits={frame.hits} count={frame.count} />
        <p>{frame.why}</p>
      </>}
    </li>)}</ol>
  }

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Setup run={run} />
  </>

  if (id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Hits hits={run.frames[run.frames.length - 1].hits} count={run.result} />
  </>

  if (id === 'edge-zero') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ZeroExample />
  </>

  if (id === 'edge-no-match') return <>
    <p>{SCENE_TEXT[id]}</p>
    <p>Current input: count is <output>{run.result}</output>.</p>
  </>

  return null
}
