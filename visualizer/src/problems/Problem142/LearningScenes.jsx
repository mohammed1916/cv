// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// Scene ids in walkthrough order. Each implementation scene is tied to the code lines that produce its frames.
export const SCENES = [
  { id: 'input-output', title: 'Input and output' },
  { id: 'expected-answer', title: 'Expected answer' },
  { id: 'req-cycle-shape', title: 'What a cycle looks like' },
  { id: 'req-two-speeds', title: 'Two speeds' },
  { id: 'impl-setup', title: 'Start both pointers at the head' },
  { id: 'impl-race', title: 'Race while fast can move' },
  { id: 'impl-meet', title: 'Stop when they meet' },
  { id: 'impl-no-cycle', title: 'No meeting means no cycle' },
  { id: 'impl-reset', title: 'Restart one pointer at the head' },
  { id: 'impl-walk', title: 'Walk both pointers to the entrance' },
  { id: 'impl-return', title: 'Return the entrance' },
  { id: 'intuition-meeting-inside', title: 'Why they meet inside the cycle' },
  { id: 'intuition-distance-math', title: 'Why the second walk finds the entrance' },
  { id: 'alt-visited-set', title: 'Alternative: visited set' },
  { id: 'chosen-strategy', title: 'Chosen strategy' },
  { id: 'edge-no-cycle', title: 'No cycle' },
  { id: 'edge-self-loop', title: 'Single node pointing to itself' },
  { id: 'edge-head-entrance', title: 'Entrance is the head' },
]

// Authored inputs for the edge scenes. They are not copied from any problem statement.
export const edgeExamples = [
  { sceneId: 'edge-no-cycle', label: 'Chain of three nodes with no loop', input: '[4, 7, 2] | pos = -1' },
  { sceneId: 'edge-self-loop', label: 'One node whose next is itself', input: '[6] | pos = 0' },
  { sceneId: 'edge-head-entrance', label: 'Loop returns to the head', input: '[9, 3, 5] | pos = 0' },
]

// Sample used when the current run never reaches a frame a scene needs.
const SAMPLE_INPUT = '[5, 1, 8, 4, 9] | pos = 2'

// Implementation scenes show the trace frames produced by one group of code lines.
export const IMPLEMENTATION_FILTERS = {
  'impl-setup': frame => frame.activeLine === 1 || frame.activeLine === 2,
  'impl-race': frame => frame.activeLine >= 3 && frame.activeLine <= 6 && frame.currentPhase === 1,
  'impl-meet': frame => frame.activeLine === 7,
  'impl-no-cycle': frame => frame.activeLine === 8 || frame.activeLine === 9,
  'impl-reset': frame => frame.activeLine === 10 || frame.activeLine === 11,
  'impl-walk': frame => frame.activeLine >= 12 && frame.activeLine <= 14,
  'impl-return': frame => frame.activeLine === 15,
}

const IMPLEMENTATION_TEXT = {
  'impl-setup': 'slow and fast both start at the head. Line 1 defines the function and line 2 sets both pointers to the same node.',
  'impl-race': 'The loop runs while fast and the node after it both exist. Each round slow moves one node and fast moves two, then the two are compared.',
  'impl-meet': 'When slow and fast are the same node, the break runs. A meeting like this is only possible when the list loops back on itself.',
  'impl-no-cycle': 'The while-else branch runs only when the loop ends without a break. fast ran past the end, so the list has no cycle and the function returns None.',
  'impl-reset': 'ptr1 goes back to the head, and ptr2 starts at the meeting node. Both pointers now move one node at a time.',
  'impl-walk': 'Each round both pointers move one node. The loop stops as soon as they are the same node, which is the cycle entrance.',
  'impl-return': 'The loop has ended with ptr1 and ptr2 on the same node, so ptr1 is returned as the cycle entrance.',
}

// Narration for every non-implementation scene.
export const SCENE_TEXT = {
  'input-output': 'The input is a list of distinct integer values and a pos. pos is the index the tail links back to, or -1 for no cycle. The output is the node where the cycle begins, or None when there is no cycle.',
  'expected-answer': 'The answer is the node at the start of the loop, not its value. If the list has no loop, the answer is None. The walk never changes the list.',
  'req-cycle-shape': 'A cycle means some node is reached again by following next links. The nodes before the loop form a tail, and the nodes from the entrance onward form the loop. The entrance is the first node of that loop.',
  'req-two-speeds': 'Use two pointers with different speeds. slow moves one node per round and fast moves two. On a straight list fast reaches the end, and inside a loop fast gains one node on slow each round, so they must meet.',
  'intuition-meeting-inside': 'Once both pointers are inside the loop, the gap between them shrinks by one each round. They must land on the same node, so the meeting point is always somewhere in the loop.',
  'intuition-distance-math': 'Let F be the number of nodes from the head to the entrance. When slow and fast meet, a distance a past the entrance, the algebra gives F = n*C - a for some whole number n of loops. So a walk of F steps from the head and a walk of F steps from the meeting point land on the entrance together.',
  'alt-visited-set': 'Walk the list and record every node in a set. The first node that is already in the set is the cycle entrance. This is also correct and easy to read, but it stores every node, so it uses O(n) extra space.',
  'chosen-strategy': 'Floyd two-pointer method: detect the meeting point, then restart one pointer at the head. It runs in O(n) time with O(1) extra space, because only two pointers are stored.',
}

export function traceFor(text) {
  return buildTrace(parseInput(text))
}

// Uses the run when it reaches the frames a scene needs. Otherwise falls back to an authored sample trace.
function pickFrames(run, filter, fallbackInput) {
  const own = run?.frames?.filter(filter) ?? []
  if (own.length) return { frames: own, nodes: run.nodes }
  const sample = traceFor(fallbackInput)
  return { frames: sample.frames.filter(filter), nodes: sample.nodes }
}

function entranceOf(frames) {
  const found = frames.find(frame => frame.isEntrance)
  return found ? found.cycleEntrance : null
}

// Draws the list as a row of nodes. Each pointer name is written under the node it sits on.
function ListRow({ nodes, frame, label }) {
  if (!nodes?.length) return <p><em>the list is empty</em></p>
  const at = index => {
    if (!frame) return []
    const names = []
    if (frame.slow === index) names.push('slow')
    if (frame.fast === index) names.push('fast')
    if (frame.ptr1 === index) names.push('ptr1')
    if (frame.ptr2 === index) names.push('ptr2')
    return names
  }
  const tail = nodes[nodes.length - 1]
  return <figure aria-label={label} style={{ margin: '8px 0' }}>
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'flex-start' }}>
      {nodes.map(node => {
        const names = at(node.id)
        const hot = names.length > 0
        const entrance = frame && frame.cycleEntrance === node.id
        return <span key={node.id} style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 46 }}>
          <span style={{
            fontFamily: 'monospace', padding: '6px 8px', borderRadius: 8, minWidth: 40, textAlign: 'center',
            border: entrance ? '2px solid var(--primary)' : '1px solid var(--border)',
            background: hot ? 'var(--primary)' : 'var(--surface)',
            color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
            fontWeight: hot ? 700 : 400,
          }}>
            {node.val}
          </span>
          <small style={{ fontSize: '0.75em' }}>node {node.id}{node.isInCycle ? ' (loop)' : ''}</small>
          <small style={{ minHeight: '1.2em', fontWeight: 700 }}>{names.join(' ')}</small>
        </span>
      })}
    </div>
    <figcaption>
      {tail.next !== null
        ? <>The last node links back to node {tail.next}, which closes the loop.</>
        : <>The last node links to None, so the list has no loop.</>}
    </figcaption>
  </figure>
}

// Shows the two compared nodes and whether they are the same node.
function CompareCard({ compare }) {
  if (!compare) return null
  return <p aria-label="Comparison">
    {compare.left.label} = node {compare.left.value} {compare.op} {compare.right.label} = node {compare.right.value}. {compare.verdict}
  </p>
}

// One card per frame: the code line's effect drawn on the list.
function FrameCards({ frames, nodes, label }) {
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol aria-label={label}>{frames.map((frame, index) => <li key={index}>
    <p>{frame.why}</p>
    <ListRow nodes={nodes} frame={frame} label={`List at line ${frame.activeLine}`} />
    <CompareCard compare={frame.compare} />
  </li>)}</ol>
}

function Outcome({ run }) {
  const entrance = entranceOf(run?.frames ?? [])
  return <>
    <ListRow nodes={run?.nodes} frame={null} label="Input list" />
    <p>Result for the current input: <output>{entrance === null || entrance === undefined ? 'None' : `node ${entrance} (value ${run.nodes[entrance].val})`}</output></p>
  </>
}

function EdgeExample({ scene }) {
  const example = edgeExamples.find(item => item.sceneId === scene.id)
  if (!example) return null
  const sample = traceFor(example.input)
  const entrance = entranceOf(sample.frames)
  const final = sample.frames[sample.frames.length - 1]
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <ListRow nodes={sample.nodes} frame={final} label="Example list" />
    <p>Result for this example: <output>{entrance === null ? 'None' : `node ${entrance}`}</output></p>
  </section>
}

// Shows the pointers at the meeting moment, then the second walk that begins at the head.
function MeetingAndReset({ run }) {
  const { frames, nodes } = pickFrames(run, frame => frame.activeLine === 7 || frame.activeLine === 10, SAMPLE_INPUT)
  const meet = frames.find(frame => frame.activeLine === 7) ?? frames[0]
  const reset = frames.find(frame => frame.activeLine === 10) ?? frames[frames.length - 1]
  return <>
    <p>At the meeting, slow and fast are both on node {meet.slow}:</p>
    <ListRow nodes={nodes} frame={meet} label="Meeting moment" />
    <p>After the reset, ptr1 is back at the head and ptr2 stays on the meeting node:</p>
    <ListRow nodes={nodes} frame={reset} label="Reset moment" />
  </>
}

// Visited-set walk for the alternative: nodes are recorded in order, and the first repeat is the entrance.
function VisitedWalk() {
  const sample = traceFor(SAMPLE_INPUT)
  const nodes = sample.nodes
  const seen = []
  let current = 0
  while (current !== null && !seen.includes(current)) {
    seen.push(current)
    current = nodes[current].next
  }
  return <>
    <ol aria-label="Visited order">{seen.map((id, k) => <li key={id}>
      Visit node {id} (value {nodes[id].val}). New, so record it.
    </li>)}
    </ol>
    <p>The next node is {current}, which is already recorded, so node {current} is the entrance. The set holds every node, while Floyd's method holds only two pointers.</p>
  </>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    const { frames } = pickFrames(run, filter, SAMPLE_INPUT)
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const { frames, nodes } = pickFrames(run, IMPLEMENTATION_FILTERS[id], SAMPLE_INPUT)
    return <>
      <p>{IMPLEMENTATION_TEXT[id]}</p>
      <FrameCards frames={frames} nodes={nodes} label={scene.title} />
    </>
  }

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id] ?? scene.title}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-cycle-shape') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ListRow nodes={run?.nodes} frame={null} label="Cycle shape" />
  </>

  if (id === 'req-two-speeds') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ListRow nodes={run?.nodes} frame={run?.frames?.[run.frames.length - 1]} label="Pointer positions" />
  </>

  if (id === 'intuition-meeting-inside') {
    const { frames, nodes } = pickFrames(run, frame => frame.activeLine === 7, SAMPLE_INPUT)
    const meet = frames[0]
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <ListRow nodes={nodes} frame={meet} label="Meeting point" />
    </>
  }

  if (id === 'intuition-distance-math') {
    const { frames, nodes } = pickFrames(run, frame => frame.activeLine === 7, SAMPLE_INPUT)
    const meet = frames[0]
    const full = run?.frames?.length ? run.frames : traceFor(SAMPLE_INPUT).frames
    const entrance = entranceOf(full)
    const cycleStart = nodes.findIndex(node => node.isInCycle)
    const cycleLength = nodes.filter(node => node.isInCycle).length
    const a = meet && entrance !== null && cycleLength > 0 ? (meet.slow - cycleStart + cycleLength) % cycleLength : null
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <p>
        {entrance !== null && a !== null
          ? <>In this run the loop has {cycleLength} nodes and the meeting point is {a} node{a === 1 ? '' : 's'} past the entrance.</>
          : <>This run has no loop, so there is no entrance to measure.</>}
      </p>
    </>
  }

  if (id === 'alt-visited-set') return <>
    <p>{SCENE_TEXT[id]}</p>
    <VisitedWalk />
  </>

  if (id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <MeetingAndReset run={run} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
