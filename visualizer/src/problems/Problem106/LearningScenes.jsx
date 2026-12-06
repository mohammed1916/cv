// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// Stage layout in the same shape as a guidedTutorial block. The shared wiring can copy it into storyGuide.json.
export const LEARNING_STAGES = [
  { id: 'problem', label: 'Problem', title: 'Understand the problem', scenes: [
    { id: 'input-output', title: 'Input and output' },
    { id: 'expected-answer', title: 'Expected answer' },
  ] },
  { id: 'idea', label: 'Idea', title: 'Find the split', scenes: [
    { id: 'last-root', title: 'Last postorder value is the root' },
    { id: 'split-inorder', title: 'Inorder splits left and right' },
    { id: 'slice-split', title: 'Postorder splits the same way' },
  ] },
  { id: 'edges', label: 'Edges', title: 'Check the edge cases', scenes: [
    { id: 'edge-single-value', title: 'Edge: one value' },
    { id: 'edge-left-chain', title: 'Edge: left-leaning chain' },
    { id: 'edge-right-chain', title: 'Edge: right-leaning chain' },
  ] },
  { id: 'implementation', label: 'Code', title: 'Follow the code', scenes: [
    { id: 'impl-start', title: 'Start with full arrays' },
    { id: 'impl-empty', title: 'Empty slice returns None' },
    { id: 'impl-visit', title: 'Take the root' },
    { id: 'impl-locate', title: 'Locate the root' },
    { id: 'impl-create', title: 'Create the node' },
    { id: 'impl-right', title: 'Build the right subtree' },
    { id: 'impl-left', title: 'Build the left subtree' },
    { id: 'impl-return', title: 'Return the node' },
    { id: 'impl-done', title: 'Complete' },
  ] },
  { id: 'alternatives', label: 'Alternatives', title: 'Compare the costs', scenes: [
    { id: 'alt-slicing', title: 'Slicing copies values' },
    { id: 'alt-index-map', title: 'Index map finds the root' },
    { id: 'chosen-strategy', title: 'Strategy in this solver' },
  ] },
]

// Authored inputs written for this scene set, not copied from the problem statement.
const SAMPLE = '{"inorder":[4,2,5,1,3],"postorder":[4,5,2,3,1]}'
export const edgeExamples = [
  { sceneId: 'edge-single-value', label: 'One value', input: '{"inorder":[6],"postorder":[6]}' },
  { sceneId: 'edge-left-chain', label: 'Each node has only a left child', input: '{"inorder":[3,2,1],"postorder":[3,2,1]}' },
  { sceneId: 'edge-right-chain', label: 'Each node has only a right child', input: '{"inorder":[1,2,3],"postorder":[3,2,1]}' },
]

// Each beat is two or three sentences: the scene text, then the frame message from the run.
export const SCENE_TEXT = {
  'input-output': 'The input is an object with two arrays, inorder and postorder, that describe the same binary tree with distinct values. The output is the tree rebuilt from them, with a root and left and right children. Both arrays must hold the same values, or the input is rejected.',
  'expected-answer': 'The rebuilt tree must reproduce both traversals when it is read back in inorder and in postorder. Those two reads are the check for the answer. A correct rebuild gives back the same two arrays it started from.',
  'last-root': 'In postorder, the left subtree comes first, then the right subtree, then the root. So the last value of the whole postorder array is the root of the whole tree. Once the root is known, the rest of the problem is smaller.',
  'split-inorder': 'In inorder, the left subtree comes before the root and the right subtree comes after it. Finding the root in the inorder array splits the remaining values into a left group and a right group. The counts of those groups are what the recursion needs.',
  'slice-split': 'The postorder array is split with the same counts. The first group of postorder values belongs to the left subtree, and the group just before the root belongs to the right subtree. Each piece is a smaller problem of the same kind.',
  'edge-single-value': 'With one value, the inorder and postorder arrays each hold that single value. The root is that value, and both child slices are empty. This is the smallest case that still builds a node.',
  'edge-left-chain': 'Here every node has only a left child, so each split puts all remaining values on the left. The right slice is always empty and returns None. The recursion goes one level deeper for each value.',
  'edge-right-chain': 'Here every node has only a right child, so each root sits at the start of the inorder slice. The left slice is always empty. The tree leans the other way, but the same rule builds it.',
  'impl-start': 'The function starts with the whole inorder and postorder arrays, so the first slices cover every value.',
  'impl-empty': 'If the inorder slice is empty, there is no subtree here and the function returns None.',
  'impl-visit': 'The last postorder value of the current slice becomes this subtree root.',
  'impl-locate': 'The root is found in the inorder slice, and its position splits the values into left and right.',
  'impl-create': 'A node holding the root value is created so both subtrees can be attached to it.',
  'impl-right': 'The right subtree is built from the values after the root, and then it is attached to the node.',
  'impl-left': 'The left subtree is built from the values before the root, and then it is attached to the node.',
  'impl-return': 'Both children are attached, so the finished node is returned to its caller.',
  'impl-done': 'The top call returns the root, and the whole tree has been built.',
  'alt-slicing': 'The slicing version copies the inorder and postorder slices in every call. Each level of the recursion copies about n values, so the copying adds up on skewed trees. The result is correct, but the copies cost time and memory.',
  'alt-index-map': 'An index map stores the inorder position of every value once. Each root lookup then takes constant time, and the recursion passes only index ranges. Both time and space become O(n).',
  'chosen-strategy': 'This visual follows the slicing version that the walkthrough runs. Each value becomes the root of exactly one call, so there are n calls. The index map keeps the same splitting rule and gives O(n) time and space.',
}

// Frame filters for scenes that follow one kind of code line.
const FRAME_FILTERS = {
  'impl-start': f => f.phase === 'start',
  'impl-empty': f => f.activeLine === 2 || f.activeLine === 3,
  'impl-visit': f => f.activeLine === 4,
  'impl-locate': f => f.activeLine === 5,
  'impl-create': f => f.activeLine === 6,
  'impl-right': f => f.activeLine === 7,
  'impl-left': f => f.activeLine === 8,
  'impl-return': f => f.activeLine === 9 && f.phase === 'return',
  'impl-done': f => f.phase === 'done',
}

const traceOf = text => buildTrace(parseInput(text))

// Finds the first frame matching test in the run. If the run never reaches it, uses an authored sample run instead.
function pickFrame(run, test) {
  const own = run.frames.find(test)
  if (own) return { input: run.input, frame: own }
  const sample = traceOf(SAMPLE)
  return { input: sample.input, frame: sample.frames.find(test) }
}

const inorderOf = (node, out = []) => { if (node) { inorderOf(node.left, out); out.push(node.value); inorderOf(node.right, out) } return out }
const postorderOf = (node, out = []) => { if (node) { postorderOf(node.left, out); postorderOf(node.right, out); out.push(node.value) } return out }

const CELL = { minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }

// One traversal array. Cells inside the active slice are full strength, the rest are faded, and the marked cell is labelled.
function Sequence({ label, values, from = 0, to = values.length, marked = -1, markedLabel = 'root' }) {
  return <div aria-label={label} style={{ margin: '6px 0' }}>
    <small>{label}</small>
    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginTop: 4 }}>
      {values.map((value, index) => {
        const inside = index >= from && index < to
        const hot = index === marked
        return <span key={index} style={{
          ...CELL, opacity: inside || hot ? 1 : 0.4, fontWeight: hot ? 700 : 400,
          background: hot ? 'var(--primary)' : 'var(--surface)',
          color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
        }}>
          <span>{value}</span>
          {hot && <small style={{ fontSize: '0.7em' }}>{markedLabel}</small>}
        </span>
      })}
    </div>
  </div>
}

// The tree built so far. The current root is highlighted.
function TreeView({ node, current }) {
  if (!node) return <small>no node yet</small>
  return <ul style={{ listStyle: 'none', margin: 0, paddingLeft: 16 }}>
    <li>
      <span style={{ ...CELL, display: 'inline-block', padding: '2px 8px', borderRadius: 999, fontWeight: 700, background: node.value === current ? 'var(--primary)' : 'var(--surface)', color: node.value === current ? 'var(--on-primary, #fff)' : 'var(--text)' }}>{node.value}</span>
      <div><small>left</small> <TreeView node={node.left} current={current} /></div>
      <div><small>right</small> <TreeView node={node.right} current={current} /></div>
    </li>
  </ul>
}

// Both arrays for one frame: the slice this call handles, its root, and the tree built so far.
function FrameView({ input, frame }) {
  const { inorder, postorder } = input
  const { iLo, iHi, pLo, pHi } = frame.range
  const mid = frame.mid ?? -1
  const postRoot = frame.rootVal !== undefined ? pHi - 1 : -1
  return <>
    <Sequence label="Inorder" values={inorder} from={iLo} to={iHi} marked={mid} markedLabel="root" />
    <Sequence label="Postorder" values={postorder} from={pLo} to={pHi} marked={postRoot} markedLabel="root" />
    <p><small>Tree so far:</small></p>
    <TreeView node={frame.tree} current={frame.rootVal} />
  </>
}

function Outcome({ run }) {
  return <>
    <Sequence label="Inorder input" values={run.input.inorder} />
    <Sequence label="Postorder input" values={run.input.postorder} />
    <p>Rebuilt tree:</p>
    <TreeView node={run.result} current={undefined} />
  </>
}

// Reads the rebuilt tree back and compares it with the input arrays.
function Check({ run }) {
  const back = { inorder: inorderOf(run.result), postorder: postorderOf(run.result) }
  const ok = JSON.stringify(back.inorder) === JSON.stringify(run.input.inorder) && JSON.stringify(back.postorder) === JSON.stringify(run.input.postorder)
  return <>
    <Sequence label="Inorder read back" values={back.inorder} />
    <Sequence label="Postorder read back" values={back.postorder} />
    <p>{ok ? 'Both reads match the input, so the rebuild is consistent.' : 'The reads do not match the input.'}</p>
  </>
}

function EdgeExample({ scene }) {
  const example = edgeExamples.find(item => item.sceneId === scene.id)
  if (!example) return null
  const sample = traceOf(example.input)
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <Outcome run={sample} />
  </section>
}

// The first call always covers the whole input, so its split is drawn with the full arrays.
function SplitView({ run }) {
  const { input, frame } = pickFrame(run, f => f.phase === 'compare' && f.activeLine === 5 && f.mid !== undefined)
  const { iLo, iHi } = frame.range
  return <>
    <FrameView input={input} frame={frame} />
    <p>{frame.leftCount} value(s) lie left of the root and {iHi - iLo - 1 - frame.leftCount} lie right of it.</p>
  </>
}

// The postorder slices for the two subtrees, drawn as bands next to each other.
function PostSplitView({ run }) {
  const { input, frame } = pickFrame(run, f => f.phase === 'update' && f.activeLine === 7)
  const { pLo, pHi } = frame.range
  const left = [pLo, pLo + frame.leftCount]
  const right = [pLo + frame.leftCount, pHi - 1]
  return <>
    <Sequence label="Postorder for this call" values={input.postorder} from={pLo} to={pHi} marked={pHi - 1} markedLabel="root" />
    <p>Left subtree: postorder indexes {left[0]} to {left[1] - 1}. Right subtree: postorder indexes {right[0]} to {right[1] - 1}. The root is the final value.</p>
    <p><small>Inorder for this call: {JSON.stringify(input.inorder.slice(frame.range.iLo, frame.range.iHi))}</small></p>
  </>
}

// Slicing copies values in every call. The copy sizes below come from the frames of this run.
function CopyCounts({ run }) {
  const calls = run.frames.filter(f => f.phase === 'visit')
  return <>
    <ol>{calls.map((frame, k) => <li key={k}>
      Call {k + 1} copies {frame.inorderSlice.length} inorder and {frame.postorderSlice.length} postorder values.
    </li>)}</ol>
    <p>The total copied is {calls.reduce((sum, f) => sum + f.inorderSlice.length + f.postorderSlice.length, 0)} values across {calls.length} calls.</p>
  </>
}

// The index map that the faster variant would build once for the whole input.
function IndexMap({ run }) {
  return <table aria-label="Inorder index map">
    <thead><tr><th>value</th><th>inorder index</th></tr></thead>
    <tbody>{run.input.inorder.map((value, index) => <tr key={index}><td>{value}</td><td>{index}</td></tr>)}</tbody>
  </table>
}

// Each visit is one call that creates one node, so the count of visits equals the number of values.
function CallCount({ run }) {
  const visits = run.frames.filter(f => f.phase === 'visit').length
  return <p>{visits} call(s) take a root, and there are {run.input.inorder.length} values, so each value becomes a root once.</p>
}

const FRAME_VIEW_SCENES = {
  'impl-start': true,
  'impl-empty': true,
  'impl-visit': true,
  'impl-locate': true,
  'impl-create': true,
  'impl-right': true,
  'impl-left': true,
  'impl-return': true,
  'impl-done': true,
}

// Narration for the guided story. A frame scene yields one beat per matching frame of the run.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const text = SCENE_TEXT[scene.id]
  const filter = FRAME_FILTERS[scene.id]
  if (filter) {
    const frames = run.frames.filter(filter)
    if (!frames.length) return text ? [{ title: scene.title, narration: text }] : []
    return frames.map(frame => ({ title: scene.title, narration: `${text} ${frame.message}`, frame }))
  }
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (FRAME_VIEW_SCENES[id]) {
    const frames = run.frames.filter(FRAME_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      <FrameView input={run.input} frame={frame} />
    </li>)}</ol>
  }

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Check run={run} />
  </>

  if (id === 'last-root') {
    const { input, frame } = pickFrame(run, f => f.phase === 'visit')
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <FrameView input={input} frame={frame} />
    </>
  }

  if (id === 'split-inorder') return <>
    <p>{SCENE_TEXT[id]}</p>
    <SplitView run={run} />
  </>

  if (id === 'slice-split') return <>
    <p>{SCENE_TEXT[id]}</p>
    <PostSplitView run={run} />
  </>

  if (id === 'alt-slicing') return <>
    <p>{SCENE_TEXT[id]}</p>
    <CopyCounts run={run} />
  </>

  if (id === 'alt-index-map') return <>
    <p>{SCENE_TEXT[id]}</p>
    <IndexMap run={run} />
  </>

  if (id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <CallCount run={run} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
