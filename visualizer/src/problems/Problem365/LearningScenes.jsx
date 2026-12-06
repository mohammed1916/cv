// Scenes for the guided story of Problem 365. Every picture is drawn from the trace frames of the
// same run the walkthrough uses. The demo grid and edge inputs are the author's own examples.
import { buildTrace } from './algorithm.js'

// Own demo jugs for the reachability grid. Not taken from any statement.
const DEMO = { a: 3, b: 5 }

// Every amount that can be held in one jug or in both together, found by searching all reachable states.
function reachableLevels(a, b) {
  const key = (x, y) => `${x},${y}`
  const seen = new Set([key(0, 0)])
  const queue = [[0, 0]]
  const levels = new Set()
  for (let head = 0; head < queue.length; head++) {
    const [x, y] = queue[head]
    levels.add(x)
    levels.add(y)
    levels.add(x + y)
    const pour1 = Math.min(x, b - y)
    const pour2 = Math.min(y, a - x)
    const next = [[a, y], [x, b], [0, y], [x, 0], [x - pour1, y + pour1], [x + pour2, y - pour2]]
    for (const [nx, ny] of next) {
      if (!seen.has(key(nx, ny))) { seen.add(key(nx, ny)); queue.push([nx, ny]) }
    }
  }
  return levels
}
const DEMO_LEVELS = reachableLevels(DEMO.a, DEMO.b)

// Each scene that follows one kind of trace frame, keyed by the frame phase it shows.
const PHASE_SCENES = {
  'capacity-check': 'capacity',
  'empty-check': 'empty',
  'euclid-start': 'euclid-start',
  'euclid-step': 'euclid-step',
  'gcd-found': 'gcd',
  'divisibility': 'check',
  'done': 'done',
}

// Own edge inputs, each tied to one edge scene.
const EDGE_EXAMPLES = {
  'edge-too-large': { a: 2, b: 3, z: 6 },
  'edge-zero-jugs': { a: 0, b: 0, z: 0 },
  'edge-shared-factor': { a: 4, b: 6, z: 5 },
}

// Narration for every scene. Each beat is two to four sentences, written for this visual.
export const SCENE_TEXT = {
  'input-output': 'The input is two jug capacities, a and b, and a target z. The output is true when exactly z litres can be left in the jugs, and false otherwise. The answer depends only on these three numbers.',
  'req-pour-moves': 'A move fills one jug to its capacity, empties one jug completely, or pours one jug into the other until the source is empty or the destination is full. These are the only moves, and the question is which amounts they can leave behind.',
  'intuition-bezout': 'Bezout\'s identity says that the amounts measurable with two jugs are the multiples of their gcd, up to the total capacity. The grid lists the amounts that the demo jugs can hold; every amount from 0 to 8 is there because the gcd is 1.',
  'capacity-check': 'The water in the two jugs never exceeds a + b, so a target above that total can never be held. The first check compares z with a + b, and stops with false when z is larger.',
  'empty-check': 'If both capacities are zero, no move changes anything and the jugs always hold nothing. Only the target 0 is possible, so the answer is whether z is 0.',
  'euclid-start': 'The gcd is found with the Euclid procedure. Start with x equal to a and y equal to b, the two capacities.',
  'euclid-step': 'Each round replaces the pair (x, y) by (y, x mod y). The remainder is always smaller than y, so the second number shrinks until it reaches 0.',
  'gcd-found': 'When y reaches 0, the last non-zero x is the greatest common divisor of the two capacities. Measurable amounts come in steps of this gcd.',
  'divisibility': 'The target can be measured exactly when it is a multiple of the gcd. The code computes z mod g and returns true only when that remainder is 0.',
  'done': 'The function returns the verdict of the divisibility check. The last frame carries that verdict.',
  'edge-too-large': 'Here z is 6 and the jugs hold at most 2 + 3 = 5 litres together. The capacity check catches this at once, so no Euclid step runs.',
  'edge-zero-jugs': 'Both capacities are zero, so the jugs can only be empty. The function answers whether the target is 0, and here it is.',
  'edge-shared-factor': 'The capacities 4 and 6 share the gcd 2, so only even amounts can be measured. The target 5 fits in the total, but it is odd, so it fails the divisibility check.',
}

// Narration beats for one scene. Phase scenes get one beat per matching frame.
export function getLearningSteps({ scene, run }) {
  const text = SCENE_TEXT[scene.id]
  if (!text) return []
  const phase = PHASE_SCENES[scene.id]
  if (!phase) return [{ title: scene.title, narration: text }]
  const frames = run ? run.frames.filter(frame => frame.phase === phase) : []
  if (!frames.length) return [{ title: scene.title, narration: `${text} This step does not run for the current input.` }]
  return frames.map(frame => ({ title: scene.title, narration: `${text} ${frame.message}`, frame }))
}

const SCENE_CSS = `
.p365l{display:flex;flex-direction:column;gap:10px;margin:8px 0}
.p365l-bar{display:grid;grid-template-columns:70px 1fr 36px;gap:8px;align-items:center;font-size:12px}
.p365l-track{height:16px;border:1px solid var(--border);border-radius:4px;background:var(--surface);overflow:hidden}
.p365l-fill{height:100%}
.p365l-chips{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
.p365l-chip{padding:4px 8px;border:1px solid var(--border);border-radius:4px;font-family:monospace;font-size:12px;background:var(--surface)}
.p365l-chip--hot{background:var(--primary);color:var(--on-primary,#fff);font-weight:700}
.p365l-grid{display:flex;gap:3px;flex-wrap:wrap}
.p365l-cell{width:30px;text-align:center;font-family:monospace;padding:3px 0;border-radius:6px;border:1px solid var(--border)}
.p365l-verdict{padding:6px 10px;border-radius:6px;border:2px solid var(--border);font-weight:700;align-self:flex-start}
.p365l-verdict--yes{border-color:#86efac;background:#dcfce7;color:#15803d}
.p365l-verdict--no{border-color:#fca5a5;background:#fee2e2;color:#991b1b}
`

// Jug capacities and the target drawn to scale against the largest of them.
function Bars({ a, b, z, tone }) {
  const total = Math.max(a + b, z, 1)
  const pct = value => `${(value / total) * 100}%`
  return <div className="p365l">
    <style>{SCENE_CSS}</style>
    <div className="p365l-bar"><span>Jug a</span><div className="p365l-track"><div className="p365l-fill" style={{ width: pct(a), background: '#38bdf8' }} /></div><b>{a}</b></div>
    <div className="p365l-bar"><span>Jug b</span><div className="p365l-track"><div className="p365l-fill" style={{ width: pct(b), background: '#818cf8' }} /></div><b>{b}</b></div>
    <div className="p365l-bar"><span>Target z</span><div className="p365l-track"><div className="p365l-fill" style={{ width: pct(z), background: tone === 'no' ? '#ef4444' : '#22c55e' }} /></div><b>{z}</b></div>
  </div>
}

// The Euclid pairs so far, with the latest remainder highlighted, and the gcd once it is known.
function PairChips({ a, b, euclid, gcd }) {
  const last = euclid.length - 1
  return <div className="p365l-chips">
    <span className="p365l-chip">({a}, {b})</span>
    {euclid.map((pair, index) => <span key={index} className={`p365l-chip${index === last ? ' p365l-chip--hot' : ''}`}>{pair.x} mod {pair.y} = {pair.remainder}</span>)}
    {gcd !== null && gcd !== undefined && <span className="p365l-chip p365l-chip--hot">gcd = {gcd}</span>}
  </div>
}

function Verdict({ verdict }) {
  if (verdict === null || verdict === undefined) return null
  return <div className={`p365l-verdict ${verdict ? 'p365l-verdict--yes' : 'p365l-verdict--no'}`} role="status">
    {verdict ? 'Measurable: true' : 'Not measurable: false'}
  </div>
}

// The amounts the demo jugs can hold. Lit cells are reachable amounts.
function ReachGrid() {
  const max = DEMO.a + DEMO.b
  const cells = Array.from({ length: max + 1 }, (_, n) => n)
  return <div className="p365l">
    <style>{SCENE_CSS}</style>
    <span>Demo jugs {DEMO.a} and {DEMO.b} (own example)</span>
    <div className="p365l-grid" aria-label="Reachable amounts">
      {cells.map(n => <span key={n} className="p365l-cell" style={DEMO_LEVELS.has(n)
        ? { background: 'var(--primary)', color: 'var(--on-primary,#fff)', fontWeight: 700 }
        : { background: 'var(--surface)', color: 'var(--text)', opacity: 0.5 }}>{n}</span>)}
    </div>
  </div>
}

// One trace frame: the jugs, the Euclid pairs so far, the comparison, and the verdict.
function FrameBoard({ run, frame }) {
  const { a, b, z } = run.input
  return <>
    <Bars a={a} b={b} z={z} tone={frame.verdict === false ? 'no' : 'yes'} />
    {frame.euclid && <PairChips a={a} b={b} euclid={frame.euclid} gcd={frame.gcd} />}
    {frame.compare && <p>{frame.compare.left.label} = {frame.compare.left.value}, {frame.compare.right.label} = {frame.compare.right.value}. {frame.compare.verdict}</p>}
    <Verdict verdict={frame.verdict} />
  </>
}

function EdgeExample({ id }) {
  const input = EDGE_EXAMPLES[id]
  if (!input) return null
  const sample = buildTrace(input)
  return <section aria-label="Edge example">
    <p><strong>Example: a = {input.a}, b = {input.b}, z = {input.z}</strong></p>
    <Bars a={input.a} b={input.b} z={input.z} tone={sample.result ? 'yes' : 'no'} />
    <Verdict verdict={sample.result} />
  </section>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const text = SCENE_TEXT[id] ?? scene.title
  if (!run) return <p>{text}</p>

  if (id.startsWith('edge-')) return <>
    <p>{text}</p>
    <EdgeExample id={id} />
  </>

  if (id === 'input-output') return <>
    <p>{text}</p>
    <Bars a={run.input.a} b={run.input.b} z={run.input.z} tone={run.result ? 'yes' : 'no'} />
    <Verdict verdict={run.result} />
  </>

  if (id === 'req-pour-moves') return <>
    <p>{text}</p>
  </>

  if (id === 'intuition-bezout') return <>
    <p>{text}</p>
    <ReachGrid />
  </>

  const phase = PHASE_SCENES[id]
  if (!phase) return <p>{text}</p>
  const frames = run.frames.filter(frame => frame.phase === phase)
  if (!frames.length) return <>
    <p>{text}</p>
    <p><em>This step does not run for the current input.</em></p>
  </>
  return <>
    <p>{text}</p>
    <ol>{frames.map((frame, index) => <li key={index}>
      <FrameBoard run={run} frame={frame} />
    </li>)}</ol>
  </>
}
