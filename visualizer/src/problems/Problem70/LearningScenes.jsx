// Scenes for the guided story. Every picture is drawn from the trace frames of the same run the walkthrough uses.
import { buildTrace } from './algorithm.js'

// Each build scene shows the trace frames of one phase, in the same order as the code lines.
const BUILD_PHASE = {
  'impl-start': 'init',
  'impl-loop': 'loop',
  'impl-save': 'temp',
  'impl-add': 'add',
  'impl-shift': 'shift',
  'impl-done': 'done',
}

// Authored inputs for the edge scenes. They are chosen for this visualizer and are not taken from any problem statement.
const EDGE_N = { 'edge-one-step': 1, 'edge-two-steps': 2, 'edge-five-steps': 5, 'edge-maximum': 45 }

const TEXT = {
  'input-output': 'The input is one whole number n, the number of steps. The output is how many distinct ways there are to reach the top. Two routes count as different when their sequences of moves differ.',
  'expected-answer': 'For the current n, the answer is shown below the staircase. It is the value of one when the loop has finished.',
  'req-moves': 'Each move climbs one step or two steps. A route is a sequence of moves that lands exactly on the top. The picture lists every route for a small staircase of three steps.',
  'req-range': 'The input is kept between 1 and 45. Every allowed n has at least one route, so the answer is always a positive count.',
  'edge-one-step': 'With one step, the only route is a single one-step climb. The count is one.',
  'edge-two-steps': 'With two steps there are two routes: two one-step climbs, or one two-step climb. The count is two.',
  'edge-five-steps': 'With five steps the same rule builds the count one step at a time, so a longer staircase needs no special case.',
  'edge-maximum': 'The largest allowed n is 45. The loop still runs once per step, so the same scenes apply at this size.',
  'intuition-base': 'Start from the two cases with a known answer. Step 0 and step 1 each have exactly one way, which seeds the rule.',
  'intuition-recurrence': 'A route to step k must finish with a one-step move from step k − 1 or a two-step move from step k − 2. So the ways to reach step k equal the ways to reach step k − 1 plus the ways to reach step k − 2.',
  'intuition-rolling': 'Each new step needs only the previous two values, so two variables are enough. The full row on the staircase is kept only so the picture can show every step.',
  'chosen-strategy': 'The rolling pair is chosen. It reads each new step once and keeps two numbers, so the time grows with n and the extra space stays constant.',
  'alt-full-table': 'Storing every step in a list gives the same answer. It uses one extra slot per step, which the rolling pair avoids.',
  'alt-plain-recursion': 'Recursing on the two smaller staircases repeats the same subproblems again and again. The number of calls grows very fast, so this is too slow for large n.',
  'impl-hint': 'The loop body runs n − 1 times, so this step does not run when n is 1.',
}

// Number of calls made by the plain recursion for a staircase of n steps. Each call either returns 1 at the base or makes two calls.
function recursionCalls(n) {
  return n <= 1 ? 1 : 1 + recursionCalls(n - 1) + recursionCalls(n - 2)
}

// Every route for a small staircase, found by trying a one-step or a two-step move first.
function routesFor(n, prefix = [], out = []) {
  if (n === 0) out.push(prefix)
  else if (n > 0) {
    routesFor(n - 1, [...prefix, 1], out)
    routesFor(n - 2, [...prefix, 2], out)
  }
  return out
}

// The last frame of a run is the one that shows the full result. Used by the summary pictures.
const lastFrame = run => run.frames[run.frames.length - 1]

// Finds the first frame of a phase in the run. If the run never reaches it, uses an authored run instead.
function frameOf(run, phase, fallbackN) {
  const own = run.frames.find(frame => frame.phase === phase)
  if (own) return { frame: own, n: run.input }
  const sample = buildTrace(fallbackN)
  return { frame: sample.frames.find(frame => frame.phase === phase), n: fallbackN }
}

// One cell per step from 0 to n. Filled cells have a known count, the current step is highlighted,
// and the two steps the recurrence reads are labelled.
function Stairs({ n, frame }) {
  return <div aria-label="Ways per step" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'flex-start', margin: '8px 0' }}>
    {frame.known.map((value, stair) => {
      const current = stair === frame.k
      const oneSource = stair === frame.k - 1
      const twoSource = stair === frame.k - 2
      const label = current ? 'step k' : oneSource ? 'one-step source' : twoSource ? 'two-step source' : stair === n ? 'top' : ''
      return <span key={stair} style={{
        minWidth: 46, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
        border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center',
        background: current ? 'var(--primary)' : 'var(--surface)',
        color: current ? 'var(--on-primary, #fff)' : 'var(--text)',
        opacity: value === null ? 0.45 : 1,
      }}>
        <span>{stair}</span>
        <b>{value ?? '?'}</b>
        <small style={{ fontSize: '0.7em' }}>{label}</small>
      </span>
    })}
  </div>
}

// The rolling variables as they are at one frame of the run.
function Rolling({ frame }) {
  const boxes = [
    ['one', frame.one, 'ways to reach the newest step'],
    ['two', frame.two, 'ways to reach the step before'],
    ['temp', frame.temp ?? 'empty', 'saved old one'],
  ]
  return <div aria-label="Rolling variables" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '8px 0' }}>
    {boxes.map(([name, value, note]) => <div key={name} style={{ display: 'flex', flexDirection: 'column', padding: 8, border: '1px solid var(--border)', borderRadius: 6, minWidth: 130 }}>
      <span style={{ fontFamily: 'monospace', fontWeight: 700 }}>{name}</span>
      <b style={{ fontSize: 18 }}>{value}</b>
      <small>{note}</small>
    </div>)}
  </div>
}

// The comparison the loop makes before it runs another step. Only loop frames carry it.
function Compare({ frame }) {
  if (!frame.compare) return null
  const { left, right, op, verdict } = frame.compare
  return <p aria-label="Loop check">{left.label} = {left.value} {op} {right.label} = {right.value}. {verdict}</p>
}

// Draws one frame of a build phase: the staircase, the rolling pair, and the line's own message.
function BuildFrame({ frame, n }) {
  return <>
    <Stairs n={n} frame={frame} />
    <Rolling frame={frame} />
    <Compare frame={frame} />
    <p>{frame.message}</p>
  </>
}

function BuildScene({ id, run, beat }) {
  const step = beat?.step
  if (step) return <BuildFrame frame={step} n={run.input} />
  return <p>{TEXT['impl-hint']}</p>
}

function EdgeScene({ id }) {
  const n = EDGE_N[id]
  const sample = buildTrace(n)
  const frame = lastFrame(sample)
  return <>
    <p>{TEXT[id]}</p>
    <Stairs n={n} frame={frame} />
    <p>Result for n = {n}: <output>{sample.result}</output></p>
  </>
}

function RecursionTable() {
  return <>
    <p>{TEXT['alt-plain-recursion']}</p>
    <table aria-label="Recursive calls by staircase size">
      <thead><tr><th>n</th><th>calls</th></tr></thead>
      <tbody>{[1, 2, 3, 4, 5, 6].map(n => <tr key={n}><td>{n}</td><td>{recursionCalls(n)}</td></tr>)}</tbody>
    </table>
  </>
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id

  if (BUILD_PHASE[id]) return <BuildScene id={id} run={run} beat={beat} />

  if (EDGE_N[id]) return <EdgeScene id={id} />

  if (id === 'input-output' || id === 'expected-answer') {
    const frame = lastFrame(run)
    return <>
      <p>{TEXT[id]}</p>
      <Stairs n={run.input} frame={frame} />
      <p>Result for the current input: <output>{run.result}</output></p>
    </>
  }

  if (id === 'req-moves') {
    const routes = routesFor(3)
    return <>
      <p>{TEXT[id]}</p>
      <ol>{routes.map((route, k) => <li key={k}><code>{route.join(' + ')}</code></li>)}</ol>
      <p>There are {routes.length} routes for three steps.</p>
    </>
  }

  if (id === 'req-range') return <p>{TEXT[id]}</p>

  if (id === 'intuition-base') {
    const frame = run.frames[0]
    return <>
      <p>{TEXT[id]}</p>
      <Stairs n={run.input} frame={frame} />
      <Rolling frame={frame} />
    </>
  }

  if (id === 'intuition-recurrence') {
    const { frame, n } = frameOf(run, 'add', 5)
    return <>
      <p>{TEXT[id]}</p>
      <Stairs n={n} frame={frame} />
      <p>{frame.why}</p>
    </>
  }

  if (id === 'intuition-rolling' || id === 'chosen-strategy') {
    const { frame, n } = frameOf(run, 'add', 5)
    return <>
      <p>{TEXT[id]}</p>
      <Stairs n={n} frame={frame} />
      <Rolling frame={frame} />
    </>
  }

  if (id === 'alt-full-table') {
    const frame = lastFrame(run)
    return <>
      <p>{TEXT[id]}</p>
      <ol aria-label="Full row">{frame.known.map((value, stair) => <li key={stair}>step {stair}: {value ?? 'not filled'}</li>)}</ol>
    </>
  }

  if (id === 'alt-plain-recursion') return <RecursionTable />

  return <p>{TEXT[id] ?? scene.title}</p>
}

// Beats for the guided story: one beat per trace frame for build scenes, one text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = BUILD_PHASE[scene.id]
  if (phase) {
    const frames = run.frames.filter(frame => frame.phase === phase)
    if (frames.length) return frames.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: TEXT['impl-hint'] }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
