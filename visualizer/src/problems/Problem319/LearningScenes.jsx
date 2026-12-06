// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import './BulbSwitcherVisualizer.css'
import { buildTrace, parseInput } from './algorithm'

const traceFor = input => buildTrace(parseInput(input))

// The loop steps are listed in full only for the first rounds. Longer runs show the first SAMPLE_ROUNDS
// of the loop plus the exit and done frames, so the walkthrough stays short for large n.
const SAMPLE_ROUNDS = 12
const DISPLAY_LIMIT = 40

const within = frame => frame.i === null || frame.i <= SAMPLE_ROUNDS

export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-check': frame => frame.phase === 'check' && frame.activeLine === 4 && within(frame),
  'impl-count': frame => frame.phase === 'count' && within(frame),
  'impl-advance': frame => frame.phase === 'check' && frame.activeLine === 6 && within(frame),
  'impl-exit': frame => frame.phase === 'exit',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with ans = 0 and i = 1, because no round has been counted yet and every bulb is OFF.',
  'impl-check': 'The loop condition compares i × i with n. While i × i is at most n, that square bulb exists and is the next one to count.',
  'impl-count': 'Bulb i × i has an odd number of toggles, so it is ON. Adding one to ans records it.',
  'impl-advance': 'Move i to the next whole number, so the loop tests the next square.',
  'impl-exit': 'The loop ends when i × i is greater than n. No square bulb is left inside the range.',
  'impl-done': 'Return ans. The ON bulbs are exactly the squares up to n, so ans equals floor(square root of n).',
}

// Narration and visuals for the scenes that are not tied to one trace frame.
const SCENE_TEXT = {
  'input-output': 'The input is a whole number n from 0 to 1,000,000,000. The output is how many of the bulbs 1 to n are ON after all n rounds.',
  'expected-answer': 'Each bulb starts OFF. Round r toggles every bulb whose number is a multiple of r. The count of bulbs that finish ON is the answer.',
  'req-toggle-rounds': 'Round r toggles bulb r, bulb 2r, bulb 3r, and so on. A bulb changes state once for each of its divisors, because each divisor is one round that reaches it.',
  'intuition-divisors': 'Divisors usually come in pairs, such as 2 and 6 for 12. A perfect square has one unpaired divisor, its square root, so it has an odd count. An odd number of toggles leaves the bulb ON.',
  'edge-zero': 'With n = 0 there are no bulbs and no rounds. The loop never starts, and the answer is 0.',
  'edge-one': 'With n = 1, bulb 1 is toggled once in round 1 and ends ON. The loop counts the square 1 and stops when 4 is greater than 1.',
  'edge-non-square': 'With n = 10, the squares are 1, 4 and 9. Bulbs 2, 3, 5, 6, 7, 8 and 10 each have an even number of divisors and stay OFF.',
  'edge-square-boundary': 'With n = 16, the square 16 is included because 16 is at most n. The loop counts 1, 4, 9 and 16, so the answer is 4.',
  'chosen-strategy': 'Count squares directly with a loop. It runs about the square root of n times, which is far faster than simulating n rounds over all bulbs.',
}

// Edge examples use authored sizes that the scene can draw in full.
const EDGE_INPUTS = {
  'edge-zero': 0,
  'edge-one': 1,
  'edge-non-square': 10,
  'edge-square-boundary': 16,
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    const frames = run.frames.filter(filter)
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

// A row of bulbs for the first DISPLAY_LIMIT bulbs. A bulb is ON when it is a square and at most ans².
function BulbRow({ n, frame, highlight = false }) {
  const shown = Math.min(n, DISPLAY_LIMIT)
  const bulbs = Array.from({ length: shown }, (_, index) => index + 1)
  const isOn = number => {
    const root = Math.round(Math.sqrt(number))
    return root * root === number && number <= frame.ans * frame.ans
  }
  const testing = highlight && frame.iSquared
  return <div>
    <div className="bulb-switcher-bulbs">
      {bulbs.map(number => <div key={number} className={`bulb-switcher-bulb${isOn(number) ? ' is-on' : ''}${testing === number ? ' is-testing' : ''}`}>
        <span className="bulb-switcher-bulb-glyph" aria-hidden="true">{isOn(number) ? '●' : '○'}</span>
        <span className="bulb-switcher-bulb-num">{number}</span>
      </div>)}
    </div>
    {n > DISPLAY_LIMIT && <p className="bulb-switcher-hint">Showing bulbs 1..{DISPLAY_LIMIT} of {n}.</p>}
    <div className="bulb-switcher-legend">
      <span className="bulb-switcher-legend-item"><span className="bulb-switcher-swatch is-on" /> ON</span>
      <span className="bulb-switcher-legend-item"><span className="bulb-switcher-swatch" /> OFF</span>
      {highlight && <span className="bulb-switcher-legend-item"><span className="bulb-switcher-swatch is-testing" /> current i×i</span>}
    </div>
  </div>
}

// Readout of the variables in the frame, so each line of code can be matched with its value.
function Readout({ frame, n }) {
  return <div className="bulb-switcher-readout">
    <div className="bulb-switcher-stat"><span className="bulb-switcher-stat-label">i</span><span className="bulb-switcher-stat-value">{frame.i ?? '-'}</span></div>
    <div className="bulb-switcher-stat"><span className="bulb-switcher-stat-label">i * i</span><span className="bulb-switcher-stat-value">{frame.iSquared ?? '-'}</span></div>
    <div className="bulb-switcher-stat"><span className="bulb-switcher-stat-label">n</span><span className="bulb-switcher-stat-value">{n}</span></div>
    <div className="bulb-switcher-stat bulb-switcher-stat-ans"><span className="bulb-switcher-stat-label">ans (ON)</span><span className="bulb-switcher-stat-value">{frame.ans}</span></div>
  </div>
}

// Authored sample of six rounds. It is independent of the current run so the toggling rule is always visible.
function ToggleRounds() {
  const n = 6
  const on = Array(n + 1).fill(false)
  const rows = []
  for (let round = 1; round <= n; round += 1) {
    for (let bulb = round; bulb <= n; bulb += round) on[bulb] = !on[bulb]
    rows.push({ round, states: on.slice(1) })
  }
  return <div aria-label="Rounds for bulbs 1 to 6">
    {rows.map(row => <div key={row.round} style={{ display: 'flex', gap: 6, alignItems: 'center', margin: '4px 0' }}>
      <span style={{ width: 80, fontFamily: 'monospace' }}>round {row.round}</span>
      {row.states.map((state, index) => <span key={index} className={`bulb-switcher-bulb${state ? ' is-on' : ''}`}>
        <span className="bulb-switcher-bulb-glyph" aria-hidden="true">{state ? '●' : '○'}</span>
        <span className="bulb-switcher-bulb-num">{index + 1}</span>
      </span>)}
    </div>)}
    <p>After round 6 the ON bulbs are 1 and 4. Those are the only squares up to 6.</p>
  </div>
}

// Divisor pairs for one bulb: an odd count means one divisor is unpaired, which is a square root.
function DivisorPairs({ number }) {
  const divisors = Array.from({ length: number }, (_, index) => index + 1).filter(d => number % d === 0)
  const count = divisors.length
  return <div aria-label={`Divisors of bulb ${number}`}>
    <p>Bulb {number} has divisors {divisors.join(', ')}: {count} in total, so it is toggled {count} times and ends {count % 2 ? 'ON' : 'OFF'}.</p>
  </div>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <Readout frame={frame} n={run.input} />
      <BulbRow n={run.input} frame={frame} highlight={frame.phase === 'check' || frame.phase === 'count'} />
      <p>{frame.why}</p>
    </li>)}</ol>
  }

  if (EDGE_INPUTS[id] !== undefined) {
    const sample = traceFor(String(EDGE_INPUTS[id]))
    const final = sample.frames.at(-1)
    return <section aria-label="Edge example">
      <p>Input n = {sample.input}. Answer: <output>{sample.result}</output></p>
      <BulbRow n={sample.input} frame={final} />
    </section>
  }

  if (id === 'req-toggle-rounds') return <ToggleRounds />

  if (id === 'intuition-divisors') return <>
    <DivisorPairs number={12} />
    <DivisorPairs number={16} />
  </>

  if (id === 'expected-answer') {
    const final = run.frames.at(-1)
    return <>
      <p>Final state for the current input: <output>{run.result}</output> bulb{run.result === 1 ? '' : 's'} ON.</p>
      <BulbRow n={run.input} frame={final} />
    </>
  }

  const text = SCENE_TEXT[id]
  return text ? <p>{text}</p> : null
}
