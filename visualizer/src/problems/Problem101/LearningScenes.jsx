// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

const ROOT_ID = 'n-0'
const OK = 'var(--success, #16a34a)'
const FAIL = 'var(--danger, #dc2626)'

// Authored edge inputs. Each one is tied to an edge scene so the scene can show it.
export const edgeExamples = [
  { sceneId: 'edge-single-node', label: 'One node', input: '[4]' },
  { sceneId: 'edge-one-sided', label: 'Only a left child', input: '[1,2]' },
  { sceneId: 'edge-value-mismatch', label: 'Children with different values', input: '[3,1,2]' },
  { sceneId: 'edge-inner-only', label: 'Values only on the inner pair', input: '[5,1,1,null,2,2,null]' },
  { sceneId: 'edge-deep-mismatch', label: 'Shape differs one level down', input: '[5,1,1,null,2,null,2]' },
]

// Implementation scenes show the trace frames that match one part of the pseudocode.
const IMPLEMENTATION = {
  'impl-start': {
    test: frame => frame.legacyLine === 12 && frame.phase === 'start',
    text: 'Call the check on the root. The first pair is the root\'s left and right children.',
  },
  'impl-both-empty': {
    test: frame => frame.legacyLine === 4 || frame.legacyLine === 5,
    text: 'Look at the pair. When both positions are empty, the pair passes at once.',
  },
  'impl-one-empty': {
    test: frame => frame.legacyLine === 6 || frame.legacyLine === 7,
    text: 'When exactly one position is empty, the shapes differ, so the answer is false.',
    fallback: '[1,2]',
  },
  'impl-values': {
    test: frame => frame.legacyLine === 8 || frame.legacyLine === 9,
    text: 'Both positions hold nodes, so their values must be equal. Unequal values return false.',
    fallback: '[3,1,2]',
  },
  'impl-outer': {
    test: frame => frame.legacyLine === 10,
    text: 'The values match, so the outer grandchildren form the next pair (left.left with right.right).',
    fallback: '[7,4,4,6,null,null,6]',
  },
  'impl-inner': {
    test: frame => frame.legacyLine === 11,
    text: 'The inner grandchildren form the next pair (left.right with right.left). This pair returns true only when both checks passed.',
    fallback: '[7,4,4,6,null,null,6]',
  },
  'impl-result': {
    test: frame => frame.phase === 'done',
    text: 'Every pair has been checked, so the root check returns the final answer.',
  },
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
const SCENE_TEXT = {
  'input-output': 'The input is a level-order array with 1 to 15 entries, where null marks a missing child. The answer is true when the tree is a mirror of itself across its centre, and false otherwise. A single node is symmetric.',
  'req-mirror-pairs': 'The centre line splits the tree into a left side and a right side. Each position on the left must match the position across the centre on the right. The highlighted children are the first mirror pair.',
  'req-pair-rules': 'A mirror pair passes only when both positions are empty, or both hold equal values. If exactly one position is empty, or the values differ, the tree is not symmetric. Matching values alone do not prove symmetry, because deeper pairs are still checked.',
  'req-outer-inner': 'A passing pair leads to two smaller pairs. The outer grandchildren pair up as left.left with right.right, and the inner grandchildren pair up as left.right with right.left. Both must pass before the pair itself passes.',
  'intuition-recurse-pairs': 'Each pair produces at most two smaller pairs, and the same rules apply to them. Recursion handles them in the same order each time, and the depth of the calls is the height of the tree.',
  'alt-level-queue': 'A queue of pairs also works. Start with the root\'s two children, take a pair from the front, compare it, and add its two mirrored child pairs to the back. It checks the same pairs, but it stores a whole level of pairs at once.',
  'chosen-recursion': 'The recursive mirror check follows the pair rules directly. It looks at each node at most once, so it takes O(n) time, and its call depth is the tree height, so it uses O(h) space.',
  'edge-single-node': 'With one node, both children are missing. The first pair is two empty positions, so it passes and the tree is symmetric.',
  'edge-one-sided': 'With only a left child, the right side is missing. The first pair has exactly one empty position, so the answer is false at once.',
  'edge-value-mismatch': 'Both children exist, but their values differ. The first pair fails on the value check, so the deeper positions are never visited.',
  'edge-inner-only': 'The outer pair holds two empty positions, which pass. The inner pair holds the same value on both sides, so the check ends with a pass.',
  'edge-deep-mismatch': 'The children have equal values, so the check goes deeper. The outer grandchildren differ in shape: one has a value and the other is empty, so the answer is false.',
}

const sampleRun = input => buildTrace(parseInput(input))

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const impl = IMPLEMENTATION[scene.id]
  if (impl) {
    let source = run
    let frames = run.frames.filter(impl.test)
    if (!frames.length && impl.fallback) {
      source = sampleRun(impl.fallback)
      frames = source.frames.filter(impl.test)
    }
    return frames.map(frame => ({ title: scene.title, narration: `${impl.text} ${frame.message}`, frame, source }))
  }
  const edge = edgeExamples.find(item => item.sceneId === scene.id)
  if (edge) return [{ title: scene.title, narration: `${SCENE_TEXT[scene.id]} Example: ${edge.label.toLowerCase()}.` }]
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

// The tree drawn from the run's fixed layout. Frames change only the highlight and the node colours.
function TreeBoard({ run, frame, highlight = {} }) {
  const snap = run.frames[0]
  if (!snap.nodes.length) return <p><em>The tree is empty, so it is symmetric.</em></p>
  const leftId = frame ? frame.activeLeftId : highlight.left
  const rightId = frame ? frame.activeRightId : highlight.right
  const states = frame?.nodeStates ?? {}
  const xs = [...snap.positions.values()]
  const width = Math.max(260, ...xs.map(p => p.x + 48))
  const height = Math.max(160, ...xs.map(p => p.y + 56))
  const a = leftId ? snap.positions.get(leftId) : null
  const b = rightId ? snap.positions.get(rightId) : null
  return <svg role="img" aria-label="Binary tree for the current check" width={width} height={height}
    viewBox={`0 0 ${width} ${height}`} style={{ maxWidth: '100%', margin: '8px 0' }}>
    {snap.edges.map(edge => {
      const p = snap.positions.get(edge.fromId), q = snap.positions.get(edge.toId)
      return <line key={edge.toId} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke="var(--text-muted)" />
    })}
    {a && b && <path d={`M ${a.x} ${a.y} Q ${(a.x + b.x) / 2} ${a.y - 60} ${b.x} ${b.y}`} fill="none" stroke="var(--primary)" strokeWidth="2" strokeDasharray="5 3" />}
    {snap.nodes.map(node => {
      const p = snap.positions.get(node.id)
      const active = node.id === leftId || node.id === rightId
      const state = states[node.id]
      const stroke = state === 'mirror-fail' ? FAIL : state === 'mirror-ok' ? OK : active ? 'var(--primary)' : 'var(--text-muted)'
      return <g key={node.id} transform={`translate(${p.x},${p.y})`}>
        <circle r="20" fill="var(--surface2)" stroke={stroke} strokeWidth={active ? 3 : 1.5} />
        <text textAnchor="middle" y="5" fill="var(--text)">{node.val}</text>
      </g>
    })}
  </svg>
}

// Names the two partners of the current pair. A missing child is shown as null.
function PairLine({ source, frame }) {
  const label = id => {
    if (!id) return 'null'
    const node = source.frames[0].nodes.find(n => n.id === id)
    return node ? String(node.val) : 'null'
  }
  return <p>Left partner: <output>{label(frame.activeLeftId)}</output> · Right partner: <output>{label(frame.activeRightId)}</output></p>
}

// The comparison the code makes at this frame, written with the same values.
function CompareLine({ frame }) {
  const c = frame.compare
  if (!c) return null
  return <p>{c.left.label} = <output>{String(c.left.value)}</output>, {c.right.label} = <output>{String(c.right.value)}</output>. Test: {c.op}. {c.verdict}</p>
}

function FrameView({ source, frame }) {
  return <>
    <TreeBoard run={source} frame={frame} />
    <PairLine source={source} frame={frame} />
    <CompareLine frame={frame} />
    <p><small>{frame.message}</small></p>
  </>
}

// A small authored tree, shown with the final colours its check produced.
function EdgeExample({ scene }) {
  const example = edgeExamples.find(item => item.sceneId === scene.id)
  if (!example) return null
  const sample = sampleRun(example.input)
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <TreeBoard run={sample} frame={sample.frames.at(-1)} />
    <p>Result for this example: <output>{String(sample.result)}</output></p>
  </section>
}

export default function SymmetricLearningScene({ scene, beat, run }) {
  if (!run) return null
  if (beat?.frame) return <FrameView source={beat.source ?? run} frame={beat.frame} />
  if (scene.id === 'input-output') return <>
    <TreeBoard run={run} />
    <p>Result for the current input: <output>{String(run.result)}</output></p>
  </>
  if (scene.id === 'req-mirror-pairs') {
    const root = run.frames[0].nodes.find(n => n.id === ROOT_ID)
    return <TreeBoard run={run} highlight={{ left: root?.left?.id ?? null, right: root?.right?.id ?? null }} />
  }
  if (edgeExamples.some(item => item.sceneId === scene.id)) return <EdgeExample scene={scene} />
  return null
}
