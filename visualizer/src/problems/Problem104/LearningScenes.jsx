// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import TreeDiagram from '../../components/shared/TreeDiagram'
import { buildTrace, parseInput } from './algorithm'

// Each implementation scene shows the frames for one part of the post-order walk.
// legacyLine: 4 = descend left, 5 = descend right, 6 = return depth, 3 = final result.
const IMPLEMENTATION = {
  'impl-left': {
    legacyLine: 4,
    text: 'Start at the current node and measure its left subtree first. The walk moves down to the left child before anything else. A missing child counts as depth 0.',
  },
  'impl-right': {
    legacyLine: 5,
    text: 'The left depth is known for this node. Now the right subtree is measured the same way, one child at a time.',
  },
  'impl-return': {
    legacyLine: 6,
    text: 'Both child depths are known. The node returns 1 plus the larger one, and the route follows that deeper side. On a tie the left route is kept.',
  },
  'impl-done': {
    legacyLine: 3,
    text: 'The stack is empty, so every node has returned its depth. The root value is the answer, and the highlighted route is the deepest root-to-leaf path.',
  },
}

const SCENE_TEXT = {
  'input-output': 'The input is a level-order array of node values, with null marking a missing child. The output is the number of nodes on the longest path from the root down to a leaf. An empty array means an empty tree, so the answer is 0.',
  'expected-answer': 'The answer counts nodes, not edges. The highlighted route runs from the root to the deepest leaf, and its length is the answer.',
  'chosen-strategy': 'Each node asks its two children for their depths and returns one plus the larger value. The recursion visits every node once, so the time is O(n). The depth of the stack is the tree height, so the space is O(h).',
  'intuition-bottom-up': 'Depth is decided from the bottom up. A leaf returns 1, and each node above it adds one to the deeper of its children. The table below lists the depth each node returned.',
}

// Authored sample inputs. Each one isolates a case the walk must handle.
const EDGE_EXAMPLES = [
  { sceneId: 'edge-empty', label: 'Empty tree', input: '[]', text: 'With no nodes there is nothing to walk, so the root is missing and the function returns 0 straight away.' },
  { sceneId: 'edge-single', label: 'One node', input: '[0]', text: 'A single node has no children, so both child depths are 0. It returns 1 plus 0, which is 1.' },
  { sceneId: 'edge-right-spine', label: 'Only right children', input: '[6,null,4,null,3]', text: 'Every node has only a right child. The left depths are all 0, so the answer follows the right chain and is 3.' },
  { sceneId: 'edge-tie', label: 'Equal left and right depths', input: '[2,1,3]', text: 'Both children have depth 1, so the tie is broken toward the left. Either side gives the same answer, 2.' },
]

const EDGE_BY_ID = Object.fromEntries(EDGE_EXAMPLES.map(item => [item.sceneId, item]))

const LEGACY_PHASE_LABEL = { 4: 'Descend left', 5: 'Descend right', 6: 'Return depth', 3: 'Result' }

const sampleRun = input => buildTrace(parseInput(input))

// Draws the tree for one frame: labels show the returned depth, the active node is outlined,
// and the route to the deepest leaf is filled once it is known.
function TreeStage({ frame, showDepths = true }) {
  const active = new Set(frame.path ?? (frame.activeId >= 0 ? [frame.activeId] : []))
  return <TreeDiagram
    positions={frame.positions}
    edges={frame.edges}
    nodes={frame.nodes}
    activeIds={active}
    labelForNode={node => {
      if (!showDepths) return `${node.val}`
      return frame.returnValues?.has(node.id)
        ? `${node.val}: depth ${frame.returnValues.get(node.id)}`
        : `${node.val}: pending`
    }}
  />
}

// The call stack drawn bottom to top, so the innermost call is on the right.
function CallStack({ values }) {
  if (!values?.length) return <small>call stack is empty</small>
  return <div aria-label="Call stack" style={{ display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap' }}>
    <span>Calls (innermost on right):</span>
    {values.map((val, index) => <span key={index} className="guided-learning__piece" style={{ fontFamily: 'monospace' }}>maxDepth({val})</span>)}
  </div>
}

// The left and right depths next to the rule that decides the node's return value.
function Compare({ frame }) {
  if (frame.left === undefined || frame.right === undefined) return null
  const deeper = Math.max(frame.left, frame.right)
  return <p>Left depth {frame.left}, right depth {frame.right}. The node returns 1 + {deeper} = <output>{1 + deeper}</output>.</p>
}

// One row per frame in a walk. Each row is a picture of the same frame the playback shows.
function FrameList({ frames, withCompare }) {
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    <TreeStage frame={frame} />
    <CallStack values={frame.callStack} />
    {withCompare && <Compare frame={frame} />}
  </li>)}</ol>
}

// Lists the depth each node returned, from the final frame, so the bottom-up order is visible.
function DepthTable({ run }) {
  const last = run.frames.at(-1)
  const rows = last.nodes.map(node => ({
    val: node.val,
    depth: last.returnValues?.get(node.id),
    onPath: (last.path ?? []).includes(node.id),
  }))
  return <table>
    <thead><tr><th>Node</th><th>Returned depth</th><th>On the answer route</th></tr></thead>
    <tbody>{rows.map((row, index) => <tr key={index}>
      <td>{row.val}</td><td>{row.depth ?? '—'}</td><td>{row.onPath ? 'yes' : 'no'}</td>
    </tr>)}</tbody>
  </table>
}

function Outcome({ run }) {
  const last = run.frames.at(-1)
  return <>
    <TreeStage frame={last} showDepths={false} />
    <p>Result for the current input: <output>{run.result}</output></p>
    {last.path?.length ? <p>The route has {last.path.length} nodes, which matches the result.</p> : null}
  </>
}

function EdgeExample({ example }) {
  const sample = sampleRun(example.input)
  const last = sample.frames.at(-1)
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong> for <code>{example.input}</code></p>
    <p>{example.text}</p>
    {last.nodes?.length ? <TreeStage frame={last} /> : <p>No nodes.</p>}
    <p>Result for this example: <output>{sample.result}</output></p>
  </section>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION[id]) {
    const frames = run.frames.filter(frame => frame.legacyLine === IMPLEMENTATION[id].legacyLine)
    return <>
      <p>{IMPLEMENTATION[id].text}</p>
      <p><em>{LEGACY_PHASE_LABEL[IMPLEMENTATION[id].legacyLine]}</em></p>
      <FrameList frames={frames} withCompare={id !== 'impl-left'} />
    </>
  }

  if (EDGE_BY_ID[id]) return <EdgeExample example={EDGE_BY_ID[id]} />

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <TreeStage frame={run.frames[0]} showDepths={false} />
  </>

  if (id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'intuition-bottom-up') return <>
    <p>{SCENE_TEXT[id]}</p>
    <DepthTable run={run} />
  </>

  if (id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}

// Beats for the walkthrough. Implementation beats carry the frame they describe; other beats are text only.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const impl = IMPLEMENTATION[scene.id]
  if (impl) {
    return run.frames
      .filter(frame => frame.legacyLine === impl.legacyLine)
      .map(frame => ({ title: scene.title, narration: `${impl.text} ${frame.message}`, frame }))
  }
  if (EDGE_BY_ID[scene.id]) {
    const example = EDGE_BY_ID[scene.id]
    return [{ title: scene.title, narration: `${example.label}: ${example.text}` }]
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}
