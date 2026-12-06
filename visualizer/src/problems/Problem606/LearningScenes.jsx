// Scenes for the guided story. Pictures are drawn from the same trace the walkthrough uses.
import { buildTrace } from './algorithm.js'

// Fixed inputs for the shape scenes. Each one is checked against the solver before its beats are used.
const EDGE_CASES = {
  'edge-single-node': { input: [1], answer: '1' },
  'edge-only-left': { input: [1, 2], answer: '1(2)' },
  'edge-only-right': { input: [1, null, 2], answer: '1()(2)' },
}

const TEXT = {
  'problem-goal': [
    'You are given a binary tree, and you must write it as one string.',
    'The string follows preorder: each node is written before its children, and each child sits inside its own pair of brackets.',
    'The answer is that string, and it must show exactly which children exist.',
  ],
  'intuition-preorder': [
    'Reason first: the root comes first, so its value opens the string.',
    'Each child is then written in its own brackets, left child first and right child second.',
    'Following that order, every node is written once and the brackets show where each subtree begins and ends.',
  ],
  'intuition-empty-left': [
    'Reason first: a node with only a right child needs a left group that is empty.',
    'Without that empty pair, a right-only tree would read the same as a left-only tree.',
    'So the left group is kept as () whenever a right child exists, and dropped only when both children are missing.',
  ],
}

const SCENE_TITLES = {
  'problem-goal': 'The goal',
  'intuition-preorder': 'Preorder with brackets',
  'intuition-empty-left': 'Keep the empty left group',
  'build-write': 'Write each node',
  'build-empty-left': 'Where the empty group appears',
  'done': 'The finished string',
  'edge-single-node': 'Single node',
  'edge-only-left': 'Only a left child',
  'edge-only-right': 'Only a right child',
}

function sceneTitle(scene) {
  return SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
}

// Narration for one write frame, built from the frame's own fields (depth, slot, parent, leaf, emptyLeft).
function writeNarration(frame) {
  const v = frame.message.replace(/^Write /, '').replace(/\.$/, '')
  const parts = []
  if (frame.slot === 'root') parts.push(`Write ${v}, the root. Nothing comes before it, so the string starts here.`)
  else if (frame.slot === 'left') parts.push(`Write ${v} as the left child of ${frame.parent}, inside the first pair of brackets.`)
  else parts.push(`Write ${v} as the right child of ${frame.parent}, inside the second pair of brackets.`)
  if (frame.leaf) parts.push(`${v} has no children, so no brackets follow it.`)
  if (frame.emptyLeft) parts.push(`${v} has no left child but does have a right one, so the left pair stays empty as ().`)
  return parts.join(' ')
}

// Pure beat list. Every beat with a frame comes from the trace; edge scenes use their own fixed trace.
export function getLearningSteps({ scene, run }) {
  const id = scene.id
  if (TEXT[id]) return [{ title: sceneTitle(scene), narration: TEXT[id].join(' '), frame: null }]
  if (EDGE_CASES[id]) {
    const trace = buildTrace(EDGE_CASES[id].input)
    if (trace.result !== EDGE_CASES[id].answer) throw new Error(`Edge scene ${id} expects ${EDGE_CASES[id].answer}, solver gives ${trace.result}`)
    return trace.frames.filter(f => f.phase === 'write').map(frame => ({ title: sceneTitle(scene), narration: writeNarration(frame), frame, run: trace }))
  }
  const frames = run?.frames ?? []
  if (id === 'build-write') return frames.filter(f => f.phase === 'write').map(frame => ({ title: sceneTitle(scene), narration: writeNarration(frame), frame }))
  if (id === 'build-empty-left') {
    const hits = frames.filter(f => f.phase === 'write' && f.emptyLeft)
    if (!hits.length) return [{ title: sceneTitle(scene), narration: 'This tree has no node with only a right child, so no empty left group is needed.', frame: null }]
    return hits.map(frame => ({ title: sceneTitle(scene), narration: writeNarration(frame), frame }))
  }
  if (id === 'done') {
    const last = frames.find(f => f.phase === 'done')
    if (!last) return []
    return [{ title: sceneTitle(scene), narration: `The finished string is ${last.result}. Every bracket pair matches a child that was written.`, frame: last }]
  }
  return []
}

// The string so far, with the value written in this step highlighted at the end.
function Written({ frame }) {
  const value = frame.message.replace(/^Write /, '').replace(/\.$/, '')
  const before = frame.text.endsWith(value) ? frame.text.slice(0, -value.length) : frame.text
  return <p role="img" aria-label="String written so far" style={{ fontFamily: 'monospace', fontSize: '1.2rem' }}>
    {before}<mark style={{ background: 'color-mix(in srgb, var(--success) 35%, var(--surface2))', padding: '0 2px' }}>{frame.text.endsWith(value) ? value : ''}</mark>
  </p>
}

export default function LearningScenes({ scene, beat, run: sceneRun }) {
  const run = beat?.run ?? sceneRun
  if (!beat) return <p>Enter valid input to see this scene.</p>
  if (!beat.frame) return <p role="status">{beat.narration}</p>
  const frame = beat.frame
  if (frame.phase === 'done') {
    return <>
      <p>Result: <code>{frame.result}</code></p>
      {run && <p>Input: <code>[{run.input.join(', ')}]</code></p>}
    </>
  }
  const where = frame.slot === 'root' ? 'This is the root.' : `Depth ${frame.depth}, the ${frame.slot} child of ${frame.parent}.`
  return <>
    <Written frame={frame} />
    <p>{where}</p>
    {frame.emptyLeft && <p role="status">Empty left group: <code>()</code></p>}
    <p role="status">{beat.narration}</p>
  </>
}
