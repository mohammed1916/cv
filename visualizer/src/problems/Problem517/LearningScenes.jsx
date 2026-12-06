// Scenes for the guided story. Every picture is drawn from frames of the same run the walkthrough uses.
// Each frame carries the full state at that point (machines, average, prefix balance, ops),
// so a picture can be drawn from one frame without replaying earlier ones.

// Scene ids for the guided tutorial, in story order. Each id selects the frames it draws.
export const LEARNING_SCENES = [
  { id: 'start', title: 'Read the machines' },
  { id: 'divisible-check', title: 'Check the total divides evenly' },
  { id: 'target', title: 'Set the target average' },
  { id: 'machine-diff', title: 'Each machine against the average' },
  { id: 'prefix-flow', title: 'Running balance across boundaries' },
  { id: 'ops-max', title: 'Keep the largest requirement' },
  { id: 'result', title: 'Return the answer' },
]

const SCENE_FILTERS = {
  start: frame => frame.phase === 'init',
  'divisible-check': frame => frame.phase === 'check',
  target: frame => frame.phase === 'setup',
  'machine-diff': frame => frame.activeLine === 6,
  'prefix-flow': frame => frame.activeLine === 7,
  'ops-max': frame => frame.activeLine === 8,
  result: frame => frame.phase === 'done',
}

const SCENE_TEXT = {
  start: 'Each machine is a cell in a row. Only the total number of dresses and the machine count matter for whether a balance is possible.',
  'divisible-check': 'Every machine must end with the same count, so the total must split evenly. If it does not, the function returns -1 here.',
  target: 'The target for each machine is the average. The running balance and the answer both start at 0.',
  'machine-diff': 'For each machine, the difference from the average says whether it holds surplus (above) or needs dresses (below).',
  'prefix-flow': 'The running balance is the net number of dresses that must cross the boundary after each machine. Its sign gives the direction.',
  'ops-max': 'The answer keeps the largest single requirement seen so far: a boundary flow or a machine surplus.',
  result: 'The loop has scanned every machine. The largest required flow is the minimum number of operations.',
}

// Frames that belong to one scene, in run order. Used by getLearningSteps and by the picture.
export function framesForScene(run, sceneId) {
  const filter = SCENE_FILTERS[sceneId]
  if (!run || !filter) return []
  return run.frames.filter(filter)
}

// The walkthrough steps for one scene: one narrated step per frame of that scene.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const title = LEARNING_SCENES.find(item => item.id === scene.id)?.title ?? scene.title
  const frames = framesForScene(run, scene.id)
  if (!frames.length) return []
  return frames.map(frame => ({ title, narration: `${SCENE_TEXT[scene.id]} ${frame.why}`, frame }))
}

const MACHINE_BASE = { display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 58, padding: '6px 8px', borderRadius: 6, border: '2px solid var(--border)', fontSize: 12 }
const STATE_STYLE = {
  processed: { background: 'var(--surface)', color: 'var(--text)' },
  current: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  pending: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.55 },
}

// One bar per machine. The dashed line marks the target average when it is known.
function MachineRow({ machines, avg, current, done }) {
  const max = Math.max(1, ...machines, avg ?? 0)
  return <div aria-label="Machines" style={{ display: 'flex', gap: 8, alignItems: 'flex-end', flexWrap: 'wrap', margin: '8px 0' }}>
    {machines.map((count, index) => {
      const state = done || index < current ? 'processed' : index === current ? 'current' : 'pending'
      const height = Math.round((count / max) * 90)
      const diff = avg === null || avg === undefined ? null : count - avg
      return <div key={index} style={{ ...MACHINE_BASE, ...STATE_STYLE[state] }}>
        <span style={{ fontFamily: 'monospace', fontSize: 18 }}>{count}</span>
        <div style={{ position: 'relative', width: 26, height: 96, display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
          <div style={{ width: 22, height, background: 'var(--primary)', opacity: state === 'pending' ? 0.4 : 1, borderRadius: 3 }} />
          {avg !== null && avg !== undefined && <div style={{ position: 'absolute', left: 0, right: 0, bottom: Math.round((avg / max) * 90), borderTop: '2px dashed var(--text)' }} />}
        </div>
        <small>M{index}</small>
        {diff !== null && <small>{diff > 0 ? `+${diff}` : diff} vs {avg}</small>}
      </div>
    })}
  </div>
}

// Arrows between neighbouring machines showing the sign and size of each boundary's running balance.
function BoundaryFlow({ balance, count }) {
  return <div aria-label="Boundary flow" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {Array.from({ length: Math.max(0, count - 1) }).map((_, boundary) => {
      const value = balance[boundary]
      const known = value !== undefined
      const arrow = !known || value === 0 ? '0' : value > 0 ? `→ ${value}` : `← ${-value}`
      return <div key={boundary} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '6px 8px', border: '1px solid var(--border)', borderRadius: 6, opacity: known ? 1 : 0.5, fontSize: 12 }}>
        <span>M{boundary} | M{boundary + 1}</span>
        <strong style={{ fontFamily: 'monospace', fontSize: 15 }}>{known ? arrow : 'not yet'}</strong>
      </div>
    })}
  </div>
}

function ImpossibleNote({ run }) {
  return <p><strong>Total {run.input.reduce((sum, value) => sum + value, 0)} cannot split across {run.input.length} machines,</strong> so the answer is -1 and the loop never starts.</p>
}

// Chooses the frame to draw: the step the walkthrough is on, otherwise the last frame of the scene.
function frameFor(run, sceneId, step) {
  if (step?.frame) return step.frame
  const frames = framesForScene(run, sceneId)
  return frames[frames.length - 1]
}

export default function LearningScenes({ scene, run, step }) {
  const id = scene.id
  const title = LEARNING_SCENES.find(item => item.id === id)?.title ?? scene.title
  const frames = framesForScene(run, id)

  if (!frames.length) return <p>This step does not run for the current input.</p>

  const frame = frameFor(run, id, step)
  const machines = run.input
  const n = machines.length
  const done = frame.phase === 'done'
  const impossible = run.result === -1

  return <section aria-label={title}>
    <p>{SCENE_TEXT[id]}</p>
    {id === 'start' && <MachineRow machines={machines} avg={null} current={-1} done={false} />}
    {id === 'divisible-check' && <p>Total <output>{frame.total}</output> divided by <output>{n}</output> machines: {frame.total % n === 0 ? `${frame.total / n} each, evenly.` : 'leaves a remainder, so the answer is -1.'}</p>}
    {id === 'target' && <>
      <MachineRow machines={machines} avg={frame.avg} current={-1} done={false} />
      <p>Target average: <output>{frame.avg}</output>. Prefix starts at <output>0</output>, ops at <output>0</output>.</p>
    </>}
    {id === 'machine-diff' && <>
      <MachineRow machines={machines} avg={frame.avg} current={frame.i} done={false} />
      <p>Machine M{frame.i} holds {machines[frame.i]}, so its difference is <output>{frame.diff}</output>.</p>
    </>}
    {id === 'prefix-flow' && <>
      <MachineRow machines={machines} avg={frame.avg} current={frame.i} done={false} />
      <BoundaryFlow balance={frame.balance} count={n} />
      <p>Running balance after M{frame.i}: <output>{frame.prefix}</output>.</p>
    </>}
    {id === 'ops-max' && <>
      <MachineRow machines={machines} avg={frame.avg} current={frame.i} done={false} />
      {frame.compare
        ? <p>|prefix| = <output>{frame.compare.left.value}</output>, diff = <output>{frame.compare.right.value}</output>, so ops is now <output>{frame.ops}</output>.</p>
        : <p>ops so far: <output>{frame.ops}</output>.</p>}
    </>}
    {id === 'result' && <>
      {impossible
        ? <ImpossibleNote run={run} />
        : <MachineRow machines={machines} avg={frame.avg} current={n} done />}
      <p>Answer: <output>{run.result}</output>.</p>
    </>}
  </section>
}
