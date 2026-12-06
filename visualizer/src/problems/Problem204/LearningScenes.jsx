// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Scene ids are local to this folder; the walkthrough order is wired separately.

const CELL = {
  base: { minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  open: { background: 'var(--surface)', color: 'var(--text)' },
  prime: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  composite: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.45, textDecoration: 'line-through' },
  current: { background: 'var(--surface)', color: 'var(--text)', fontWeight: 700, borderColor: 'var(--primary)' },
}

const SCENE_TEXT = {
  'input-output': 'The input is a whole number n. The answer is how many prime numbers are strictly less than n. Numbers below n are the only candidates, so n itself is never counted.',
  'grid-setup': 'The sieve keeps one open cell for every number from 0 to n minus 1. Nothing has been crossed out yet, so every cell is still possibly prime. Then 0 and 1 are crossed out, because they are not prime.',
  'outer-check': 'The outer loop walks i upward and stops once i times i is no longer below n. Any composite below n has a prime factor no larger than the square root of n, so checking i up to that point is enough.',
  'skip-composite': 'When the cell for i is already crossed out, a smaller prime has already marked it. That means i has a smaller prime factor, so its multiples were handled earlier and the loop moves on.',
  'mark-multiples': 'When i is still open it is prime. The inner loop starts at i times i, because smaller multiples of i have a smaller prime factor and were already crossed out. It then steps by i and crosses out each multiple below n.',
  'count-result': 'When the outer loop stops, every composite below n has been crossed out. The cells that are still open are the primes, so counting them gives the answer.',
}

const STEP_TITLES = {
  'input-output': 'Input and output',
  'grid-setup': 'Set up the grid',
  'outer-check': 'Choose i',
  'skip-composite': 'Skip a composite i',
  'mark-multiples': 'Cross out multiples',
  'count-result': 'Count the primes',
}

// Which trace frames each scene shows.
const PHASE_FILTERS = {
  'grid-setup': frame => frame.phase === 'setup',
  'outer-check': frame => frame.phase === 'outer' && frame.compare,
  'skip-composite': frame => frame.phase === 'skip',
  'mark-multiples': frame => frame.phase === 'mark',
  'count-result': frame => frame.phase === 'done',
}

// The number grid: one cell per candidate. Crossed-out cells are composite. The cells being used are outlined.
function Grid({ frame, n }) {
  const states = frame?.states ?? []
  if (!states.length) return <p><em>the grid is not built yet for this step</em></p>
  return <div aria-label={`Candidates 0 to ${n - 1}`} style={{ display: 'flex', gap: 3, flexWrap: 'wrap', margin: '8px 0' }}>
    {states.map((state, value) => {
      const hot = value === frame.i || value === frame.j
      const style = { ...CELL.base, ...CELL[state], ...(hot ? CELL.current : {}) }
      return <span key={value} title={`${value}: ${state}`} style={{ ...style, width: 30, height: 30, justifyContent: 'center', fontSize: 11 }}>{value}</span>
    })}
  </div>
}

function Facts({ frame }) {
  return <p>
    {frame.i !== null && frame.i !== undefined && <span>i = <output>{frame.i}</output>. </span>}
    {frame.j !== null && frame.j !== undefined && <span>j = <output>{frame.j}</output>. </span>}
    {frame.compare && <span>{frame.compare.left.label} is {String(frame.compare.left.value)} and {frame.compare.right.label} is {String(frame.compare.right.value)}. {frame.compare.verdict}</span>}
  </p>
}

function FrameView({ run, frame }) {
  return <section aria-label={`Frame at line ${frame.activeLine}`}>
    <Grid frame={frame} n={run.input} />
    <Facts frame={frame} />
    <p>{frame.message}</p>
    {frame.why && <p>{frame.why}</p>}
  </section>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  if (scene.id === 'input-output') return [{ title: scene.title ?? STEP_TITLES[scene.id], narration: SCENE_TEXT[scene.id] }]
  const filter = PHASE_FILTERS[scene.id]
  if (!filter) return []
  return run.frames.filter(filter).map(frame => ({
    title: scene.title ?? STEP_TITLES[scene.id],
    narration: `${SCENE_TEXT[scene.id]} ${frame.message}`,
    frame,
  }))
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const title = scene.title ?? STEP_TITLES[id]

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <p>Input n = <output>{String(run.input)}</output>. Result for the current input: <output>{String(run.result)}</output></p>
  </>

  const filter = PHASE_FILTERS[id]
  if (!filter) return <p>{SCENE_TEXT[id] ?? title}</p>
  const frames = run.frames.filter(filter)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <>
    <p>{SCENE_TEXT[id]}</p>
    <ol>{frames.map((frame, k) => <li key={k}><FrameView run={run} frame={frame} /></li>)}</ol>
  </>
}
