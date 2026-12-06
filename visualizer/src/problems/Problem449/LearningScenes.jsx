// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import BinaryTreeView from '../../components/shared/BinaryTreeView'
import { fromLevelOrder } from '../../components/shared/binaryTree.js'
import { buildTrace, parseInput } from './algorithm.js'

// Authored edge inputs. Each one is tied to an edge scene so the scene can show it.
export const edgeExamples = [
  { sceneId: 'edge-empty-tree', label: 'Empty tree', input: '[]' },
  { sceneId: 'edge-single-node', label: 'One node', input: '[7]' },
  { sceneId: 'edge-later-subtree', label: 'A value waits for a later subtree', input: '[5,3,8,null,4]' },
]

// Implementation scenes show the trace frames that match one part of the pseudocode (activeLine numbers).
const IMPLEMENTATION = {
  'impl-start': {
    test: frame => frame.phase === 'start',
    text: 'Start with an empty output list. The write walk begins at the root.',
  },
  'impl-write': {
    test: frame => frame.phase === 'write_node',
    text: 'The node is not empty, so its value is appended to the output before either child is visited.',
  },
  'impl-empty-write': {
    test: frame => frame.phase === 'null_node' && frame.activeLine === 4,
    text: 'The child is empty, so nothing is appended and the call returns.',
  },
  'impl-serialized': {
    test: frame => frame.phase === 'serialized',
    text: 'The write walk has finished, so the output list is joined with commas into the string.',
  },
  'impl-split': {
    test: frame => frame.phase === 'deserialize_start',
    text: 'The string is split back into values, and the read position starts at the first value.',
    fallback: '[5,3,8,null,4]',
  },
  'impl-read': {
    test: frame => frame.phase === 'read_value',
    text: 'The next value is read, and it is compared with the bounds passed down from its ancestors.',
    fallback: '[5,3,8,null,4]',
  },
  'impl-reject': {
    test: frame => frame.phase === 'bound_reject',
    text: 'The value is outside the bounds, so this call returns an empty child and leaves the value unread.',
    fallback: '[5,3,8,null,4]',
  },
  'impl-build': {
    test: frame => frame.phase === 'build_node',
    text: 'The value fits, so the position advances, a node is created, and its left and right subtrees are built with tighter bounds.',
    fallback: '[5,3,8,null,4]',
  },
  'impl-empty-read': {
    test: frame => frame.phase === 'null_node' && frame.activeLine === 14,
    text: 'Every value has already been read, so the call returns an empty child.',
    fallback: '[5,3,8,null,4]',
  },
  'impl-done': {
    test: frame => frame.phase === 'done',
    text: 'The walk has consumed every value, so the rebuilt tree is returned.',
  },
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
const SCENE_TEXT = {
  'input-output': 'The input is a binary search tree written as a level-order array, where null marks a missing child. The output is a string that can be turned back into the same tree. Every left value is smaller than its ancestor, and every right value is larger.',
  'req-preorder': 'The string is built in preorder: a node is written first, then its whole left subtree, then its whole right subtree. The numbers show the order in which the nodes are written.',
  'req-bounds': 'When the string is read, each value must fit between the bounds set by its ancestors. A value above the upper bound belongs to a later subtree, so the current call stops without using it.',
  'req-no-markers': 'The string holds no null markers, so the reader cannot see where a subtree ends. The bounds do that job instead. This method assumes the values are distinct, because equal values could not be placed by bounds alone.',
  'intuition-bounds': 'A value in the string either fits the subtree being built or it does not. Fitting values come next in preorder, and the first value that does not fit starts a later subtree. The bounds decide where each value goes.',
  'alt-level-order': 'Writing the level order with null markers also works. It is easy to read, but it stores every missing child, so the string is longer. The preorder method stores only the values.',
  'chosen-preorder-bounds': 'The chosen method writes each value once in preorder and rebuilds with bounds. Both directions visit each node once, so they take O(n) time, and the string holds n values.',
  'edge-empty-tree': 'An empty tree writes no values, so the string is empty. Reading an empty string gives no values, and the rebuild returns an empty tree.',
  'edge-single-node': 'With one node, the write walk writes that value and two empty children write nothing. The read starts with the single value, which fits the full bounds, so the tree is rebuilt with one node.',
  'edge-later-subtree': 'In this tree the value 4 is the right child of 3, so it comes after 3 in preorder but sits to the right of 3 in the tree. When 4 is read under the bounds of 3, it does not fit the left side, so that call stops. The value is picked up later by the right side of 3, where it fits.',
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

const STRING_STYLE = {
  display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center', minHeight: 30,
}

const TOKEN_STYLE = {
  padding: '4px 8px', border: '1px solid var(--border)', borderRadius: 6, fontFamily: 'monospace', fontWeight: 600,
  background: 'var(--surface)', color: 'var(--text)',
}

// A tree drawn from a nested root, or a short note when there is no tree to draw.
function Tree({ root, states = {}, labels = {}, label, empty }) {
  if (!root) return <p><em>{empty}</em></p>
  return <BinaryTreeView root={root} states={states} labels={labels} label={label} />
}

// The serialized string as tokens. In read phases the pointer marks the next unread value.
function Tokens({ tokens, pointer = null }) {
  if (!tokens.length) return <p><em>empty string</em></p>
  return <div aria-label="Serialized string" style={STRING_STYLE}>
    {tokens.map((token, index) => <span key={index} style={{
      ...TOKEN_STYLE,
      opacity: pointer !== null && index < pointer ? 0.5 : 1,
      border: pointer === index ? '2px solid var(--primary)' : TOKEN_STYLE.border,
    }}>{token}</span>)}
  </div>
}

// Input tree states from the frame: visited nodes are marked, and the node being written is current.
function inputStates(frame) {
  const states = {}
  frame.written.forEach(path => { states[path] = 'done' })
  if (frame.phase === 'write_node' && frame.current !== null) states[frame.current] = 'current'
  return states
}

// Rebuilt tree states: every node created so far is built, and the node just created is current.
function rebuiltStates(frame) {
  const states = {}
  collectPaths(frame.rebuilt).forEach(path => { states[path] = 'built' })
  if (frame.phase === 'build_node' && frame.current !== null) states[frame.current] = 'current'
  return states
}

// Draws one frame: the input tree, the string, the rebuilt tree, and the reason from the trace.
function FrameView({ source, frame }) {
  const inputRoot = fromLevelOrder(source.input)
  const reading = ['deserialize_start', 'read_value', 'bound_reject', 'build_node', 'done'].includes(frame.phase)
    || (frame.phase === 'null_node' && frame.pos !== null)
  const bounded = ['read_value', 'bound_reject', 'build_node'].includes(frame.phase)
    || (frame.phase === 'null_node' && frame.pos !== null && frame.low !== null)
  const pointer = reading && frame.phase !== 'done' ? frame.pos : null
  return <>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
      <section aria-label="Input tree">
        <h4 style={{ margin: '0 0 6px', fontSize: 12 }}>Input tree (visited nodes in blue)</h4>
        <Tree root={inputRoot} states={inputStates(frame)} label="Input BST" empty="The tree is empty." />
      </section>
      <section aria-label="Rebuilt tree">
        <h4 style={{ margin: '0 0 6px', fontSize: 12 }}>Rebuilt tree (nodes created so far)</h4>
        <Tree root={frame.rebuilt} states={rebuiltStates(frame)} label="Rebuilt BST" empty="No node has been created yet." />
      </section>
    </div>
    <section aria-label="String">
      <h4 style={{ margin: '8px 0 6px', fontSize: 12 }}>{reading ? 'String being read (pointer shows the next value)' : 'String being written'}</h4>
      <Tokens tokens={frame.out} pointer={pointer} />
      {bounded && <p>Bounds: <output>({frame.low ?? '−∞'}, {frame.high ?? '+∞'})</output></p>}
    </section>
    {frame.compare && <p><strong>{frame.compare.verdict}</strong></p>}
    <p>{frame.why}</p>
  </>
}

// Shows the input tree with each node labelled by its place in the write order.
function PreorderBoard({ run }) {
  const labels = {}
  run.frames.filter(frame => frame.phase === 'write_node').forEach((frame, index) => { labels[frame.current] = String(index + 1) })
  return <Tree root={fromLevelOrder(run.input)} labels={labels} label="Input BST in preorder" empty="The tree is empty, so nothing is written." />
}

// Shows the first read that is rejected by its bounds, in the run or in the authored sample.
function BoundsExample({ run }) {
  const sample = run.frames.find(frame => frame.phase === 'bound_reject') ? run : sampleRun(edgeExamples[2].input)
  const frame = sample.frames.find(item => item.phase === 'bound_reject')
  if (!frame) return null
  return <FrameView source={sample} frame={frame} />
}

// Edge examples show the input, the string and the rebuilt tree from the final frame.
function EdgeExample({ scene }) {
  const example = edgeExamples.find(item => item.sceneId === scene.id)
  if (!example) return null
  const sample = sampleRun(example.input)
  const last = sample.frames[sample.frames.length - 1]
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <Tree root={fromLevelOrder(sample.input)} label="Example input" empty="The tree is empty." />
    <p>String for this example: <output>{sample.result.serialized === '' ? 'empty string' : sample.result.serialized}</output></p>
    <Tree root={last.rebuilt} label="Example rebuilt" empty="The rebuilt tree is empty." />
  </section>
}

export default function SerializeBSTLearningScene({ scene, beat, run }) {
  if (!run) return null
  if (beat?.frame) return <FrameView source={beat.source ?? run} frame={beat.frame} />
  if (scene.id === 'input-output') return <>
    <Tree root={fromLevelOrder(run.input)} label="Input BST" empty="The tree is empty, so the string is empty." />
    <p>String for the current input: <output>{run.result.serialized === '' ? 'empty string' : run.result.serialized}</output></p>
  </>
  if (scene.id === 'req-preorder') return <PreorderBoard run={run} />
  if (scene.id === 'req-bounds') return <BoundsExample run={run} />
  if (edgeExamples.some(item => item.sceneId === scene.id)) return <EdgeExample scene={scene} />
  return null
}

function collectPaths(node, path = '', out = []) {
  if (!node) return out
  out.push(path)
  collectPaths(node.left, path + 'L', out)
  collectPaths(node.right, path + 'R', out)
  return out
}
