// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm'

// Scene id to the trace frame kind it shows. Each implementation scene shows one kind of pointer operation.
const IMPLEMENTATION_KINDS = {
  'impl-init': 'init',
  'impl-check': 'check',
  'impl-save': 'save',
  'impl-rewire': 'rewire',
  'impl-move-prev': 'move_prev',
  'impl-move-curr': 'move_curr',
  'impl-result': 'result',
}

const IMPLEMENTATION_TEXT = {
  'impl-init': 'Before the loop, prev is None and curr is the head. Nothing has been reversed yet.',
  'impl-check': 'The loop runs while curr is a real node. When curr is None, every node has been rewired.',
  'impl-save': 'Save curr.next in nxt first. Rewiring curr overwrites that pointer, so the rest of the list would be lost otherwise.',
  'impl-rewire': 'Point curr.next back at prev. This is the only pointer that changes in this step.',
  'impl-move-prev': 'prev moves onto curr. That node is now the head of the reversed part.',
  'impl-move-curr': 'curr moves onto the saved nxt, which is the next node to rewire.',
  'impl-result': 'The loop has ended, so prev is the head of the reversed list. The code returns prev.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is a singly linked list of integers, given as an array of values. The output is the same nodes with every next pointer turned around, so the last node becomes the head. An empty list stays empty.',
  'pointer-model': 'Each node has one next pointer. Reversing the list means changing those pointers, not the values. Below, each arrow shows where a node currently points, and None marks the end of the list.',
  'chosen-strategy': 'The three-pointer loop makes one pass with O(n) time and O(1) extra space. Each node is rewired exactly once, and only three references are kept. The recursive version does the same work but uses one stack frame per node.',
  'edge-empty': 'With an empty list, curr starts as None, so the loop never runs. prev is still None and is returned as the answer. This is a valid result, not an error.',
  'edge-single': 'With one node, the loop runs once. Its next pointer is saved, then set to None, which is already the reversed result. The node is returned as the new head.',
}

// The list as the frame sees it: the pointers of every node are copied, so the picture is the real state of that step.
function chainFrom(start, links, limit) {
  const chain = []
  let at = start
  while (at >= 0 && chain.length < limit) {
    chain.push(at)
    at = links[at]
  }
  return chain
}

const NODE = {
  base: { minWidth: 46, textAlign: 'center', fontFamily: 'monospace', padding: '6px 8px', borderRadius: 999, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)' },
  active: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
}

function Tag({ text }) {
  return <small style={{ display: 'block', fontFamily: 'monospace', fontWeight: 700 }}>{text}</small>
}

// One row per node: its value, the pointer names sitting on it, and where its next pointer targets right now.
function NodeRow({ frame }) {
  const { values, links, prev, curr, nxt } = frame
  return <div aria-label="Nodes and next pointers" style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'flex-start', margin: '8px 0' }}>
    {values.map((value, i) => {
      const names = [prev === i && 'prev', curr === i && 'curr', nxt === i && 'nxt'].filter(Boolean)
      const hot = names.length > 0
      const target = links[i] >= 0 ? `node ${values[links[i]]}` : 'None'
      return <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
        <Tag text={names.join(' ') || ' '} />
        <span style={{ ...NODE.base, ...(hot ? NODE.active : null) }}>{value}</span>
        <small style={{ fontFamily: 'monospace' }}>next: {target}</small>
      </div>
    })}
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
      <Tag text={' '} />
      <span style={{ ...NODE.base, opacity: 0.7 }}>None</span>
    </div>
  </div>
}

// Follows the pointers from prev and from curr, so the reversed part and the untouched part are both visible.
function Chains({ frame }) {
  const { values, links, prev, curr } = frame
  const show = start => {
    const chain = chainFrom(start, links, values.length + 1)
    if (!chain.length) return 'None'
    return [...chain.map(i => values[i]), 'None'].join(' → ')
  }
  return <ul>
    <li>From prev, following the pointers: <output>{show(prev)}</output> (the reversed part)</li>
    <li>From curr, following the pointers: <output>{show(curr)}</output> (not reversed yet)</li>
  </ul>
}

function Outcome({ run }) {
  const first = run.frames[0]
  const values = run.input.values
  return <>
    <p>Input values: <output>{values.length ? values.join(', ') : 'empty list'}</output></p>
    <p>Reversed: <output>{run.result.length ? run.result.join(', ') : 'empty list'}</output></p>
    {first && <NodeRow frame={first} />}
  </>
}

// Shows the frames of one operation. Each frame has its own node row and its own pointer chains.
function Steps({ frames }) {
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    <NodeRow frame={frame} />
    <Chains frame={frame} />
  </li>)}</ol>
}

// Sample inputs for edge scenes. They are fixed, so each scene shows its case even when the current run is different.
const EDGE_INPUTS = {
  'edge-empty': '[]',
  'edge-single': '[17]',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const kind = IMPLEMENTATION_KINDS[scene.id]
  if (kind) {
    const frames = run.frames.filter(frame => frame.kind === kind)
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_KINDS[id]) {
    const frames = run.frames.filter(frame => frame.kind === IMPLEMENTATION_KINDS[id])
    return <>
      <p>{IMPLEMENTATION_TEXT[id]}</p>
      <Steps frames={frames} />
    </>
  }

  if (id.startsWith('edge-')) {
    const sample = buildTrace(parseInput(EDGE_INPUTS[id] ?? '[]'))
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <p>Sample result: <output>{sample.result.length ? sample.result.join(', ') : 'empty list'}</output></p>
      <Steps frames={sample.frames.slice(-2)} />
    </>
  }

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'pointer-model') return <>
    <p>{SCENE_TEXT[id]}</p>
    {run.frames[0] && <NodeRow frame={run.frames[0]} />}
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
