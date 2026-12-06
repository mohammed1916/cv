// Guided-story scenes for Problem 160. Every picture is drawn from the frames of the same run the walkthrough uses.
// Scene ids are the algorithm phase ids: start, compare, advance, done.

const SCENE_TITLES = {
  start: 'Heads',
  compare: 'Compare pointers',
  advance: 'Advance and switch',
  done: 'Return',
}

const NODE_STYLE = {
  base: { position: 'relative', display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 44, padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)' },
  shared: { border: '2px solid #14b8a6', background: '#ccfbf1', color: '#0f172a' },
  here: { outline: '2px solid #f59e0b', outlineOffset: 1 },
}

// One list drawn as a row of nodes. The node under the pointer gets a tag with the pointer name.
function ListStrip({ title, nodes, pointer, pointerName }) {
  return <section aria-label={title} style={{ margin: '8px 0' }}>
    <p style={{ margin: '0 0 6px', fontSize: 12, fontWeight: 700 }}>{title}</p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'flex-end', minHeight: 56 }}>
      {nodes.length === 0 && <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>empty list</span>}
      {nodes.map(node => {
        const here = pointer === node.label
        return <span key={node.label} style={{
          ...NODE_STYLE.base,
          ...(node.shared ? NODE_STYLE.shared : {}),
          ...(here ? NODE_STYLE.here : {}),
        }}>
          {here && <em style={{ position: 'absolute', top: -18, left: '50%', transform: 'translateX(-50%)', fontStyle: 'normal', fontSize: 11, fontWeight: 700, color: '#92400e', whiteSpace: 'nowrap' }}>{pointerName}</em>}
          <b style={{ fontSize: 14 }}>{node.value}</b>
          <small style={{ fontSize: 10, color: node.shared ? '#0f172a' : 'var(--text-muted)' }}>{node.label}</small>
        </span>
      })}
      <span style={{
        padding: '4px 6px', borderRadius: 6, fontFamily: 'monospace', fontSize: 12,
        border: pointer === 'null' ? '1px solid #f59e0b' : '1px dashed var(--border)',
        color: pointer === 'null' ? '#92400e' : 'var(--text-muted)', fontWeight: pointer === 'null' ? 700 : 400,
      }}>null</span>
    </div>
  </section>
}

// Both lists, with pa and pb placed on their nodes. The shared tail is marked so the meeting point is visible.
function PointerLists({ run, frame }) {
  const sharedCount = run.lists.a.filter(node => node.shared).length
  return <>
    <ListStrip title="List A" nodes={run.lists.a} pointer={frame.pa} pointerName="pa" />
    <ListStrip title="List B" nodes={run.lists.b} pointer={frame.pb} pointerName="pb" />
    <p style={{ fontSize: 12, color: 'var(--text-muted)', margin: '4px 0 0' }}>
      {sharedCount > 0
        ? `Teal nodes are one shared chain of ${sharedCount} node${sharedCount === 1 ? '' : 's'} that both lists reach.`
        : 'The lists share no nodes, so both pointers reach null together.'}
    </p>
  </>
}

// The comparison the loop condition makes: are pa and pb the same node object?
function CompareCard({ compare }) {
  return <section aria-label="Pointer comparison" style={{ margin: '8px 0', padding: '8px 10px', border: '1px solid var(--border)', borderRadius: 6 }}>
    <p style={{ margin: 0, fontFamily: 'monospace', fontSize: 14 }}>
      {compare.left.label} {compare.op} {compare.right.label}
      <span style={{ marginLeft: 8 }}>({compare.left.value} {compare.op} {compare.right.value})</span>
    </p>
    <p style={{ margin: '4px 0 0', fontSize: 12, color: 'var(--text-muted)' }}>{compare.verdict}</p>
  </section>
}

// Shows how far each pointer has walked so far. Equal totals mean both have covered the same distance.
function WalkCounters({ frame }) {
  return <p style={{ fontSize: 12, color: 'var(--text-muted)', margin: '6px 0 0' }}>
    pa has walked {frame.stepsA} node{frame.stepsA === 1 ? '' : 's'}; pb has walked {frame.stepsB}.
  </p>
}

function StartScene({ run }) {
  const frame = run.frames.find(item => item.phase === 'start')
  return <>
    <PointerLists run={run} frame={frame} />
    <WalkCounters frame={frame} />
  </>
}

function CompareScene({ run, frame }) {
  return <>
    <PointerLists run={run} frame={frame} />
    {frame.compare && <CompareCard compare={frame.compare} />}
    <WalkCounters frame={frame} />
  </>
}

function AdvanceScene({ run, frame }) {
  return <>
    <PointerLists run={run} frame={frame} />
    <WalkCounters frame={frame} />
  </>
}

function DoneScene({ run }) {
  const frame = run.frames.find(item => item.phase === 'done')
  return <>
    <PointerLists run={run} frame={frame} />
    <p style={{ margin: '8px 0 0' }}>
      Answer: <output>{run.result === 'null' ? 'null, the lists do not intersect' : `shared node ${run.result}`}</output>
    </p>
  </>
}

// Each scene shows the first frame of its phase in the run, except compare and advance, which repeat once per loop turn.
// getLearningSteps returns one step per matching frame so the walkthrough follows the loop turn by turn.
const PHASE_OF_SCENE = { start: 'start', compare: 'compare', advance: 'advance', done: 'done' }

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = PHASE_OF_SCENE[scene.id]
  if (!phase) return []
  return run.frames
    .filter(frame => frame.phase === phase)
    .map(frame => ({ title: SCENE_TITLES[scene.id] ?? scene.title, narration: frame.why, frame }))
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (id === 'start') return <StartScene run={run} />
  if (id === 'done') return <DoneScene run={run} />
  const frames = run.frames.filter(frame => frame.phase === PHASE_OF_SCENE[id])
  if (!frames.length) return <p>This step does not run for the current input.</p>
  const Scene = id === 'compare' ? CompareScene : AdvanceScene
  return <ol style={{ listStyle: 'none', padding: 0, margin: 0 }}>
    {frames.map((frame, index) => <li key={index}>
      <p style={{ margin: '0 0 4px' }}>{frame.message}</p>
      <Scene run={run} frame={frame} />
    </li>)}
  </ol>
}
