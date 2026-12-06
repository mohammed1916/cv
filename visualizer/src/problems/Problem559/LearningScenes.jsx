// Guided-story scenes for Problem 559. Every beat is one trace frame from algorithm.js, so the
// picture always matches the code line being narrated. The tree, the active node, the child being
// visited, the depths already returned and the call stack are all read from that single frame.
const WIDTH = 420
const HEIGHT = 300
const PHASE_IDS = ['check', 'loop', 'recurse', 'compare', 'return', 'done']

const TITLES = {
  check: 'Check the node',
  loop: 'Visit the children',
  recurse: 'Recurse into a child',
  compare: 'Keep the best child depth',
  return: 'Return one more than the best',
  done: 'Maximum depth found',
}

function nodeValue(run, id) {
  return id === null || id === undefined ? 'none' : run.nodes[id]?.val
}

// Narration is written from the frame's own fields, so it never drifts from the trace.
function narrate(run, frame) {
  const value = nodeValue(run, frame.node)
  switch (frame.phase) {
    case 'check': return `Node ${value} exists, so it is one level deep. Its depth is at least 1 before any child is considered.`
    case 'loop': return run.nodes[frame.node]?.children.length
      ? `Node ${value} has ${run.nodes[frame.node].children.length} child(ren). The best depth starts at 0 and the loop walks through them.`
      : `Node ${value} has no children, so the loop is skipped and the best depth stays 0.`
    case 'recurse': return `Descend into child ${nodeValue(run, frame.child)}. Its subtree decides how deep this branch goes.`
    case 'compare': return `The child returned ${frame.childDepth}. The best so far becomes ${frame.best}.`
    case 'return': return `Every child is done, so node ${value} returns 1 + ${frame.best} = ${frame.depth}.`
    case 'done': return `The root call returned ${frame.depth}, the number of nodes on the longest root-to-leaf path.`
    default: return frame.message ?? ''
  }
}

// Each scene shows the frames of one phase. A scene with an unknown id shows every frame.
export function getLearningSteps({ scene, run }) {
  if (!run?.frames?.length) return []
  const onlyPhase = PHASE_IDS.includes(scene?.id) ? scene.id : null
  const frames = onlyPhase ? run.frames.filter(frame => frame.phase === onlyPhase) : run.frames
  return frames.map(frame => ({
    title: scene?.title ?? TITLES[frame.phase] ?? 'Step',
    narration: narrate(run, frame),
    frame,
  }))
}

function layout(nodes) {
  const positions = new Map()
  const levels = new Map()
  for (const node of nodes) {
    if (!levels.has(node.depth)) levels.set(node.depth, [])
    levels.get(node.depth).push(node)
  }
  const maxDepth = Math.max(1, ...levels.keys())
  for (const [depth, row] of levels) {
    row.forEach((node, index) => {
      const x = row.length === 1 ? WIDTH / 2 : 30 + (index * (WIDTH - 60)) / (row.length - 1)
      const y = 26 + ((depth - 1) * (HEIGHT - 60)) / Math.max(1, maxDepth - 1)
      positions.set(node.id, { x, y })
    })
  }
  return positions
}

export default function LearningScenes({ scene, beat, run: sceneRun }) {
  const run = beat?.run ?? sceneRun
  if (!run?.frames?.length) return <p>Enter valid input to see this scene.</p>
  const frame = beat?.frame ?? beat?.step ?? run.frames.at(-1)
  const narration = narrate(run, frame)
  if (run.nodes.length === 0) {
    return <p role="status">Empty tree: the depth is 0 and no recursion happens.</p>
  }
  const positions = layout(run.nodes)
  const returned = new Map(frame.returned ?? [])
  const calls = frame.calls ?? []
  return <div className="ls559">
    <svg role="img" aria-label="N-ary tree at this step" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="ls559-svg">
      {run.nodes.flatMap(node => node.children.map(childId => {
        const from = positions.get(node.id)
        const to = positions.get(childId)
        return <line key={`${node.id}-${childId}`} x1={from.x} y1={from.y} x2={to.x} y2={to.y} className="ls559-edge" />
      }))}
      {run.nodes.map(node => {
        const pos = positions.get(node.id)
        const state = node.id === frame.node ? 'ls559-active'
          : node.id === frame.child ? 'ls559-child'
          : returned.has(node.id) ? 'ls559-done' : ''
        return <g key={node.id} className={`ls559-node ${state}`}>
          <circle cx={pos.x} cy={pos.y} r="18" />
          <text x={pos.x} y={pos.y + 5} textAnchor="middle">{node.val}</text>
          {returned.has(node.id) && <text x={pos.x} y={pos.y + 36} textAnchor="middle" className="ls559-depth">d={returned.get(node.id)}</text>}
        </g>
      })}
    </svg>
    <div className="ls559-grid">
      <section aria-label="Call stack">
        <h4>Call stack</h4>
        {calls.length === 0 ? <span className="ls559-empty">no active calls</span>
          : <ol className="ls559-stack">{calls.map((value, index) => <li key={index}>maxDepth({value})</li>)}</ol>}
      </section>
      <section aria-label="Best depth">
        <h4>{frame.phase === 'done' ? 'Maximum depth' : 'Best child depth'}</h4>
        {frame.phase === 'done' || frame.phase === 'return'
          ? <div className="ls559-result">{frame.depth}</div>
          : <div className="ls559-result">{frame.best ?? '-'}</div>}
      </section>
    </div>
    {frame.compare && <p role="status">Compare {frame.compare.left.value} with {frame.compare.right.value}: {frame.compare.right.label.toLowerCase()} is kept.</p>}
    <p role="status">{narration}</p>
    <style>{`
      .ls559{display:flex;flex-direction:column;gap:12px}
      .ls559 h4{margin:0 0 6px;font-size:12px}
      .ls559-svg{width:100%;max-width:${WIDTH}px;height:auto;border:1px solid var(--border);border-radius:6px;background:var(--surface)}
      .ls559-edge{stroke:var(--text-muted);stroke-width:2}
      .ls559-node circle{fill:var(--surface2);stroke:var(--text-muted);stroke-width:2}
      .ls559-node text{fill:var(--text);font-size:13px;font-weight:700;font-family:monospace}
      .ls559-child circle{fill:#38bdf8;stroke:#38bdf8}
      .ls559-active circle{fill:#22c55e;stroke:#22c55e}
      .ls559-done circle{fill:#a78bfa;stroke:#a78bfa}
      .ls559-child text,.ls559-active text,.ls559-done text{fill:#111827}
      .ls559-depth{fill:#7e56f8!important;font-size:11px!important}
      .ls559-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
      .ls559-stack{margin:0;padding-left:18px;font-family:monospace;font-size:12px}
      .ls559-result{font-size:22px;font-weight:700;font-family:monospace;color:#15803d}
      .ls559-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
