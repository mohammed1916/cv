// Guided-story scenes for Problem 222. Every picture is drawn from the trace frames of the same run the walkthrough uses.
import { code } from './algorithm'

// Scene order and titles for the story. Scenes that follow a trace phase get one beat per matching frame.
export const SCENES = [
  { id: 'input-output', title: 'Input and output' },
  { id: 'complete-tree', title: 'Heap positions' },
  { id: 'measure-spines', title: 'Measure both spines' },
  { id: 'empty-child', title: 'Position past the last node' },
  { id: 'perfect-subtree', title: 'Perfect subtree' },
  { id: 'split-recurse', title: 'Split and recurse' },
  { id: 'finish', title: 'Total count' },
]

const PHASE_OF_SCENE = {
  'measure-spines': 'measure',
  'empty-child': 'empty',
  'perfect-subtree': 'perfect',
  'split-recurse': 'split',
  finish: 'done',
}

export const SCENE_TEXT = {
  'input-output': 'The input is a single number n: how many nodes the complete tree holds. The output is how many nodes the tree really has, which must equal n.',
  'complete-tree': 'Number the positions the way a heap does: the root is 1, and position i has children 2i and 2i+1. Positions above n are not part of the tree, so the picture stops at n.',
}

// Builds the beats for one scene from the run. Each trace frame of the scene's phase becomes one beat.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = PHASE_OF_SCENE[scene.id]
  if (phase) {
    return run.frames
      .filter(frame => frame.phase === phase)
      .map(frame => ({ title: scene.title, narration: frame.why, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

const DRAW_LIMIT = 31

const levelsOf = n => {
  const drawn = Math.min(n, DRAW_LIMIT)
  const levels = []
  for (let start = 1; start <= drawn; start *= 2) {
    const row = []
    for (let id = start; id < start * 2 && id <= drawn; id++) row.push(id)
    levels.push(row)
  }
  return levels
}

const NODE_BASE = {
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minWidth: 30, padding: '4px 6px',
  border: '1px solid var(--border)', borderRadius: 14, fontFamily: 'monospace', fontSize: 12, background: 'var(--surface)', color: 'var(--text)',
}

// Heap-ordered tree. Highlights come from one frame: the current node, both spines, a perfect subtree and visited positions.
function HeapTree({ frame }) {
  const n = frame.n
  const left = new Set(frame.leftSpine)
  const right = new Set(frame.rightSpine)
  const perfect = new Set(frame.perfectIds)
  const visited = new Set(frame.visited)
  if (n === 0) return <p><em>The tree is empty.</em></p>
  return <div aria-label="Complete binary tree in heap order">
    {n > DRAW_LIMIT && <p><small>The picture shows positions 1 to {DRAW_LIMIT}; the count still covers all {n}.</small></p>}
    {levelsOf(n).map((row, li) => <div key={li} style={{ display: 'flex', justifyContent: 'center', gap: 6, marginBottom: 6, flexWrap: 'wrap' }}>
      {row.map(id => {
        const style = { ...NODE_BASE }
        if (visited.has(id) && !perfect.has(id)) style.background = '#f3f4f6'
        if (left.has(id)) { style.borderColor = '#2563eb'; style.background = '#dbeafe' }
        if (right.has(id)) { style.borderColor = '#7c3aed'; style.background = '#ede9fe' }
        if (perfect.has(id)) { style.borderColor = '#16a34a'; style.background = '#dcfce7' }
        if (frame.focus === id) style.outline = '2px solid #f59e0b'
        return <span key={id} style={style}>{id}</span>
      })}
    </div>)}
  </div>
}

// Two spines side by side: the positions walked from the current node, with the heights compared.
function SpineCompare({ frame }) {
  if (frame.lh === null || frame.focus === null) return null
  const equal = frame.lh === frame.rh
  return <div aria-label="Spine heights" style={{ display: 'flex', flexWrap: 'wrap', gap: 12, margin: '8px 0', fontFamily: 'monospace', fontSize: 12 }}>
    <span><strong style={{ color: '#2563eb' }}>Left spine</strong>: {frame.leftSpine.join(' → ')} (height {frame.lh})</span>
    <span><strong style={{ color: '#7c3aed' }}>Right spine</strong>: {frame.rightSpine.join(' → ')} (height {frame.rh})</span>
    <span>{equal ? 'Equal heights: the subtree is perfect.' : 'Different heights: recurse into both children.'}</span>
  </div>
}

// The call trace up to this frame, indented by depth, so the recursion order is visible.
function CallTrace({ frame }) {
  if (!frame.calls.length) return <small>No calls yet.</small>
  return <div aria-label="Calls so far" style={{ fontFamily: 'monospace', fontSize: 12 }}>
    {frame.calls.map((call, index) => <div key={index} style={{ marginLeft: call.depth * 12, color: call.kind === 'perfect' ? '#15803d' : call.kind === 'split' ? '#1e3a8a' : 'var(--text-muted)' }}>
      countNodes({call.id}) <small>{call.note}</small>
    </div>)}
  </div>
}

// Pseudocode line for the frame, so the picture sits next to the code it explains.
function CodeLine({ frame }) {
  const text = code[(frame.activeLine ?? 1) - 1]
  if (!text) return null
  return <pre aria-label="Current pseudocode line" style={{ margin: '6px 0', padding: '4px 8px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 6, fontSize: 12 }}>{text}</pre>
}

export default function LearningScenes({ scene, run, beat }) {
  const frame = beat?.frame ?? run?.frames?.at(-1) ?? null
  const text = beat?.narration ?? SCENE_TEXT[scene.id] ?? scene.title
  const id = scene.id

  if (id === 'input-output' || id === 'complete-tree') {
    return <>
      <p>{text}</p>
      {frame && <HeapTree frame={frame} />}
      {id === 'input-output' && frame && <p><output>{frame.n === 0 ? 'Empty tree: the answer is 0.' : `Input ${frame.n}: the answer is ${run.result}.`}</output></p>}
    </>
  }

  if (!frame) return <p>{text}</p>

  return <>
    <p>{text}</p>
    <CodeLine frame={frame} />
    <HeapTree frame={frame} />
    <SpineCompare frame={frame} />
    <CallTrace frame={frame} />
    <p role="status"><strong>Node count so far: {frame.result ?? 'not yet returned'}</strong></p>
  </>
}
