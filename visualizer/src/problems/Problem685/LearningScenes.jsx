// Scenes for the guided story of Problem 685. Every picture is drawn from buildTrace frames: the edge list,
// the directed graph with the current edge and the two-parent candidates, and the union-find roots.
// Examples here are authored for this site.
import { buildTrace } from './algorithm.js'

// Authored examples, one per case the algorithm must tell apart.
const EXAMPLES = {
  twoParents: { input: [[1, 2], [1, 3], [3, 4], [2, 4]], label: 'Node 4 gets two parents, but no cycle forms. The later parent edge 2 → 4 is removed.' },
  pureCycle: { input: [[2, 3], [3, 1], [1, 2], [2, 4]], label: 'Every node has one parent, but 2 → 3 → 1 → 2 is a loop with no root. The edge that closes the loop goes.' },
  earlierGoes: { input: [[3, 2], [2, 4], [4, 3], [1, 3]], label: 'Node 3 has parents 4 and 1. With 1 → 3 set aside, a cycle still forms, so the earlier parent edge 4 → 3 must go.' },
  laterGoes: { input: [[1, 3], [3, 4], [4, 2], [2, 3]], label: 'Node 3 has parents 1 and 2. With 2 → 3 set aside, no cycle remains, so the later parent edge 2 → 3 is the one that closed the loop.' },
}
const traceOf = key => buildTrace(EXAMPLES[key].input)

// Implementation scenes: each maps to one frame phase, and the text names the line that produced it.
const FRAME_SCENES = {
  'impl-start': { phase: 'start', text: 'The parent table starts empty, and every node is its own union-find set.' },
  'impl-two-parents': { phase: 'twoParents', text: 'The first pass records each node\'s parent. When a node already has one, both of its incoming edges become candidates.' },
  'impl-skip': { phase: 'skip', text: 'The second pass leaves the later candidate out, so we can test whether the graph is fine without it.' },
  'impl-union': { phase: 'union', text: 'Different roots mean the edge links two separate groups, so it is joined without forming a loop.' },
  'impl-cycle': { phase: 'cycle', text: 'Matching roots mean this edge connects two nodes that are already linked, so it closes a loop.' },
  'impl-done': { phase: 'done', text: 'The pass ends and the chosen edge is returned.' },
}
const FALLBACK_KEY = { start: 'earlierGoes', twoParents: 'earlierGoes', skip: 'laterGoes', union: 'earlierGoes', cycle: 'earlierGoes', done: 'earlierGoes' }

// Concept scenes: an authored example and which of its frames to show.
const EXAMPLE_SCENES = {
  'rule-rooted-tree': { key: 'twoParents', pick: 'done', text: 'A rooted tree has exactly one node with no parent, every other node has exactly one parent, and there are no loops. One extra edge breaks this, and we must remove one edge to restore it. If several edges work, the one that appears last in the list is chosen.' },
  'edge-two-parents': { key: 'twoParents', pick: 'twoParents', text: EXAMPLES.twoParents.label },
  'edge-pure-cycle': { key: 'pureCycle', pick: 'cycle', text: EXAMPLES.pureCycle.label },
  'edge-both': { key: 'earlierGoes', pick: 'cycle', text: EXAMPLES.earlierGoes.label },
  'edge-later-closes-cycle': { key: 'laterGoes', pick: 'done', text: EXAMPLES.laterGoes.label },
  'intuition-two-parents': { key: 'earlierGoes', pick: 'twoParents', text: 'If a node has two parents, the answer must be one of those two edges, because removing anything else leaves that node with two parents.' },
  'intuition-cycle': { key: 'pureCycle', pick: 'cycle', text: 'A loop has no entry point, so one of its edges must go. Union-find spots the loop when an edge joins two nodes that already share a root.' },
  'intuition-skip-later': { key: 'laterGoes', pick: 'skip', text: 'Set the later candidate aside and build the rest. If everything else forms a tree, the later edge was the problem. If a loop still appears, the earlier candidate is in it and must go.' },
  'alt-try-each-removal': { key: 'earlierGoes', pick: 'done', text: 'A direct approach removes each edge in turn, from the last one backward, and checks whether a rooted tree remains. Each check walks the whole graph, so it takes about n × n work.' },
  'alt-union-find-two-pass': { key: 'earlierGoes', pick: 'cycle', text: 'Two passes are enough instead: one to find a node with two parents, and one union-find pass over the other edges. Each edge is handled a constant number of times.' },
  'chosen-strategy': { key: 'earlierGoes', pick: 'done', text: 'We use the two-pass method: find the two-parent candidates, skip the later one, join the rest with union-find, and let any remaining loop decide which edge goes.' },
}

function framesFor(run, phase) {
  const own = run?.frames?.filter(frame => frame.phase === phase) ?? []
  if (own.length) return { frames: own, input: run.input, borrowed: false }
  const sample = traceOf(FALLBACK_KEY[phase])
  return { frames: sample.frames.filter(frame => frame.phase === phase), input: sample.input, borrowed: true }
}

const edgeText = edge => `${edge[0]} → ${edge[1]}`

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const id = scene.id
  const spec = FRAME_SCENES[id]
  if (spec) {
    const { frames, input, borrowed } = framesFor(run, spec.phase)
    const note = borrowed ? ' The current input never reaches this step, so an authored sample shows it.' : ''
    return frames.map(frame => ({ title: scene.title, narration: `${spec.text} ${frame.message}${note}`, frame, input }))
  }
  if (id === 'input-output') {
    const frame = run.frames[0]
    return [{ title: scene.title, narration: `The input is a list of ${run.input.length} directed edges over nodes 1 to ${run.input.length}. It was a rooted tree before one extra edge was added. The output is the single edge to remove.`, frame, input: run.input }]
  }
  if (id === 'expected-answer') {
    const frame = run.frames.at(-1)
    return [{ title: scene.title, narration: `For the current input, removing ${edgeText(run.result)} leaves a rooted tree.`, frame, input: run.input }]
  }
  const example = EXAMPLE_SCENES[id]
  if (example) {
    const trace = traceOf(example.key)
    const frame = trace.frames.find(item => item.phase === example.pick) ?? trace.frames.at(-1)
    return [{ title: scene.title, narration: example.text, frame, input: trace.input, exampleKey: example.key }]
  }
  // Unknown scene id that names a phase: fall back to that phase's frames.
  const phase = Object.values(FRAME_SCENES).find(item => id.toLowerCase().includes(item.phase.toLowerCase()))?.phase
  if (phase) {
    const { frames, input } = framesFor(run, phase)
    return frames.map(frame => ({ title: scene.title, narration: frame.message, frame, input }))
  }
  return []
}

// Edge roles for one frame: the current edge, the two candidates, the skipped edge, the closing edge, the answer.
function edgeRole(edge, index, frame) {
  const same = (a, b) => a && b && a[0] === b[0] && a[1] === b[1]
  if (frame.result && same(edge, frame.result) && frame.phase === 'done') return 'answer'
  if (frame.edgeIndex === index) return frame.phase === 'cycle' ? 'closing' : frame.phase === 'skip' ? 'skipped' : 'current'
  if (frame.candidates && frame.candidates.some(candidate => same(candidate, edge))) return 'candidate'
  return 'plain'
}
const ROLE_COLOR = { answer: 'var(--danger, #dc2626)', closing: 'var(--danger, #dc2626)', skipped: 'var(--muted, #94a3b8)', current: 'var(--primary, #0891b2)', candidate: 'var(--warning, #d97706)', plain: 'var(--text, #334155)' }
const ROLE_NAME = { answer: 'remove', closing: 'closes loop', skipped: 'set aside', current: 'current', candidate: 'candidate', plain: '' }

function EdgeList({ input, frame }) {
  return <ol aria-label="Edges in input order" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, listStyle: 'none', padding: 0, margin: 0 }}>
    {input.map((edge, index) => {
      const role = edgeRole(edge, index, frame)
      return <li key={index} style={{ fontFamily: 'monospace', padding: '3px 8px', borderRadius: 6, border: `2px solid ${ROLE_COLOR[role]}`, color: 'var(--text)', background: role === 'plain' ? 'var(--surface)' : 'var(--surface2)', textDecoration: role === 'skipped' ? 'line-through' : 'none' }}>
        {index + 1}. {edgeText(edge)}{ROLE_NAME[role] && <small style={{ marginLeft: 4 }}>({ROLE_NAME[role]})</small>}
      </li>
    })}
  </ol>
}

// Nodes on a circle, arrows for every edge, coloured by their role in this frame.
function GraphView({ input, frame }) {
  const n = input.length
  const size = 240, center = size / 2, radius = 90, nodeR = 14
  const at = v => {
    const angle = (2 * Math.PI * (v - 1)) / n - Math.PI / 2
    return [center + radius * Math.cos(angle), center + radius * Math.sin(angle)]
  }
  return <svg role="img" aria-label="Directed graph" viewBox={`0 0 ${size} ${size}`} style={{ width: '100%', maxWidth: 280 }}>
    <defs>
      {Object.entries(ROLE_COLOR).map(([role, color]) => <marker key={role} id={`p685-${role}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill={color} /></marker>)}
    </defs>
    {input.map((edge, index) => {
      const role = edgeRole(edge, index, frame)
      const [x1, y1] = at(edge[0]), [x2, y2] = at(edge[1])
      const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1
      // Bend slightly so opposite edges between the same pair stay apart.
      const mx = (x1 + x2) / 2 - (dy / len) * 12, my = (y1 + y2) / 2 + (dx / len) * 12
      const sx = x1 + (dx / len) * nodeR, sy = y1 + (dy / len) * nodeR
      const ex = x2 - (dx / len) * (nodeR + 2), ey = y2 - (dy / len) * (nodeR + 2)
      return <path key={index} d={`M${sx},${sy} Q${mx},${my} ${ex},${ey}`} fill="none" stroke={ROLE_COLOR[role]} strokeWidth={role === 'plain' ? 1.5 : 3} strokeDasharray={role === 'skipped' ? '4 3' : undefined} markerEnd={`url(#p685-${role})`} />
    })}
    {Array.from({ length: n }, (_, i) => i + 1).map(v => {
      const [x, y] = at(v)
      const touched = frame.edge && (frame.edge[0] === v || frame.edge[1] === v)
      return <g key={v}>
        <circle cx={x} cy={y} r={nodeR} fill={touched ? 'var(--primary, #0891b2)' : 'var(--surface, #fff)'} stroke="var(--border, #94a3b8)" />
        <text x={x} y={y + 4} textAnchor="middle" fontSize="12" fill={touched ? 'var(--on-primary, #fff)' : 'var(--text, #0f172a)'}>{v}</text>
      </g>
    })}
  </svg>
}

// The union-find root of every node after this frame.
function RootRow({ frame }) {
  return <div aria-label="Union-find roots" style={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center' }}>
    {frame.dsu.map((root, i) => <span key={i} style={{ fontFamily: 'monospace', padding: '2px 6px', borderRadius: 6, border: '1px solid var(--border)', color: 'var(--text)', fontWeight: root === i + 1 ? 700 : 400 }}>
      {i + 1}<small> root {root}</small>
    </span>)}
  </div>
}

// For the try-each-removal alternative: which single removals leave a rooted tree.
function isRootedTree(n, edges) {
  const parents = Array(n + 1).fill(0)
  for (const [, v] of edges) parents[v]++
  if (parents.slice(1).some(p => p > 1)) return false
  const roots = []
  for (let v = 1; v <= n; v++) if (parents[v] === 0) roots.push(v)
  if (roots.length !== 1) return false
  const children = Array.from({ length: n + 1 }, () => [])
  for (const [u, v] of edges) children[u].push(v)
  const seen = new Set(), stack = [roots[0]]
  while (stack.length) { const x = stack.pop(); if (seen.has(x)) return false; seen.add(x); stack.push(...children[x]) }
  return seen.size === n
}

function RemovalTable({ input }) {
  return <table aria-label="Remove one edge and check">
    <thead><tr><th>Remove</th><th>Rooted tree remains?</th></tr></thead>
    <tbody>{input.map((edge, index) => <tr key={index}>
      <td style={{ fontFamily: 'monospace' }}>{edgeText(edge)}</td>
      <td>{isRootedTree(input.length, input.filter((_, j) => j !== index)) ? 'yes' : 'no'}</td>
    </tr>)}</tbody>
  </table>
}

function FrameCard({ input, frame }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <EdgeList input={input} frame={frame} />
    <GraphView input={input} frame={frame} />
    <RootRow frame={frame} />
    {frame.compare && <small>{frame.compare.left.label} = {frame.compare.left.value} {frame.compare.op} {frame.compare.right.label} = {frame.compare.right.value}: {frame.compare.verdict}</small>}
    {frame.phase === 'done' && frame.result && <output aria-label="Edge to remove">Remove {edgeText(frame.result)}</output>}
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const steps = beat?.frame ? [beat] : getLearningSteps({ scene, run })
  const current = steps[0]
  if (!current?.frame) return <p>{beat?.narration ?? scene.title}</p>
  return <>
    {scene.id === 'alt-try-each-removal' && <RemovalTable input={current.input} />}
    <FrameCard input={current.input} frame={current.frame} />
  </>
}
