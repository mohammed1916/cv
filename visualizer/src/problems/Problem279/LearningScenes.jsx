// Scenes for the guided story. Every picture is drawn from the same trace frames the code walkthrough uses.
import { buildTrace } from './algorithm.js'

// Scene ids are fixed here so the story can reference them. Frame-driven scenes replay the frames of the current run.
const FRAME_SCENES = {
  'dp-start': { phase: 'init', text: 'Start with dp[0] = 0, the empty sum. Every other entry is unknown until a target is built.' },
  'dp-target': { phase: 'outer', text: 'Pick the next target i. Its answer only uses smaller targets, which are already filled in.' },
  'dp-try-square': { phase: 'try', text: 'Choose a square sq² no larger than i. Treat it as the last square, and look up the remainder i − sq² in the row.' },
  'dp-update': { phase: 'update', text: 'Add one square to the remainder answer, then keep the smaller of that and the current dp[i].' },
  'dp-done': { phase: 'done', text: 'Every target from 1 to n is filled, so dp[n] is the answer.' },
}

const TEXT_SCENES = {
  'input-output': 'The input is one whole number n. The output is the fewest perfect squares (1, 4, 9, 16, ...) whose sum is exactly n. A square may be reused.',
  'req-squares': 'The available squares are 1, 4, 9, 16 and so on, up to the largest square not above n. Each one may be used any number of times.',
  'edge-one': 'With n = 1 the only square is 1 itself, so dp[1] = 1. This checks that the loop for squares runs at least once for the first target.',
  'edge-square': 'When n is itself a perfect square, one term is enough. With n = 9 the answer is 1, because 9 = 3².',
  'edge-needs-several': 'Some values need several squares. With n = 12 no single square works, and the table finds 3, which is 4 + 4 + 4.',
  'alt-greedy': 'Taking the largest square each time looks natural, but it can fail. For 12 it takes 9 and then needs three 1s, four squares in total. The table finds three squares, 4 + 4 + 4.',
  'chosen-strategy': 'The table fills dp for every target from 0 to n. Each entry looks at only the squares up to its target, so the work is O(n√n) time and O(n) space.',
}

const CELL = {
  base: { minWidth: 36, textAlign: 'center', fontFamily: 'monospace', padding: '6px 4px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center', background: 'var(--surface)', color: 'var(--text)' },
  target: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  source: { border: '2px dashed var(--primary)', fontWeight: 700 },
  final: { border: '2px solid var(--primary)', fontWeight: 700 },
  unknown: { opacity: 0.45 },
}

const shown = value => (value === Infinity ? '∞' : value)

// The dp row for one frame. The target cell and the source cell i − sq² are highlighted.
function DpRow({ frame, final = false }) {
  const source = frame.sqVal !== null && frame.sqVal !== undefined ? frame.i - frame.sqVal : null
  return <div aria-label="dp row" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {frame.dp.map((value, index) => {
      const state = [CELL.base]
      if (index === frame.i) state.push(CELL.target)
      else if (index === source) state.push(CELL.source)
      if (value === Infinity) state.push(CELL.unknown)
      if (final && index === frame.dp.length - 1) state.push(CELL.final)
      return <span key={index} style={Object.assign({}, ...state)}>
        <strong>{shown(value)}</strong>
        <small style={{ fontSize: '0.7em' }}>{index}</small>
      </span>
    })}
  </div>
}

// The squares that can be used for this n, with the one being tried highlighted.
function SquareList({ n, active }) {
  const squares = []
  for (let root = 1; root * root <= n; root++) squares.push(root)
  return <div aria-label="Available squares" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {squares.map(root => <span key={root} style={{ ...CELL.base, minWidth: 0, padding: '4px 8px', ...(active === root * root ? CELL.target : {}) }}>{root}² = {root * root}</span>)}
  </div>
}

// Shows the candidate comparison for an update frame, using the same numbers the code uses.
function Candidate({ frame }) {
  if (!frame.compare) return null
  const { left, right, verdict } = frame.compare
  return <p>{left.label} = {left.value}, and {right.label} = {right.value}. {verdict}</p>
}

// Small fixed-n table for the edge and alternative scenes.
function FixedRun({ n }) {
  const run = buildTrace(n)
  return <>
    <p>For n = {n}:</p>
    <DpRow frame={run.frames.at(-1)} final />
    <p>Answer: <output>{run.result}</output></p>
  </>
}

// A greedy pick, shown as its own small example. It is not part of the solver.
function GreedyExample() {
  const picks = []
  let rest = 12
  while (rest > 0) {
    let root = 1
    while ((root + 1) * (root + 1) <= rest) root++
    picks.push(root * root)
    rest -= root * root
  }
  return <>
    <p>Greedy picks: {picks.join(' + ')}, which is {picks.length} squares.</p>
    <p>Table answer for 12: <output>{buildTrace(12).result}</output> squares.</p>
  </>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const frameScene = FRAME_SCENES[scene.id]
  if (frameScene) {
    return run.frames.filter(frame => frame.phase === frameScene.phase).map(frame => ({
      title: scene.title,
      narration: `${frameScene.text} ${frame.message}`,
      frame,
    }))
  }
  const text = TEXT_SCENES[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run, beat }) {
  const frame = beat?.frame ?? run?.frames?.at(-1)
  const n = run?.input ?? 1

  if (FRAME_SCENES[scene.id] && frame) {
    return <section aria-label={scene.title}>
      <SquareList n={n} active={frame.sqVal} />
      <DpRow frame={frame} final={frame.phase === 'done'} />
      {frame.phase === 'update' && <Candidate frame={frame} />}
    </section>
  }
  if (scene.id === 'req-squares') return <section aria-label={scene.title}><SquareList n={n} active={null} /></section>
  if (scene.id === 'edge-one') return <section aria-label={scene.title}><FixedRun n={1} /></section>
  if (scene.id === 'edge-square') return <section aria-label={scene.title}><FixedRun n={9} /></section>
  if (scene.id === 'edge-needs-several') return <section aria-label={scene.title}><FixedRun n={12} /></section>
  if (scene.id === 'alt-greedy') return <section aria-label={scene.title}><GreedyExample /></section>
  if (scene.id === 'chosen-strategy' && frame) return <section aria-label={scene.title}><DpRow frame={frame} final /></section>
  return null
}
