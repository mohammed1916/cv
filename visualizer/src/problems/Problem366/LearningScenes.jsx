// Guided-story scenes for Problem 366. Every picture is drawn from the trace frames of the run
// the walkthrough uses, and implementation scenes reuse the normal-view tree scene for each frame.
import Problem366Scene from './Problem366Scene'
import { buildTrace, parseInput } from './algorithm'

// Our own sample trees. They are not statement examples.
const SAMPLE_INPUT = '[4,2,7,1,null,6]'
const LEFT_CHAIN_INPUT = '[3,2,null,1]'
const ONE_CHILD_INPUT = '[5,null,2]'
const SINGLE_NODE_INPUT = '[9]'
const EMPTY_INPUT = '[]'

const traceOf = text => buildTrace(parseInput(text))

// Scene order for the guided story. The guided tutorial in storyGuide.json must list these ids.
export const SCENES = [
  { id: 'input-output', title: 'Input and output', stage: 'problem' },
  { id: 'expected-answer', title: 'Expected answer', stage: 'problem' },
  { id: 'req-round-rule', title: 'Round rule', stage: 'requirements' },
  { id: 'impl-start', title: 'Start the walk', stage: 'implementation' },
  { id: 'impl-call', title: 'Call dfs on the root', stage: 'implementation' },
  { id: 'impl-visit', title: 'Visit a node', stage: 'implementation' },
  { id: 'impl-null', title: 'Missing child', stage: 'implementation' },
  { id: 'impl-recurse-left', title: 'Left subtree', stage: 'implementation' },
  { id: 'impl-recurse-right', title: 'Right subtree', stage: 'implementation' },
  { id: 'impl-compute', title: 'Compute the round', stage: 'implementation' },
  { id: 'impl-collect', title: 'Collect the value', stage: 'implementation' },
  { id: 'impl-return', title: 'Return the height', stage: 'implementation' },
  { id: 'impl-done', title: 'Finish', stage: 'implementation' },
  { id: 'intuition-taller-side', title: 'The taller side decides', stage: 'intuition' },
  { id: 'edge-single-node', title: 'One node', stage: 'edge' },
  { id: 'edge-left-chain', title: 'Left chain', stage: 'edge' },
  { id: 'edge-one-child', title: 'Single child', stage: 'edge' },
  { id: 'edge-empty', title: 'Empty tree', stage: 'edge' },
  { id: 'chosen-strategy', title: 'Chosen approach', stage: 'strategy' },
]

const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-call': frame => frame.phase === 'visit' && frame.activeLine === 11,
  'impl-visit': frame => frame.phase === 'visit' && frame.activeLine === 3,
  'impl-null': frame => frame.phase === 'null',
  'impl-recurse-left': frame => frame.phase === 'recurse-left',
  'impl-recurse-right': frame => frame.phase === 'recurse-right',
  'impl-compute': frame => frame.phase === 'compute-height',
  'impl-collect': frame => frame.phase === 'collect',
  'impl-return': frame => frame.phase === 'return-height',
  'impl-done': frame => frame.phase === 'done',
}

const SCENE_TEXT = {
  'input-output': 'The input is a level-order array: the children of position i sit at 2i+1 and 2i+2, and null marks a missing node. The output is a list of rounds, where each round lists the values removed together.',
  'expected-answer': 'Each round removes every node that currently has no children. Repeating this until the tree is empty gives the rounds in order. The list below is the answer for the run you picked.',
  'req-round-rule': 'Think of a node as being removed only once everything under it is gone. Leaves go first, in round 0. A node waits for its taller side, so its round is one more than the larger round of its children. In the sample tree the two leaves are round 0, the node 2 is round 1, and the root 4 is round 2.',
  'intuition-taller-side': 'A node cannot be removed while a child below it still exists. The round of a node is therefore the larger of its children rounds, plus one. The walk computes both children first, so the decision is always made with complete information.',
  'chosen-strategy': 'One post-order walk gives every node its round in a single pass. Each node is visited once, so the time is O(n). The recursion depth is the tree height, so the extra space is O(h).',
  'edge-single-node': 'With one node there is one leaf, so the answer is a single round holding that value. The walk still makes the same decisions, but the missing children return height 0 and the root gets round 0.',
  'edge-left-chain': 'In a left chain every node has only one child, so each node waits for exactly one side. The rounds come out one per node, from the bottom up.',
  'edge-one-child': 'Here the root has only a right child. The missing left child returns 0, so the right side alone decides the root round. The answer has two rounds.',
  'edge-empty': 'An empty tree has no nodes, so the walk never removes anything. The answer is an empty list of rounds.',
}

const stepsFor = (scene, run) => {
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  return run.frames.filter(filter)
}

// Narration for each scene. Implementation scenes reuse the frame explanation from the trace.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  if (IMPLEMENTATION_FILTERS[scene.id]) {
    return stepsFor(scene, run).map(frame => ({ title: scene.title, narration: frame.why, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

function Rounds({ groups }) {
  if (!groups.length) return <p><em>No rounds: the answer is an empty list.</em></p>
  return <ol aria-label="Rounds">
    {groups.map((group, r) => <li key={r}>Round {r}: <output>{group.join(', ')}</output></li>)}
  </ol>
}

function Outcome({ run }) {
  return <>
    <Problem366Scene run={run} step={run.frames[run.frames.length - 1]} />
    <p>Result for the current input:</p>
    <Rounds groups={run.result} />
  </>
}

function SampleOutcome() {
  const sample = traceOf(SAMPLE_INPUT)
  return <>
    <p>Sample tree <code>{SAMPLE_INPUT}</code>:</p>
    <Rounds groups={sample.result} />
  </>
}

function Compare({ compare }) {
  if (!compare) return null
  return <p aria-label="Comparison">
    {compare.left.label} {compare.left.value} {compare.op} {compare.right.label} {compare.right.value}. {compare.verdict}
  </p>
}

function ImplementationFrames({ scene, run }) {
  const frames = stepsFor(scene, run)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    <Problem366Scene run={run} step={frame} />
    <Compare compare={frame.compare} />
  </li>)}</ol>
}

function EdgeExample({ text, label }) {
  const run = traceOf(text)
  return <section aria-label="Edge example">
    <p><strong>{label}</strong> <code>{text}</code></p>
    <Problem366Scene run={run} step={run.frames[run.frames.length - 1]} />
    <Rounds groups={run.result} />
  </section>
}

const EDGE_EXAMPLES = {
  'edge-single-node': { text: SINGLE_NODE_INPUT, label: 'One node:' },
  'edge-left-chain': { text: LEFT_CHAIN_INPUT, label: 'Left chain:' },
  'edge-one-child': { text: ONE_CHILD_INPUT, label: 'Single child:' },
  'edge-empty': { text: EMPTY_INPUT, label: 'Empty tree:' },
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) return <>
    <p>{SCENE_TEXT[id] ?? ''}</p>
    <ImplementationFrames scene={scene} run={run} />
  </>

  if (EDGE_EXAMPLES[id]) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample {...EDGE_EXAMPLES[id]} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-round-rule') return <>
    <p>{SCENE_TEXT[id]}</p>
    <SampleOutcome />
    <Problem366Scene run={traceOf(SAMPLE_INPUT)} step={traceOf(SAMPLE_INPUT).frames.at(-1)} />
  </>

  if (id === 'intuition-taller-side' || id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
