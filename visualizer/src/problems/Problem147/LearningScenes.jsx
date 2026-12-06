// Scenes for the guided story of insertion sort on a linked list. Every picture is drawn from the trace frame
// it is given, so the list, the pointers and the highlighted pseudocode line always match the same step.
import { code } from './algorithm.js'

// Each scene id maps to the trace frames for one kind of step.
const FRAME_FILTERS = {
  'impl-start': frame => frame.phase === 'start',
  'impl-compare': frame => frame.phase === 'compare',
  'impl-extend': frame => frame.phase === 'extend',
  'impl-search': frame => frame.phase === 'search',
  'impl-splice': frame => frame.phase === 'insert' || frame.phase === 'advance',
  'impl-done': frame => frame.phase === 'done',
}

const FRAME_TEXT = {
  'impl-start': 'The first node is already a sorted list of one. prev points at it and cur points at the node after it.',
  'impl-compare': 'Each unsorted node is first compared with prev, the last node of the sorted part. If it is not smaller, nothing moves.',
  'impl-extend': 'A node that is not smaller than prev joins the sorted part by moving prev forward. Its links stay as they are.',
  'impl-search': 'A smaller node must move earlier. The search starts at the dummy head and walks forward while the next value is still smaller.',
  'impl-splice': 'cur is unlinked from the unsorted part, then linked in after pos. The node after prev becomes the next node to place.',
  'impl-done': 'cur is empty, so every node has been placed. The answer is the list after the dummy head.',
}

const SCENE_TEXT = {
  'req-goal': 'The input is a singly linked list of integers. The task is to sort it with insertion sort and return the head of the new list. Nodes are relinked in place rather than copied into an array.',
  'req-state': 'The picture shows the list as value and next boxes, with a dummy head in front of the first node. Pointers prev, cur and pos mark the sorted part and the work in progress. Nodes up to prev form the sorted prefix.',
  'intuition-prefix-stays': 'Once a node is placed, nothing before it changes when a later node is inserted. Only the links between a few nodes are rewired, so the prefix stays sorted as the work moves forward.',
  'intuition-dummy-head': 'A node may be inserted before the current first node, so the head itself can change. A dummy head in front of the list gives every insertion a node to search from, and the answer is always dummy.next.',
  'expected-answer': 'The answer is the same values in non-decreasing order, linked by the same kind of next pointers. Equal values keep a stable order because a node is only moved when it is strictly smaller than the node it is compared with.',
}

const IMPLEMENTATION_TEXT_PREFIX = {
  'impl-start': 'Start with a sorted part of one node.',
  'impl-compare': 'Compare cur with prev.',
  'impl-extend': 'The node is already in place.',
  'impl-search': 'Search for the insertion point.',
  'impl-splice': 'Relink the node and move on.',
  'impl-done': 'Return the sorted list.',
}

const TONE = {
  plain: { background: 'var(--surface)', color: 'var(--text)' },
  sorted: { background: 'var(--surface2, var(--surface))', color: 'var(--text)' },
  hot: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
}

const pointerNames = (frame, id) => {
  const names = []
  if (frame.prevId === id) names.push('prev')
  if (frame.curId === id) names.push('cur')
  if (frame.posId === id) names.push('pos')
  return names
}

// One box per node: value on top, its id underneath, and the pointer names that sit on it.
function NodeBox({ value, id, names, tone, label }) {
  return <span aria-label={label} style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 52, margin: '0 2px' }}>
    <span style={{ ...TONE[tone], display: 'inline-block', minWidth: 44, textAlign: 'center', fontFamily: 'monospace', padding: '6px 8px', borderRadius: 6, border: '1px solid var(--border)' }}>
      {value}
    </span>
    <small style={{ fontSize: '0.7em', minHeight: '1.2em' }}>{names.join(' ')}</small>
    <small style={{ fontSize: '0.65em', opacity: 0.7 }}>{id === 'dummy' ? 'dummy' : `#${id}`}</small>
  </span>
}

// The list as the frame saw it: the dummy head, then each node joined by an arrow.
// Nodes up to sortedCount are the sorted prefix and are shaded; the pointers are named under their node.
function ListDiagram({ frame }) {
  const nodes = frame.list
  return <figure aria-label="Linked list at this step" style={{ margin: '8px 0' }}>
    <div style={{ display: 'flex', alignItems: 'flex-start', flexWrap: 'wrap', rowGap: 8 }}>
      <NodeBox value="0" id="dummy" names={pointerNames(frame, 'dummy')} tone={frame.posId === 'dummy' ? 'hot' : 'sorted'} label="Dummy head" />
      {nodes.map((node, index) => {
        const names = pointerNames(frame, node.id)
        const tone = names.some(name => name === 'cur' || name === 'pos') ? 'hot' : index < frame.sortedCount ? 'sorted' : 'plain'
        return <span key={node.id} style={{ display: 'inline-flex', alignItems: 'flex-start' }}>
          <span aria-hidden="true" style={{ alignSelf: 'center', margin: '0 2px' }}>→</span>
          <NodeBox value={node.value} id={node.id} names={names} tone={tone} label={`Node ${node.value}`} />
        </span>
      })}
      {nodes.length === 0 && <em>empty list</em>}
    </div>
    <figcaption>
      Sorted prefix: {frame.sortedCount ? nodes.slice(0, frame.sortedCount).map(node => node.value).join(', ') : 'none'}.
      {' '}Unsorted: {nodes.length > frame.sortedCount ? nodes.slice(frame.sortedCount).map(node => node.value).join(', ') : 'none'}.
    </figcaption>
  </figure>
}

// The pseudocode line this frame runs, so the picture and the code line can be compared directly.
function CodeLine({ activeLine }) {
  const text = code[activeLine - 1]
  if (!text) return null
  return <p><small>Code line {activeLine}:</small> <code>{text.trim()}</code></p>
}

// The comparison behind the decision, when the frame makes one.
function CompareBox({ compare }) {
  if (!compare) return null
  return <p>
    <output>{compare.left.label} {compare.left.value}</output> {compare.op} <output>{compare.right.label} {compare.right.value}</output>
    {' '}— {compare.verdict}
  </p>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = FRAME_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({
      title: scene.title,
      narration: `${IMPLEMENTATION_TEXT_PREFIX[scene.id]} ${frame.message}`,
      frame,
    }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (FRAME_FILTERS[id]) {
    const frames = run.frames.filter(FRAME_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      <p>{FRAME_TEXT[id]}</p>
      <ListDiagram frame={frame} />
      <CompareBox compare={frame.compare} />
      <CodeLine activeLine={frame.activeLine} />
    </li>)}</ol>
  }

  if (id === 'req-goal' || id === 'req-state' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ListDiagram frame={id === 'expected-answer' ? run.frames[run.frames.length - 1] : run.frames[0]} />
  </>

  if (id === 'intuition-prefix-stays' || id === 'intuition-dummy-head') {
    const frame = run.frames.find(f => f.phase === 'insert') ?? run.frames[run.frames.length - 1]
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <ListDiagram frame={frame} />
    </>
  }

  return null
}
