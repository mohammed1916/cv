// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Scene ids match the phases in index.jsx, so each scene shows the frames that run one line group of code.

// Original narration for each scene. Each beat adds the frame's own message after this text.
export const SCENE_TEXT = {
  'input-output': 'The input is a level-order array that describes a binary tree. The output is true when every node has two subtrees whose heights differ by at most one, and false otherwise. The tree below comes from the same run the walkthrough uses.',
  'recurse-left': 'Each node first asks its left child for a height. A missing child counts as height 0. The left answer decides whether the right side still needs to be measured.',
  'recurse-right': 'With a usable left height, the right subtree is measured next. Its height is needed for the comparison at this node.',
  'propagate': 'If a child already returned -1, that failure is passed upward at once. No new height comparison happens at this node, and the right side is skipped when the left side failed.',
  'compare': 'The two child heights are subtracted and the gap is checked against the limit of 1. This comparison is the only place where balance is judged.',
  'unbalanced': 'A gap above 1 makes this node the first point of failure. It returns -1, and each ancestor stops early because it sees that -1.',
  'balanced': 'A gap of at most 1 means this node is balanced. It returns its own height, one plus the taller child, so its parent can make its own check.',
  'done': 'When the root returns a height instead of -1, every subtree passed. If the root returned -1, at least one node broke the rule.',
}

const PHASE_SCENES = Object.keys(SCENE_TEXT).filter(id => id !== 'input-output')

// Walks the frames of one scene. Each beat carries the frame it draws, so the picture changes with the narration.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const text = SCENE_TEXT[scene.id]
  if (!text) return []
  if (scene.id === 'input-output') return [{ title: scene.title, narration: text, frame: run.frames[0] }]
  if (!PHASE_SCENES.includes(scene.id)) return []
  return run.frames
    .filter(frame => frame.phase === scene.id)
    .map(frame => ({ title: scene.title, narration: `${text} ${frame.message}`, frame }))
}

// Draws the tree as it stands in one frame: heights known so far, the node being handled, and any node that returned -1.
function TreeSnapshot({ frame }) {
  const { positions, edges, allNodes: nodes, unbalancedIds, heights, activeId } = frame
  const points = [...positions.values()]
  const width = Math.max(320, ...points.map(p => p.x + 40))
  const height = Math.max(200, ...points.map(p => p.y + 40))
  const radius = 18
  return <svg role="img" aria-label="Tree heights at this step" width={width} height={height} style={{ maxWidth: '100%', display: 'block', margin: '8px 0' }}>
    {edges.map(({ fromId, toId }) => {
      const from = positions.get(fromId), to = positions.get(toId)
      return <line key={`${fromId}-${toId}`} x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke="var(--border)" strokeWidth={2} />
    })}
    {nodes.map(node => {
      const p = positions.get(node.id)
      const failed = unbalancedIds.has(node.id)
      const active = node.id === activeId
      const known = heights.get(node.id)
      const label = failed ? '-1' : known !== undefined ? String(known) : '?'
      const fill = failed ? '#dc2626' : active ? 'var(--primary)' : 'var(--surface)'
      const ink = failed || active ? '#fff' : 'var(--text)'
      return <g key={node.id}>
        <circle cx={p.x} cy={p.y} r={radius} fill={fill} stroke={active ? 'var(--primary)' : 'var(--border)'} strokeWidth={active ? 3 : 1} />
        <text x={p.x} y={p.y - 2} textAnchor="middle" fontSize="12" fontWeight={700} fill={ink}>{node.val}</text>
        <text x={p.x} y={p.y + 11} textAnchor="middle" fontSize="10" fill={ink}>{label}</text>
      </g>
    })}
  </svg>
}

// Shows the two child heights and the allowed gap, only when the frame compares them.
function CompareBox({ frame }) {
  if (!frame.compare) return null
  const { left, right, verdict } = frame.compare
  return <p aria-label="Balance check">
    Height difference <output>{left.value}</output> compared with the allowed <output>{right.value}</output>. {verdict}
  </p>
}

export default function LearningScenes({ scene, run, beat }) {
  const text = SCENE_TEXT[scene.id] ?? scene.description ?? scene.title

  if (!run || !run.frames?.length) return <p>{text}</p>

  if (scene.id === 'input-output') return <>
    <p>{text}</p>
    <TreeSnapshot frame={run.frames[0]} />
    <p>Result for the current input: <output>{run.result ? 'true' : 'false'}</output></p>
  </>

  const frames = beat?.frame ? [beat.frame] : run.frames.filter(frame => frame.phase === scene.id)
  if (!frames.length) return <>
    <p>{text}</p>
    <p>This step does not run for the current input.</p>
  </>

  return <>
    <p>{text}</p>
    <ol style={{ paddingLeft: 0, listStyle: 'none' }}>
      {frames.map((frame, index) => <li key={index}>
        <p>{frame.message}</p>
        <TreeSnapshot frame={frame} />
        <CompareBox frame={frame} />
        <small>{frame.why}</small>
      </li>)}
    </ol>
  </>
}
