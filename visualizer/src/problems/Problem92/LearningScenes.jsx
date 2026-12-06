// Scenes for the guided story. Every picture is drawn from frames of the same run the walkthrough uses,
// through the registered ReverseLinkedListIIScene component, so each picture matches the code line it shows.
import ReverseLinkedListIIScene from './ReverseLinkedListIIScene'
import { parseInput, buildTrace } from './algorithm'

// Implementation scenes: each one shows the trace frames that ran on one line of the pseudocode.
export const IMPLEMENTATION_FILTERS = {
  'impl-dummy': frame => frame.activeLine === 2,
  'impl-prev-start': frame => frame.activeLine === 3,
  'impl-locate': frame => frame.activeLine === 4,
  'impl-curr': frame => frame.activeLine === 5,
  'impl-lift': frame => frame.activeLine === 7,
  'impl-unlink': frame => frame.activeLine === 8,
  'impl-point': frame => frame.activeLine === 9,
  'impl-link': frame => frame.activeLine === 10,
  'impl-done': frame => frame.activeLine === 11,
}

const IMPLEMENTATION_TEXT = {
  'impl-dummy': 'Create a dummy node in front of the head, so position 1 can change like any other position.',
  'impl-prev-start': 'prev starts on the dummy node, which is the node just before position 1.',
  'impl-locate': 'Move prev forward until it is just before position left. Each step moves prev past one node.',
  'impl-curr': 'curr is the first node of the window. It stays fixed while later nodes are moved in front of it.',
  'impl-lift': 'Take the node after curr out of its place. That node is the one that will move to the front of the window.',
  'impl-unlink': 'Close the gap that the lifted node leaves, so curr links straight to the node after it.',
  'impl-point': 'Point the lifted node at whatever prev currently leads to, so nothing after prev is lost.',
  'impl-link': 'Link prev to the lifted node, which places it at the front of the window.',
  'impl-done': 'All splices are finished, so dummy.next is the head of the updated list.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is a JSON object with a list of values and two 1-based positions, left and right. The output is the same list with only the nodes from position left to position right reversed. Nodes outside that window keep their order and their links.',
  'expected-answer': 'Inside the window, the node that was last becomes first, and the order is reversed. Nodes before left and after right keep their places. The head can be inside the window, so the head itself may change.',
  'req-window-bounds': 'left and right are inclusive, so the nodes at both of those positions are reversed. A window of one position changes nothing. Positions always satisfy 1 <= left <= right <= the list length.',
  'req-splice-not-rebuild': 'The reversal moves existing nodes instead of copying values into a new list. Each move takes the node after curr and places it right after prev. This keeps the work to a single pass through the window.',
  'chosen-strategy': 'The dummy-head splicing method walks to the window once and then moves each node in front of curr. It takes O(n) time and O(1) extra space, because no nodes are created.',
  'edge-single-node': 'With one node, left and right are both 1, so the window holds a single node. No splice runs and the list is returned unchanged. This checks that the loop count of zero is handled.',
  'edge-head-window': 'When the window starts at position 1, the first node changes. The dummy node makes this case use the same splice as any other window. The node before the window is the dummy itself.',
  'edge-tail-window': 'When the window ends at the last node, the final lifted node has nothing after it. Its next pointer is null, and copying that null into curr.next correctly ends the list. The links before the window are untouched.',
  'edge-full-window': 'When left is 1 and right is the last position, the whole list is reversed. Every node is spliced to the front in turn, which means the first node becomes the last.',
}

const EDGE_INPUTS = {
  'edge-single-node': '{"list":[4],"left":1,"right":1}',
  'edge-head-window': '{"list":[3,6,9,12],"left":1,"right":3}',
  'edge-tail-window': '{"list":[3,6,9,12],"left":2,"right":4}',
  'edge-full-window': '{"list":[5,-2,8],"left":1,"right":3}',
}

const SAMPLE_INPUT = '{"list":[10,20,30,40,50],"left":2,"right":4}'

const traceFor = input => buildTrace(parseInput(input))

// Frame for the finished list, so the result can be drawn after the splices.
const finalFrame = run => run.frames[run.frames.length - 1]

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({
      title: scene.title,
      narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`,
      frame,
    }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

// Shows each frame of an implementation line through the registered chain visual.
function LineFrames({ run, id }) {
  const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
  if (!frames.length) return <p>This line does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <ReverseLinkedListIIScene run={run} step={frame} />
    <p>{frame.why}</p>
  </li>)}</ol>
}

// Edge scenes use an authored input, drawn from its own trace.
function EdgeExample({ id }) {
  const input = EDGE_INPUTS[id]
  if (!input) return null
  const sample = traceFor(input)
  return <section aria-label="Edge example">
    <ReverseLinkedListIIScene run={sample} step={finalFrame(sample)} />
    <p>Result for this example: <output>{sample.result.join(', ')}</output></p>
  </section>
}

// Shows the start and end of the current run, so the reversal is visible as a before and after.
function Outcome({ run }) {
  const start = run.frames[0]
  return <>
    <p>Before the splices</p>
    <ReverseLinkedListIIScene run={run} step={{ ...start, prevId: null, currId: null, movedId: null, phase: 'init' }} />
    <p>After the splices: <output>{run.result.join(', ')}</output></p>
  </>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) return <>
    <p>{IMPLEMENTATION_TEXT[id]}</p>
    <LineFrames run={run} id={id} />
  </>

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample id={id} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-window-bounds' || id === 'req-splice-not-rebuild' || id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ReverseLinkedListIIScene run={run} step={finalFrame(run)} />
  </>

  // Scene ids without a dedicated picture fall back to the sample run.
  const sample = traceFor(SAMPLE_INPUT)
  return <>
    <p>{SCENE_TEXT[id] ?? ''}</p>
    <ReverseLinkedListIIScene run={sample} step={finalFrame(sample)} />
  </>
}
