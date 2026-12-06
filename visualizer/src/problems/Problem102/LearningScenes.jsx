// Scenes for the guided story. Every picture is drawn from frames of the same run the walkthrough uses.
import './BinaryTreeLevelOrderVisualizer.css'
import { LevelOrderScene } from './BinaryTreeLevelOrderVisualizer'
import { buildTrace } from './algorithm'

// Phases of the level-order trace that each scene follows, one beat per matching frame.
const SCENE_FILTERS = {
  'init': frame => frame.phase === 'init',
  'level-start': frame => frame.phase === 'level-start',
  'dequeue': frame => frame.phase === 'dequeue',
  'visit': frame => frame.phase === 'visit',
  'enqueue-children': frame => frame.phase === 'enqueue',
  'level-done': frame => frame.phase === 'level-done',
  'done': frame => frame.phase === 'done',
}

// Authored sample trees for the edge scenes. They are small invented shapes, not statement examples.
const EDGE_INPUTS = {
  'edge-empty': [],
  'edge-single': [1],
  'edge-skewed': [4, null, 7, null, 2],
}

const SCENE_TEXT = {
  'input-output': 'The input is a tree written as a level-order array, where null marks a missing child. The output is a list of lists: the first list holds the root, the next holds the values one step deeper, and so on, each read from left to right.',
  'expected-answer': 'The answer keeps depth as the grouping key. Every value that sits at the same depth lands in the same inner list, and the lists appear from the top of the tree downward.',
  'req-levels': 'Depth is the rule that groups values. The root is alone at depth 0, its children share depth 1, and so on. Each finished inner list is one depth of the tree, read left to right.',
  'init': 'The root is the first node to enter the queue. Every later level is discovered from nodes that come before it, so the root starts the whole process.',
  'level-start': 'Before taking any node out, the code records how many nodes are waiting. Those are exactly the nodes of the current depth. Children added during this pass wait for the next depth, so they must not be counted here.',
  'dequeue': 'The node at the front of the queue is removed. Because the queue is first in, first out, nodes leave in the order they arrived, which is left to right within each depth.',
  'visit': 'The removed node value is appended to the row for the current depth. The row grows one value at a time while the frozen count goes down.',
  'enqueue-children': 'Each existing child is pushed onto the back of the queue. A missing child adds nothing. Children always go behind the nodes already waiting, so they wait for the next depth.',
  'level-done': 'When the frozen count reaches zero, every node of this depth has been visited. The finished row is saved to the result, and the next depth starts with an empty row.',
  'done': 'The loop ends when the queue is empty, meaning no deeper nodes remain. The saved rows are returned as the answer.',
  'intuition-fifo': 'The queue is what keeps depths apart. A waiting node from the current depth always leaves before a child that was just added, so the current depth finishes before the next one begins.',
  'edge-empty': 'An empty array means there is no tree. Nothing is queued, the loop never starts, and the answer is an empty list of levels.',
  'edge-single': 'A single root has no children. It is queued, visited once, and saved as the only level. This checks that the code does not look for children that do not exist.',
  'edge-skewed': 'A tree where each node has at most one child still needs one level per depth. Here the levels stay separate even though each row has a single value.',
}

const cellStyle = {
  display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 42,
  padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', fontFamily: 'monospace',
}

// The queue from front to back. Highlighted nodes are the ones this frame acts on.
function QueueStrip({ queue = [], activeIds }) {
  if (!queue.length) return <p><em>The queue is empty.</em></p>
  const active = activeIds ? [...activeIds] : []
  return <div aria-label="Queue from front to back" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'flex-end', margin: '8px 0' }}>
    <small>Front</small>
    {queue.map((node, index) => {
      const hot = active.includes(node.id)
      return <span key={`${node.id}-${index}`} style={{
        ...cellStyle,
        background: hot ? 'var(--primary)' : 'var(--surface)',
        color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
        fontWeight: hot ? 700 : 400,
      }}>
        <span>{node.val}</span>
        <small style={{ fontSize: '0.7em' }}>#{node.id}</small>
      </span>
    })}
    <small>Back</small>
  </div>
}

// Saved rows, labelled by depth.
function LevelRows({ levels = [] }) {
  if (!levels.length) return <p><em>No levels are saved yet.</em></p>
  return <ol aria-label="Saved levels" style={{ margin: '8px 0', paddingLeft: 20 }}>
    {levels.map((level, depth) => <li key={depth}>Depth {depth}: [{level.join(', ')}]</li>)}
  </ol>
}

// Pairs the phase-specific caption with the frame's own numbers.
function FrameCaption({ frame }) {
  const { phase, remaining = 0, currentLevel = [], message = '' } = frame
  if (phase === 'level-start') return <p>The frozen count is {remaining}, so exactly {remaining} node{remaining === 1 ? '' : 's'} belong to this depth.</p>
  if (phase === 'visit') return <p>The current row is now [{currentLevel.join(', ')}].</p>
  if (phase === 'enqueue') return <p>{message}</p>
  if (phase === 'level-done') return <p>The saved result has {frame.levels.length} row{frame.levels.length === 1 ? '' : 's'}.</p>
  return null
}

// One scene for one frame: the real tree and queue from the run, then the sentence for this step.
function FrameScene({ frame, text }) {
  return <>
    <p>{text}</p>
    <LevelOrderScene step={frame} />
    <QueueStrip queue={frame.queue} activeIds={frame.activeIds} />
    <FrameCaption frame={frame} />
  </>
}

// Builds the list of beats for one scene. Each beat points at one frame of the run.
export function getLearningSteps({ scene, run }) {
  if (!run?.frames) return []
  const id = scene.id
  const filter = SCENE_FILTERS[id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({
      title: scene.title,
      narration: `${SCENE_TEXT[id]} ${frame.why ?? frame.message}`,
      frame,
    }))
  }
  if (id === 'intuition-fifo') {
    return run.frames
      .filter(frame => (frame.phase === 'visit' || frame.phase === 'enqueue') && frame.queue.length >= 2)
      .map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[id]} ${frame.why ?? frame.message}`, frame }))
  }
  const text = SCENE_TEXT[id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id
  const text = SCENE_TEXT[id] ?? scene.title

  if (id === 'input-output' || id === 'expected-answer' || id === 'req-levels') return <>
    <p>{text}</p>
    <LevelRows levels={run?.result ?? []} />
  </>

  if (id in EDGE_INPUTS) {
    const sample = buildTrace(JSON.stringify(EDGE_INPUTS[id]))
    const last = sample.frames.at(-1)
    return <>
      <p>{text}</p>
      <LevelOrderScene step={last} />
      <LevelRows levels={sample.result} />
    </>
  }

  const filter = SCENE_FILTERS[id] ?? (id === 'intuition-fifo' ? frame => (frame.phase === 'visit' || frame.phase === 'enqueue') && frame.queue.length >= 2 : null)
  if (filter) {
    const frame = beat?.frame ?? run?.frames?.find(filter)
    if (!frame) return <p>This step does not run for the current input.</p>
    return <FrameScene frame={frame} text={text} />
  }

  return <p>{text}</p>
}
