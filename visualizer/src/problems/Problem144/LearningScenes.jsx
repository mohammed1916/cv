// Scenes for the guided story. Every picture is drawn from the trace frames the solver produces,
// so each scene shows the state after the code line it names has run.
import TreePreorderScene from './TreePreorderScene'
import { buildTrace, code, parseInput } from './algorithm'

// Authored inputs for the edge scenes. They are written for this explanation, not copied from a statement.
const EDGE_INPUTS = {
  'edge-empty': '[]',
  'edge-single': '[7]',
  'edge-right-only': '[5, null, 8]',
}

// Each scene names the trace phase it draws, or an edge input it traces on its own.
export const SCENES = {
  'setup': { title: 'Start the stack', phase: 'setup', text: 'The traversal starts by putting the root on an explicit stack. Nothing has been recorded yet, so the output is empty.' },
  'pop-record': { title: 'Pop and record', phase: 'visit', text: 'Each pass pops the top node and records its value. Preorder lists a node before the nodes below it, so the value joins the output at this moment.' },
  'push-right': { title: 'Push the right child', phase: 'push_right', text: 'The right child is pushed first. It waits on the stack, under the left child that will be pushed after it.' },
  'push-left': { title: 'Push the left child', phase: 'push_left', text: 'The left child is pushed last, so it sits on top and is the next node popped. This is what makes the left subtree come before the right.' },
  'done': { title: 'Stack empty', phase: 'done', text: 'The stack is empty, so every node has been recorded. The output is the preorder list.' },
  'edge-empty': { title: 'Empty tree', input: EDGE_INPUTS['edge-empty'], text: 'An empty tree skips the loop entirely, so the answer is an empty list.' },
  'edge-single': { title: 'One node', input: EDGE_INPUTS['edge-single'], text: 'With one node, the root is recorded and neither child exists, so nothing else is pushed.' },
  'edge-right-only': { title: 'Only a right child', input: EDGE_INPUTS['edge-right-only'], text: 'When only a right child exists, it is pushed alone and popped next. A missing child is never pushed.' },
  'chosen-strategy': { title: 'Cost of the stack method', phase: 'done', text: 'The stack version pops each node once and pushes each child at most once, so the time is O(n). The stack holds at most one path of pending right children, so the space is O(h).' },
}

// Returns one narrated step per matching frame, or one step for an edge scene.
export function getLearningSteps({ scene, run }) {
  const def = SCENES[scene.id]
  if (!def) return []
  if (def.input) return [{ title: scene.title ?? def.title, narration: def.text }]
  if (!run) return []
  const frames = run.frames.filter(frame => frame.phase === def.phase)
  if (!frames.length) return [{ title: def.title, narration: def.text }]
  return frames.map(frame => ({ title: def.title, narration: `${def.text} ${frame.message}`, frame }))
}

// The code line a frame reports, shown next to the picture so the reader can match them.
function CodeLine({ line }) {
  const text = code[line - 1]
  if (!text) return null
  return <p><small>Code line {line}: <code>{text.trim()}</code></small></p>
}

// Draws one frame of the run with the shared tree scene.
function FrameScene({ run, frame }) {
  return <div>
    <CodeLine line={frame.activeLine} />
    <p>{frame.message}</p>
    <TreePreorderScene run={run} step={frame} />
  </div>
}

// Traces an authored edge input and shows every frame of it, so the empty and one-node cases are visible.
function EdgeScene({ def }) {
  const sample = buildTrace(parseInput(def.input))
  return <>
    <p>{def.text}</p>
    {sample.root === null
      ? <p>The tree is empty, so the output is <output>[]</output>.</p>
      : sample.frames.map((frame, index) => <FrameScene key={index} run={sample} frame={frame} />)}
    <p>Result for this example: <output>{JSON.stringify(sample.result)}</output></p>
  </>
}

export default function LearningScenes({ scene, run }) {
  const def = SCENES[scene.id]
  if (!def) return <p>{scene.title}</p>

  if (def.input) return <EdgeScene def={def} />

  if (!run) return <p>{def.text}</p>

  if (!run.root) return <>
    <p>{def.text}</p>
    <p>The tree is empty, so the output is <output>[]</output>.</p>
  </>

  const frames = run.frames.filter(frame => frame.phase === def.phase)
  return <>
    <p>{def.text}</p>
    {frames.length === 0
      ? <p>This step does not run for the current input.</p>
      : frames.map((frame, index) => <FrameScene key={index} run={run} frame={frame} />)}
    {scene.id === 'chosen-strategy' && <p>Result for the current input: <output>{JSON.stringify(run.result)}</output></p>}
  </>
}
