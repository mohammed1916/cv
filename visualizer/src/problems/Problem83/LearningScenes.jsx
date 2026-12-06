// Scenes for the guided story. Every picture is drawn from the trace frames of the run the walkthrough uses,
// or from an authored sample run for the edge scenes. No statement text or statement example is used here.
import { buildTrace, parseInput } from './algorithm.js'

// Stage layout for the guided tutorial. The shared wiring reads these ids.
export const GUIDED_STAGES = [
  { id: 'problem', label: 'Problem', title: 'Understand the problem', scenes: ['input-output', 'expected-answer'] },
  { id: 'requirements', label: 'Requirements', title: 'Understand the requirements', scenes: ['req-equal-neighbours', 'req-keep-one', 'edge-empty', 'edge-single', 'edge-long-run', 'edge-no-repeat'] },
  { id: 'intuition', label: 'Intuition', title: 'Develop intuition', scenes: ['intuition-neighbour', 'intuition-bypass-keeps-current'] },
  { id: 'alternatives', label: 'Alternatives', title: 'Explore approaches', scenes: ['alt-rebuild-list', 'alt-hash-set'] },
  { id: 'selection', label: 'Selection', title: 'Select an approach', scenes: ['chosen-strategy'] },
  { id: 'implementation', label: 'Implement', title: 'Build the solution', scenes: ['impl-start', 'impl-compare', 'impl-bypass', 'impl-advance', 'impl-finish'] },
]

// Authored sample inputs for the edge and requirement scenes. They are not taken from any problem statement.
export const EDGE_EXAMPLES = {
  'req-equal-neighbours': { label: 'A run of equal values', values: [1, 1, 2, 3, 3, 3] },
  'req-keep-one': { label: 'One value repeated four times', values: [4, 4, 4, 4] },
  'edge-empty': { label: 'Empty list', values: [] },
  'edge-single': { label: 'One node', values: [9] },
  'edge-long-run': { label: 'Mixed runs, including negatives', values: [-2, -2, -2, 0, 0, 5, 5, 5, 5, 8] },
  'edge-no-repeat': { label: 'No repeated value', values: [1, 4, 6] },
}

// Implementation scenes show the trace frames that match one kind of decision.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-compare': frame => frame.phase === 'compare',
  'impl-bypass': frame => frame.phase === 'remove',
  'impl-advance': frame => frame.phase === 'advance',
  'impl-finish': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with current at the head of the list, because the first node is always kept.',
  'impl-compare': 'While current has a next node, compare the two values. Equal values mean the next node is a duplicate.',
  'impl-bypass': 'The next node repeats current, so current.next is linked past it. current does not move, because the new next node may also repeat.',
  'impl-advance': 'The values differ, so the next node is kept and current moves onto it.',
  'impl-finish': 'The loop ends when current has no next node. Every repeated value has been bypassed.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is a sorted list of integers. The output is the same list in the same order, with every repeated value kept only once. The list is changed in place, so the head is still the first node.',
  'expected-answer': 'The answer keeps the first node of each run of equal values and removes the others. Values that appear once are untouched. The order of the remaining values is unchanged.',
  'req-keep-one': 'A value that repeats several times must still appear once in the answer. Only the extra copies are removed, so the run of four equal values becomes a single node.',
  'edge-empty': 'An empty list has no node, so there is nothing to compare and nothing to remove. The code returns the empty list without entering the loop.',
  'edge-single': 'A list with one node has no next node. The loop condition fails at once, so the node is returned unchanged.',
  'edge-long-run': 'Several runs of equal values appear here, including a negative value. Each run is reduced to one node, and every value that is not repeated stays where it is.',
  'edge-no-repeat': 'No two neighbours are equal, so no node is bypassed. The list is walked once and returned unchanged.',
  'intuition-neighbour': 'Equal values in a sorted list are always next to each other. That is why only the pair current and current.next has to be compared, never a node far away.',
  'intuition-bypass-keeps-current': 'After a bypass the node after current may also repeat the same value. Keeping current where it is lets the next comparison catch every copy in a run.',
  'alt-rebuild-list': 'A second list could be built by appending each value that differs from the last value appended. That is correct, but it allocates new nodes for work that can be done by relinking the existing ones.',
  'alt-hash-set': 'A set of seen values also gives the right set of values. It ignores the sorted order and needs extra memory for the set, so it does more than the problem needs.',
  'chosen-strategy': 'The chosen method is one pass that relinks current.next when the values match. It takes O(n) time and O(1) extra space, and it uses the sorted order that the input already gives.',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export function traceFor(values) {
  return buildTrace(parseInput(JSON.stringify(values)))
}

// Node row drawn from one frame. `current` has the pointer, `compared` is outlined, and `ghost` is a bypassed node
// that is no longer in the list but is drawn struck through at its old position.
function NodeRow({ nodes, current = -1, compared = -1, ghost = null, label }) {
  if (!nodes.length && !ghost) return <p><em>empty list, no nodes</em></p>
  const cells = []
  nodes.forEach((value, index) => {
    if (ghost && ghost.index === index) cells.push({ value: ghost.value, kind: 'ghost', index: null })
    cells.push({ value, kind: index === current ? 'current' : index === compared ? 'compared' : 'kept', index })
  })
  if (ghost && ghost.index === nodes.length) cells.push({ value: ghost.value, kind: 'ghost', index: null })
  return <div aria-label={label} style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'flex-start', margin: '8px 0' }}>
    {cells.map((cell, position) => <span key={position} style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 40 }}>
      <small style={{ height: 16, fontWeight: 700 }}>{cell.kind === 'current' ? 'current' : cell.kind === 'compared' ? 'next' : ''}</small>
      <span style={{
        minWidth: 36, textAlign: 'center', fontFamily: 'monospace', padding: '6px 8px', borderRadius: 8,
        border: cell.kind === 'current' ? '3px solid var(--primary)' : '1px solid var(--border)',
        outline: cell.kind === 'compared' ? '2px dashed var(--primary)' : 'none', outlineOffset: 2,
        background: cell.kind === 'current' ? 'var(--primary)' : 'var(--surface)',
        color: cell.kind === 'current' ? 'var(--on-primary, #fff)' : 'var(--text)',
        opacity: cell.kind === 'ghost' ? 0.45 : 1,
        textDecoration: cell.kind === 'ghost' ? 'line-through' : 'none',
      }}>{cell.value}</span>
      <small style={{ fontSize: '0.7em' }}>{cell.index === null ? 'bypassed' : cell.index}</small>
    </span>)}
  </div>
}

// Draws the list at one frame. A remove frame stores the list after splicing, so the bypassed node is put back
// at index current + 1 to show where it was.
function FrameNodes({ frame, label }) {
  if (frame.phase === 'remove') {
    return <NodeRow nodes={frame.nodes} current={frame.current} ghost={{ index: frame.current + 1, value: frame.removed }} label={label} />
  }
  return <NodeRow nodes={frame.nodes} current={frame.current} compared={frame.phase === 'compare' ? frame.next : -1} label={label} />
}

// The frame from the walkthrough run when it has one, otherwise from an authored sample input.
function pickFrame(run, test, sampleValues) {
  return run?.frames?.find(test) ?? traceFor(sampleValues).frames.find(test)
}

function Outcome({ run }) {
  const first = run?.frames?.[0]
  if (!first) return null
  return <>
    <NodeRow nodes={run.input} label="Input list" />
    <p>Result for the current input: <output>{run.result.length ? run.result.join(', ') : 'empty list'}</output></p>
  </>
}

function EdgeExample({ scene }) {
  const example = EDGE_EXAMPLES[scene.id]
  if (!example) return null
  const sample = traceFor(example.values)
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <NodeRow nodes={sample.input} label="Example list" />
    <p>Result for this example: <output>{sample.result.length ? sample.result.join(', ') : 'empty list'}</output></p>
  </section>
}

// The first frame that bypasses a node, shown with the bypassed node drawn at its old position.
function FirstBypass({ run }) {
  const frame = pickFrame(run, item => item.phase === 'remove', [3, 3, 3, 7])
  if (!frame) return <p>No node is bypassed for this input.</p>
  return <>
    <FrameNodes frame={frame} label="List at the bypass" />
    <p>{frame.message}</p>
  </>
}

function FrameCompare({ run }) {
  const frame = pickFrame(run, item => item.phase === 'compare', [0, 0, 1])
  if (!frame) return null
  return <>
    <FrameNodes frame={frame} label="List at the first comparison" />
    <p>{frame.why}</p>
  </>
}

// Scene for the implementation stage: a single frame of the run, with the frame's own explanation.
function ImplementationScene({ frames, scene }) {
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{IMPLEMENTATION_TEXT[scene.id]}</p>
    <FrameNodes frame={frame} label={`${scene.title} step ${index + 1}`} />
    <p>{frame.message}</p>
  </li>)}</ol>
}

// Shows every non-implementation scene. Each picture is drawn from the walkthrough's run or the authored sample.
export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run ? run.frames.filter(IMPLEMENTATION_FILTERS[id]) : []
    return <ImplementationScene frames={frames} scene={scene} />
  }

  if (EDGE_EXAMPLES[id]) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'intuition-neighbour') return <>
    <p>{SCENE_TEXT[id]}</p>
    <FrameCompare run={run} />
  </>

  if (id === 'intuition-bypass-keeps-current') return <>
    <p>{SCENE_TEXT[id]}</p>
    <FirstBypass run={run} />
  </>

  if (id === 'expected-answer' || id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  return <p>{SCENE_TEXT[id] ?? ''}</p>
}
