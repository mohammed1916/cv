// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import TreePostorderScene from './TreePostorderScene'
import { buildTrace, parseInput } from './algorithm.js'

const traceFor = input => buildTrace(parseInput(input))

// Each implementation scene shows the trace frames for one part of the code, in the order the code runs them.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'setup',
  'impl-visit': frame => frame.phase === 'visit',
  'impl-record': frame => frame.phase === 'record',
  'impl-push': frame => frame.phase === 'push_left' || frame.phase === 'push_right',
  'impl-unwind': frame => frame.phase === 'unwind',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Put the root on stack 1 and leave stack 2 empty. Stack 2 will collect the nodes in the order they are finished.',
  'impl-visit': 'The loop runs while stack 1 is not empty. Each pass pops the top node, which is the next node in the walk.',
  'impl-record': 'The popped node is pushed onto stack 2. Its children are handled later, and the reversal at the end puts this node after them.',
  'impl-push': 'If a child exists, it is pushed onto stack 1. The left child goes first and the right child goes on top, so the right side is walked first.',
  'impl-unwind': 'Once stack 1 is empty, pop stack 2 and append each value to the result. Each pop yields the next node in postorder.',
  'impl-done': 'Stack 2 is empty, so every node has been appended and the result is in postorder.',
}

// Narration for the scenes that are not tied to one code step. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is a binary tree given in level order, with null for a missing child. The output is the list of node values in postorder: the left subtree, then the right subtree, then the node itself.',
  'why-two-stacks': 'Plain preorder traversal visits a node before its children, so it cannot produce postorder directly. Stack 2 reverses the order in which the nodes were recorded. Reversing a root, right, left sequence gives left, right, root, which is postorder.',
  'edge-empty': 'An empty tree has no root, so the function returns an empty list before either loop runs. This is a valid answer, not an error.',
  'edge-single-node': 'A single root has no children, so nothing is pushed onto stack 1. The root moves to stack 2 once and is the only value in the result.',
  'edge-one-sided': 'When every node has only a right child, each node is pushed onto stack 2 before its child. Unwinding stack 2 then returns the deepest node first and the root last.',
}

// Authored inputs for the edge scenes. The scenes show these runs, so they do not depend on the learner's input.
export const edgeExamples = {
  'edge-empty': '[]',
  'edge-single-node': '[7]',
  'edge-one-sided': '[1,null,2,null,3]',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    const frames = run.frames.filter(filter)
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

const CHIP = { display: 'inline-block', minWidth: 28, padding: '4px 6px', textAlign: 'center', border: '1px solid var(--border)', borderRadius: 4, fontWeight: 700, fontSize: 12, background: 'var(--surface)' }

function Outcome({ run }) {
  return <>
    <p>Result for the current input:</p>
    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
      {run.result.length === 0 ? <span>[] (empty)</span> : run.result.map((value, index) => <span key={index} style={CHIP}>{value}</span>)}
    </div>
  </>
}

function EdgeExample({ scene }) {
  const input = edgeExamples[scene.id]
  if (!input) return null
  const sample = traceFor(input)
  const last = sample.frames[sample.frames.length - 1]
  return <section aria-label="Edge example">
    <p><strong>Example input:</strong> <code>{input}</code></p>
    <TreePostorderScene run={sample} step={last} />
  </section>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      <TreePostorderScene run={run} step={frame} />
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

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
