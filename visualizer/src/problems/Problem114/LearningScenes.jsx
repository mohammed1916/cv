// Scenes for the guided story. Every picture is drawn from one frame of the same run the walkthrough uses.
import { buildTrace, parseInput, code } from './algorithm.js'

// Own sample tree, used only when the current input never reaches a step (for example, no node has a left child).
const SAMPLE_INPUT = '[5,3,8,1,4,null,9]'
let sampleCache = null
const sampleRun = () => {
  if (!sampleCache) sampleCache = buildTrace(parseInput(SAMPLE_INPUT))
  return sampleCache
}

// Each scene matches frames by phase and, where needed, by the pseudocode line the frame highlights.
const SCENES = {
  'task-tree': { phase: 'init', text: 'The tree is given in level order and rewritten in place. Node identities stay fixed, so only the left and right pointers change.' },
  'check-loop': { phase: 'check', line: 3, text: 'The loop runs while cur points at a real node. The cursor moves down the right chain, which grows as nodes are settled.' },
  'check-left': { phase: 'check', line: 4, text: 'If cur has a left child, that subtree must come after cur in preorder, so it has to move to the right side.' },
  'find-rightmost': { phase: 'visit', line: 5, text: 'The search starts at the left child and follows right pointers to the last node of the left subtree. That node is pre.' },
  'attach-right': { phase: 'update', line: 6, text: 'The old right subtree is hung from pre, so the whole left side comes before it.' },
  'move-left': { phase: 'update', line: 7, text: 'The left subtree is moved onto cur.right. Its nodes keep their own pointers.' },
  'clear-left': { phase: 'update', line: 8, text: 'Every left pointer must end as null, so cur.left is cleared once its subtree has moved.' },
  'advance-cursor': { phase: 'visit', line: 9, text: 'The cursor moves along the right chain to the next node, and that node is checked again.' },
  finish: { phase: 'done', line: 10, text: 'The loop has ended and every left pointer is null. Reading the right chain gives the values in preorder.' },
}

const matches = (spec, frame) => frame.phase === spec.phase && (spec.line === undefined || frame.activeLine === spec.line)
const codeText = line => code.find(item => item.line === line)?.text ?? ''
const show = value => (value === null || value === undefined ? 'null' : String(value))

export function getLearningSteps({ scene, run }) {
  const spec = SCENES[scene.id]
  if (!spec || !run) return []
  let frames = run.frames.filter(frame => matches(spec, frame))
  let sample = false
  if (!frames.length) {
    frames = sampleRun().frames.filter(frame => matches(spec, frame))
    sample = true
  }
  return frames.map(frame => ({
    title: scene.title,
    narration: sample ? `On the sample tree ${SAMPLE_INPUT}: ${frame.why}` : frame.why,
    frame,
    sample,
  }))
}

// Lays nodes out in order: x follows the in-order visit, y is the depth along the current pointers.
function layout(frame) {
  const pos = new Map()
  const seen = new Set()
  let column = 0
  const walk = (id, depth) => {
    if (id === null || id === undefined || seen.has(id)) return
    seen.add(id)
    const { left, right } = frame.links[id]
    walk(left, depth + 1)
    pos.set(id, { x: column++, y: depth })
    walk(right, depth + 1)
  }
  if (frame.values.length && frame.values[0] !== null) walk(0, 0)
  return pos
}

function TreeView({ frame }) {
  const pos = layout(frame)
  if (!pos.size) return <p><em>empty tree</em></p>
  const R = 16, GX = 44, GY = 56, PAD = 24
  const maxX = Math.max(...[...pos.values()].map(p => p.x))
  const maxY = Math.max(...[...pos.values()].map(p => p.y))
  const width = (maxX + 1) * GX + PAD * 2
  const height = (maxY + 1) * GY + PAD * 2
  const at = id => ({ cx: PAD + pos.get(id).x * GX + GX / 2, cy: PAD + pos.get(id).y * GY + GY / 2 })
  const edges = []
  for (const id of pos.keys()) {
    for (const side of ['left', 'right']) {
      const child = frame.links[id][side]
      if (child === null || !pos.has(child)) continue
      const hot = frame.changed && frame.changed.from === id && frame.changed.side === side && frame.changed.to !== null
      const a = at(id), b = at(child)
      edges.push(<line key={`${id}-${side}`} x1={a.cx} y1={a.cy} x2={b.cx} y2={b.cy}
        stroke={hot ? '#f59e0b' : 'var(--text-muted, #64748b)'} strokeWidth={hot ? 3 : 1.5}
        strokeDasharray={side === 'left' ? '5 4' : undefined} />)
    }
  }
  return <svg role="img" aria-label={`Tree pointers at this step, root ${frame.values[0]}`} width="100%" viewBox={`0 0 ${width} ${height}`} style={{ maxWidth: width, display: 'block', margin: '8px 0' }}>
    {edges}
    {[...pos.keys()].map(id => {
      const { cx, cy } = at(id)
      const isCur = frame.cur === id
      const isPre = frame.pre === id
      const settled = frame.settled.includes(id)
      const stroke = isCur ? '#f97316' : isPre ? '#0ea5e9' : 'var(--border, #94a3b8)'
      const fill = isCur ? '#ffedd5' : settled ? '#f0fdf4' : 'var(--surface, #fff)'
      return <g key={id}>
        <circle cx={cx} cy={cy} r={R} fill={fill} stroke={stroke} strokeWidth={isCur || isPre ? 3 : 1.5} strokeDasharray={isPre ? '4 3' : undefined} />
        <text x={cx} y={cy + 5} textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">{frame.values[id]}</text>
        {(isCur || isPre) && <text x={cx} y={cy - R - 4} textAnchor="middle" fontSize="11" fill={isCur ? '#9a3412' : '#0369a1'}>{isCur ? 'cur' : 'pre'}</text>}
      </g>
    })}
  </svg>
}

// The right chain built so far, in order. The cursor's node is highlighted.
function ChainView({ frame }) {
  if (!frame.chain.length) return <p><small>No nodes are on the right chain yet.</small></p>
  return <div aria-label="Right chain so far" style={{ display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap', margin: '8px 0' }}>
    <span>Right chain:</span>
    {frame.chain.map((id, index) => <span key={id} style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
      {index > 0 && <span aria-hidden="true">→</span>}
      <b style={{
        fontFamily: 'monospace', padding: '3px 8px', borderRadius: 4, border: '1px solid',
        borderColor: frame.cur === id ? '#f97316' : '#86efac',
        background: frame.cur === id ? '#ffedd5' : '#f0fdf4', color: frame.cur === id ? '#9a3412' : '#15803d',
      }}>{frame.values[id]}</b>
    </span>)}
  </div>
}

// The test the pseudocode line makes, with its operands and the verdict it reaches.
function Compare({ compare }) {
  if (!compare) return null
  return <p>
    Test: <output>{compare.left.label} = {show(compare.left.value)}</output> {compare.op} <output>{compare.right.label} = {show(compare.right.value)}</output>. {compare.verdict}
  </p>
}

export default function LearningScenes({ scene, beat }) {
  const spec = SCENES[scene.id]
  if (!spec) return <p>{scene.description || scene.title}</p>
  if (!beat?.frame) return <>
    <p>{spec.text}</p>
    <p>This step does not run for the current input.</p>
  </>
  const { frame, sample } = beat
  return <>
    <p>{spec.text}</p>
    {sample && <p><small>This input never reaches this step, so the picture uses the sample tree {SAMPLE_INPUT}.</small></p>}
    <p><small>Code line {frame.activeLine}: {codeText(frame.activeLine)}</small></p>
    <TreeView frame={frame} />
    <ChainView frame={frame} />
    <Compare compare={frame.compare} />
    <p>{frame.message}</p>
  </>
}
