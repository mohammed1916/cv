// Scenes for the guided story. Every picture is drawn from the same run frames the walkthrough uses.
// The frames come from buildTrace in algorithm.js: copy, midpoint choice, node creation, interval split, return.

const CELL = 36
const LEVEL = 50

const SCENE_BY_ID = {
  'read-input': {
    text: 'The sorted list is read in order. Its values are the only input, and the tree shape is decided from them.',
    match: frame => frame.phase === 'init',
  },
  'copy-values': {
    text: 'Each list node is copied into an array in order. Index access to the array is what lets us find any middle value directly.',
    match: frame => frame.phase === 'visit' && frame.cursor !== undefined,
  },
  'choose-midpoint': {
    text: 'For the current range [lo, hi) we take the lower middle index. The left and right sides then differ by at most one value.',
    match: frame => frame.phase === 'compare',
  },
  'create-node': {
    text: 'The middle value becomes a tree node. It is attached to its parent, or it is the root when there is no parent yet.',
    match: frame => frame.phase === 'update',
  },
  'split-interval': {
    text: 'The range is split around the middle. Values before the middle form the left interval and values after it form the right interval.',
    match: frame => frame.phase === 'visit' && frame.cursor === undefined,
  },
  'empty-range': {
    text: 'An empty range has no values, so the recursion stops and no child is attached.',
    match: frame => frame.phase === 'return' && frame.mid === undefined,
  },
  'complete-subtree': {
    text: 'Both children of this node are finished, so the subtree is complete and its parent can attach it.',
    match: frame => frame.phase === 'return' && frame.mid !== undefined,
  },
  'result': {
    text: 'Every range has been built. Reading the tree in order gives back the sorted input, and each subtree is balanced.',
    match: frame => frame.phase === 'done',
  },
}

// Returns one or more narration beats per scene, each tied to the frame it describes.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const spec = SCENE_BY_ID[scene.id]
  if (!spec) return []
  return run.frames.filter(spec.match).map(frame => ({
    title: scene.title,
    narration: [frame.message, frame.why].filter(Boolean).join(' '),
    frame,
  }))
}

// The array of values. A cell can be hidden (not yet copied, or outside the current range),
// inside the current range, or the active middle index.
function ValueRow({ values, lo, hi, mid, copied, cursor }) {
  return <div aria-label="Values" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {values.map((value, i) => {
      const notCopied = copied !== undefined && i >= copied
      const outside = lo !== undefined && hi !== undefined && (i < lo || i >= hi)
      const active = i === mid || i === cursor
      const background = active ? 'var(--primary)' : outside || notCopied ? 'var(--surface)' : 'var(--surface-2, var(--surface))'
      const color = active ? 'var(--on-primary, #fff)' : 'var(--text)'
      return <span key={i} style={{
        minWidth: 34, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
        border: '1px solid var(--border)', background, color, opacity: notCopied || outside ? 0.4 : 1,
        fontWeight: active ? 700 : 400,
      }}>
        <span style={{ display: 'block', fontSize: '0.7em' }}>#{i}</span>
        {notCopied ? '?' : value}
      </span>
    })}
  </div>
}

// The tree as far as it has been built at this frame. Nodes sit in in-order position (their index
// in the sorted values) and rows follow their depth, so the drawing shows the real structure.
function TreeSoFar({ run, frame }) {
  const nodes = run.story.nodes.filter(node => node.createdAt <= frame.index)
  if (!nodes.length) return <p><em>No node has been created yet.</em></p>
  const byId = new Map(nodes.map(node => [node.id, node]))
  const width = run.input.length * CELL + CELL
  const depth = Math.max(...nodes.map(node => node.depth))
  const height = (depth + 1) * LEVEL + 12
  const x = node => node.id * CELL + CELL / 2
  const y = node => node.depth * LEVEL + 20
  return <svg role="img" aria-label="Tree built so far" width={width} height={height} style={{ maxWidth: '100%', margin: '8px 0' }}>
    {nodes.filter(node => node.parent !== null && byId.has(node.parent)).map(node => {
      const parent = byId.get(node.parent)
      return <line key={`e${node.id}`} x1={x(parent)} y1={y(parent)} x2={x(node)} y2={y(node)} stroke="var(--border)" strokeWidth={2} />
    })}
    {nodes.map(node => {
      const active = node.id === frame.mid
      return <g key={node.id}>
        <circle cx={x(node)} cy={y(node)} r={15} fill={active ? 'var(--primary)' : 'var(--surface)'} stroke="var(--border)" />
        <text x={x(node)} y={y(node) + 4} textAnchor="middle" fontSize={12} fontFamily="monospace" fill={active ? 'var(--on-primary, #fff)' : 'var(--text)'}>{node.val}</text>
      </g>
    })}
  </svg>
}

function Picture({ id, run, frame }) {
  const values = run.input
  if (id === 'read-input') return <ValueRow values={values} />
  if (id === 'copy-values') return <ValueRow values={values} copied={frame.copied} cursor={frame.cursor} />

  const lo = frame.lo
  const hi = frame.hi
  const mid = frame.mid
  return <>
    <ValueRow values={values} lo={lo} hi={hi} mid={mid} />
    {id === 'choose-midpoint' && frame.compare && <p>
      Left has <output>{frame.compare.left.value}</output> values and right has <output>{frame.compare.right.value}</output>.
      {' '}{frame.compare.verdict}
    </p>}
    {id === 'choose-midpoint' && <p><code>mid = {lo} + floor(({hi} - {lo} - 1) / 2) = {mid}</code></p>}
    {id === 'empty-range' && <p><code>lo = {lo}, hi = {hi}, so the range is empty.</code></p>}
    <TreeSoFar run={run} frame={frame} />
    {id === 'result' && <p>Reading the tree in order gives <output>{values.join(', ')}</output>, the same as the input.</p>}
  </>
}

export default function LearningScenes({ scene, run, beat }) {
  const spec = SCENE_BY_ID[scene.id]
  const frame = beat?.frame
  return <>
    <p>{spec?.text ?? scene.description}</p>
    {run && frame && <Picture id={scene.id} run={run} frame={frame} />}
  </>
}
