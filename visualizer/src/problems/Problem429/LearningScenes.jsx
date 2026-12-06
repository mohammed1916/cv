// Scenes for the guided story. Every picture is drawn from the frames of the run the walkthrough uses.
// The tree is drawn by depth, and node ids follow the queue order that buildTrace uses.

const SCENE_TEXT = {
  'input-output': 'The input is a tree given as a level-order list, where each group of children is closed by null. The output is a list with one inner list per depth, from the root downward, and each inner list holds the values from left to right.',
  'expected-answer': 'The answer groups every node by its depth. Nodes at the same depth appear in the same inner list, in the order they appear left to right. An empty tree gives an empty list.',
  'intuition-layers': 'A queue of nodes waiting to be visited is enough. If each pass removes exactly the nodes that are queued at the start of the pass, a pass handles one whole depth. The children found in that pass wait in the queue for the next pass.',
  'impl-start': 'Start with the root in the queue and an empty result. The root is depth 0.',
  'impl-level': 'Read the size of the queue before removing anything. Those nodes are exactly one depth, and their children must wait for the next pass.',
  'impl-visit': 'Remove the front node from the queue and add its value to the current depth. The inner loop repeats this once for each node counted at the start of the pass.',
  'impl-enqueue': 'Append the children of the removed node to the back of the queue, in their order. They are handled after the current depth.',
  'impl-record': 'When the inner loop finishes, the whole depth has been visited. Append its values to the result, then check whether the queue still holds nodes.',
  'impl-done': 'The queue is empty, so every depth has been recorded and the result is complete.',
  'chosen-strategy': 'The queue method makes one pass over each node. Each node is queued once and removed once, so the time is O(n), and the space is the widest depth, O(w).',
}

const FRAME_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-level': frame => frame.phase === 'level',
  'impl-visit': frame => frame.phase === 'visit',
  'impl-enqueue': frame => frame.phase === 'enqueue',
  'impl-record': frame => frame.phase === 'record',
  'impl-done': frame => frame.phase === 'done',
}

// Assign the same ids the trace uses: nodes are numbered in the order they are queued.
function depthRows(tree) {
  if (!tree) return []
  const rows = []
  let id = 0
  let layer = [{ id: id++, val: tree.val, node: tree }]
  while (layer.length) {
    rows.push(layer)
    const next = []
    for (const entry of layer) {
      for (const child of entry.node.children) next.push({ id: id++, val: child.val, node: child })
    }
    layer = next
  }
  return rows
}

// Draws the tree by depth. A frame decides the colour of each node: finished depths, the depth being
// processed, the node just removed, and the nodes still waiting in the queue.
function TreeByDepth({ run, frame }) {
  const rows = depthRows(run.input)
  if (!rows.length) return <p><em>The tree is empty, so there are no depths.</em></p>
  const finished = frame?.result?.length ?? 0
  const queued = new Set((frame?.queue ?? []).map(entry => entry.id))
  const levelIds = new Set(frame?.levelIds ?? [])
  return <div aria-label="Tree by depth" style={{ margin: '8px 0' }}>
    {rows.map((row, depth) => <div key={depth} className="ll-row">
      <span className="ll-depth">depth {depth}</span>
      {row.map(entry => {
        const cls = ['ll-node',
          depth < finished ? 'll-node--done' : '',
          levelIds.has(entry.id) && depth >= finished ? 'll-node--level' : '',
          queued.has(entry.id) ? 'll-node--queued' : '',
          frame?.current === entry.id ? 'll-node--current' : ''].join(' ')
        return <span key={entry.id} className={cls}>{entry.val}</span>
      })}
    </div>)}
  </div>
}

function QueueChips({ queue }) {
  if (!queue?.length) return <small>queue is empty</small>
  return <div aria-label="Queue" style={{ display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap' }}>
    <span>Queue (front on the left):</span>
    {queue.map(entry => <span key={entry.id} className="ll-chip">{entry.val}</span>)}
  </div>
}

function ResultLevels({ result }) {
  if (!result?.length) return <small>no depths recorded yet</small>
  return <div aria-label="Result" style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
    <span>Result:</span>
    {result.map((level, index) => <span key={index} className="ll-chip">[{level.join(', ')}]</span>)}
  </div>
}

function Compare({ compare }) {
  if (!compare) return null
  return <p><small>{compare.left.label} {compare.left.value} {compare.op} {compare.right.label.toLowerCase()} {compare.right.value}. {compare.verdict}</small></p>
}

// One picture per frame of the chosen kind, so each step of the loop can be seen in order.
function FrameList({ run, filter }) {
  const frames = run.frames.filter(filter)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    <TreeByDepth run={run} frame={frame} />
    <QueueChips queue={frame.queue} />
    <ResultLevels result={frame.result} />
    <Compare compare={frame.compare} />
  </li>)}</ol>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = FRAME_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

function SceneBody({ scene, run }) {
  const id = scene.id
  const last = run.frames.at(-1)

  if (FRAME_FILTERS[id]) return <FrameList run={run} filter={FRAME_FILTERS[id]} />

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <TreeByDepth run={run} frame={last} />
    <ResultLevels result={run.result} />
  </>

  if (id === 'intuition-layers') {
    const recorded = run.frames.find(frame => frame.phase === 'record') ?? last
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <TreeByDepth run={run} frame={recorded} />
      <QueueChips queue={recorded.queue} />
    </>
  }

  if (id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ResultLevels result={run.result} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}

export default function LearningScenes({ scene, run }) {
  return <div className="ll-scene">
    <style>{STYLE}</style>
    <SceneBody scene={scene} run={run} />
  </div>
}

const STYLE = `
  .ll-row{display:flex;align-items:center;gap:8px;margin-bottom:6px;flex-wrap:wrap}
  .ll-depth{width:64px;font-size:11px;color:var(--text-muted)}
  .ll-node{display:inline-flex;align-items:center;justify-content:center;min-width:32px;height:32px;padding:0 6px;border-radius:999px;border:1px solid var(--border);background:var(--surface);color:var(--text);font-weight:700;font-family:monospace}
  .ll-node--done{background:#dcfce7;border-color:#86efac;color:#14532d}
  .ll-node--level{background:#bbf7d0;border-color:#16a34a}
  .ll-node--queued{border:2px solid #16a34a}
  .ll-node--current{box-shadow:0 0 0 3px #facc15}
  .ll-chip{padding:2px 8px;border:1px solid var(--border);border-radius:4px;font-family:monospace;font-size:12px}
`
