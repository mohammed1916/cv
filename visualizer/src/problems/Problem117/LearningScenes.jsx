// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.

const SCENE_TEXT = {
  'input-levels': 'The input lists the tree level by level, with null for a missing child. The picture groups the nodes into rows, one row per depth. Each row is a level that the next pointers must connect.',
  'queue-start': 'The queue starts with only the root. The queue is what lets us visit the tree one level at a time, because nodes leave it in the order they joined.',
  'level-batch': 'The number of nodes in the queue equals the number of nodes on the current level. Those nodes are exactly the batch we process before any child joins the queue.',
  'link-pointers': 'Each node takes the node that is now at the front of the queue as its neighbour, unless it is the last node of the batch. The last node points to null, because nothing on its level lies to its right.',
  'queue-children': 'After a node is linked, its children are added to the back of the queue. They wait behind the rest of the current level, so they are linked only in the next round.',
  'result': 'When the queue is empty, every level has been linked. The answer is the next pointer of each node, shown here by node value.',
}

const PHASE_OF_SCENE = {
  'queue-start': 'setup',
  'level-batch': 'level',
  'link-pointers': 'link',
  'queue-children': 'enqueue',
  'result': 'done',
}

const CELL_STYLE = {
  base: { minWidth: 34, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  plain: { background: 'var(--surface)', color: 'var(--text)' },
  queued: { background: 'var(--surface)', color: 'var(--text)', borderStyle: 'dashed' },
  current: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  done: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.6 },
}

// One row per depth. The node being linked is filled; nodes waiting in the queue have dashed borders.
function LevelRows({ run, snap }) {
  const queued = new Set(snap?.queue ?? [])
  return <div aria-label="Tree levels" style={{ display: 'flex', flexDirection: 'column', gap: 6, margin: '8px 0' }}>
    {run.input.levels.map((ids, depth) => <div key={depth} style={{ display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap' }}>
      <span style={{ minWidth: 70 }}>Level {depth}</span>
      {ids.map(id => {
        const node = run.input.nodes[id]
        const state = snap?.current === id ? 'current' : queued.has(id) ? 'queued' : snap && node.depth < (snap.depth ?? 0) ? 'done' : 'plain'
        return <span key={id} style={{ ...CELL_STYLE.base, ...CELL_STYLE[state] }}>
          <span>{node.value}</span>
          {queued.has(id) && <small style={{ fontSize: '0.7em' }}>queued</small>}
        </span>
      })}
    </div>)}
  </div>
}

// The queue drawn front to back, so the front (next to be linked) is on the left.
function QueueChips({ run, ids }) {
  if (!ids?.length) return <small>queue is empty</small>
  return <div aria-label="Queue" style={{ display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap' }}>
    <span>Queue (front on left):</span>
    {ids.map((id, index) => <span key={index} className="guided-learning__piece" style={{ fontFamily: 'monospace' }}>{run.input.nodes[id].value}</span>)}
  </div>
}

function Pointers({ run, next }) {
  const entries = Object.entries(next ?? {})
  if (!entries.length) return <small>no next pointers set yet</small>
  return <ul aria-label="Next pointers" style={{ margin: '4px 0' }}>
    {entries.map(([from, to]) => <li key={from} style={{ fontFamily: 'monospace' }}>
      {run.input.nodes[from].value} -&gt; {to === null ? 'null' : run.input.nodes[to].value}
    </li>)}
  </ul>
}

// Shows the frame's comparison, such as position on the level against the level size.
function Compare({ compare }) {
  if (!compare) return null
  return <p>
    {compare.left.label} {compare.left.value} {compare.op} {compare.right.label.toLowerCase()} {compare.right.value}. {compare.verdict}
  </p>
}

function FrameList({ run, frames }) {
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    <LevelRows run={run} snap={frame.snapshot} />
    <QueueChips run={run} ids={frame.snapshot.queue} />
    {frame.phase === 'link' && <Pointers run={run} next={frame.snapshot.next} />}
    {frame.phase === 'link' && <Compare compare={frame.compare} />}
  </li>)}</ol>
}

function ResultRow({ run, frame }) {
  const values = frame?.snapshot.result ?? run.result
  return <ol aria-label="Final next values">
    {run.input.nodes.map((node, index) => <li key={node.id} style={{ fontFamily: 'monospace' }}>
      node {node.value} (position {index}): next = {values[index] === null || values[index] === undefined ? 'null' : values[index]}
    </li>)}
  </ol>
}

// Narration for one scene. Link and level frames each get their own step, so the picture follows the code line by line.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = PHASE_OF_SCENE[scene.id]
  if (phase) {
    return run.frames.filter(frame => frame.phase === phase).map(frame => ({
      title: scene.title,
      narration: `${SCENE_TEXT[scene.id]} ${frame.message}`,
      frame,
    }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (!run) return <p>{SCENE_TEXT[id] ?? scene.title}</p>

  if (id === 'input-levels') return <>
    <p>{SCENE_TEXT[id]}</p>
    <LevelRows run={run} snap={null} />
  </>

  if (PHASE_OF_SCENE[id]) {
    const frames = run.frames.filter(frame => frame.phase === PHASE_OF_SCENE[id])
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <FrameList run={run} frames={frames} />
    </>
  }

  if (id === 'result') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ResultRow run={run} frame={run.frames.find(frame => frame.phase === 'done')} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
