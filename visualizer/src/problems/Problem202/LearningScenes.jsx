// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Each scene shows one phase of buildTrace: the value n, the seen set, and the digit-square step.

const SCENE_TEXT = {
  'input-output': 'The input is a whole number n from 1 to 2^31 - 1. The output is true when repeatedly replacing n by the sum of the squares of its digits reaches 1, and false when the process repeats a value forever.',
  start: 'Start with n and an empty seen set. Nothing has been ruled out yet, so the first check has no history to compare against.',
  check: 'Before each replacement, compare n with 1 and with the seen set. Reaching 1 ends the process as happy. Finding n already in the seen set means the values repeat, so the process is not happy.',
  remember: 'Add the current n to the seen set. If the process ever returns to this value, the check will catch the repeat.',
  square: 'Replace n by the sum of the squares of its digits. Each digit is squared on its own, and the sum becomes the next n.',
  done: 'The loop has stopped. Return true only when it stopped at 1; otherwise a value repeated and the answer is false.',
}

const IMPLEMENTATION_PHASE = {
  start: 'init',
  check: 'check',
  remember: 'remember',
  square: 'square',
  done: 'done',
}

const chainStyle = {
  node: { display: 'inline-flex', alignItems: 'center', padding: '4px 8px', border: '1px solid var(--border)', borderRadius: 6, fontFamily: 'monospace', fontWeight: 700, margin: '2px 4px 2px 0' },
  current: { background: 'var(--primary)', color: 'var(--on-primary, #fff)' },
  repeat: { background: '#fee2e2', color: '#991b1b', borderColor: '#dc2626' },
  chip: { display: 'inline-block', padding: '2px 7px', borderRadius: 999, border: '1px solid var(--border)', fontFamily: 'monospace', fontSize: 12, margin: '2px 4px 2px 0' },
}

// The values the process has passed through, in order, then the current n.
function Chain({ seen, current, repeat = false, finalValue = null }) {
  return <div aria-label="Sequence of values" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', margin: '8px 0' }}>
    {seen.map((value, index) => <span key={index} style={chainStyle.node}>{value}<i style={{ marginLeft: 6, fontStyle: 'normal', color: 'var(--text-muted)' }}>→</i></span>)}
    <span style={{ ...chainStyle.node, ...(repeat ? chainStyle.repeat : chainStyle.current) }}>
      {current}{finalValue !== null ? ` (${finalValue})` : ''}
    </span>
  </div>
}

// The seen set as chips. The repeated value, when there is one, is shown in red.
function SeenSet({ seen, repeated = null }) {
  return <div aria-label="Seen set" style={{ margin: '8px 0' }}>
    <strong>Seen set ({seen.length}): </strong>
    {seen.length === 0 ? <small>empty</small>
      : seen.map((value, index) => <span key={index} style={{ ...chainStyle.chip, ...(value === repeated ? { background: '#fca5a5' } : {}) }}>{value}</span>)}
  </div>
}

function Outcome({ run }) {
  const last = run.frames[run.frames.length - 1]
  return <>
    <p>Input: <output>{run.input}</output></p>
    <Chain seen={last.seen} current={last.n} repeat={!run.result} finalValue={run.result ? 1 : null} />
    <p>Result for the current input: <output>{String(run.result)}</output></p>
  </>
}

function CheckFrames({ run }) {
  const frames = run.frames.filter(frame => frame.phase === 'check')
  return <ol>
    {frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      <Chain seen={frame.seen} current={frame.n} repeat={frame.cycle} finalValue={frame.n === 1 ? 1 : null} />
      <SeenSet seen={frame.seen} repeated={frame.cycle ? frame.n : null} />
      {frame.compare && <p><small>{frame.compare.left.label} = {frame.compare.left.value}, {frame.compare.right.label} = {frame.compare.right.value}: {frame.compare.verdict}</small></p>}
    </li>)}
  </ol>
}

function PhaseFrames({ run, phase }) {
  const frames = run.frames.filter(frame => frame.phase === phase)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>
    {frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      <Chain seen={frame.seen} current={frame.n} />
      {phase === 'remember' && <SeenSet seen={frame.seen} />}
      {phase === 'square' && <DigitSquares n={frame.n} sum={frame.sum} />}
      {phase === 'init' && <SeenSet seen={frame.seen} />}
      {phase === 'done' && <p>{frame.why}</p>}
    </li>)}
  </ol>
}

// The digit-square arithmetic for one value, with each digit shown beside its square.
function DigitSquares({ n, sum }) {
  const digits = String(n).split('')
  return <div aria-label="Digit squares" style={{ margin: '8px 0', fontFamily: 'monospace' }}>
    {digits.map((d, index) => <span key={index} style={{ marginRight: 8 }}>{d}² = {Number(d) ** 2}</span>)}
    <div>Sum: <strong>{sum}</strong></div>
  </div>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const text = SCENE_TEXT[scene.id]
  if (!text) return []
  const phase = IMPLEMENTATION_PHASE[scene.id]
  const frames = phase ? run.frames.filter(frame => frame.phase === phase) : []
  if (!phase) return [{ title: scene.title, narration: text }]
  return frames.length
    ? frames.map(frame => ({ title: scene.title, narration: `${text} ${frame.message}`, frame }))
    : [{ title: scene.title, narration: text }]
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'check') return <>
    <p>{SCENE_TEXT[id]}</p>
    <CheckFrames run={run} />
  </>

  if (IMPLEMENTATION_PHASE[id]) return <>
    <p>{SCENE_TEXT[id]}</p>
    <PhaseFrames run={run} phase={IMPLEMENTATION_PHASE[id]} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
