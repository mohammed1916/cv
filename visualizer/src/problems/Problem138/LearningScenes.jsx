// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Each frame already carries the pointer state after its line runs: originalNodes/clonedNodes hold
// next and random keys, and curr/copy/copyHead say which node the line is working on.

// Groups the frames by which part of the code they belong to. Scene ids are local to this file.
export const LEARNING_SCENES = [
  { id: 'setup', title: 'Check the head and start curr', actions: ['check_empty', 'return_none', 'check_head', 'init_curr'] },
  { id: 'interleave', title: 'Splice a clone after each original', actions: ['loop_interleave', 'create_copy', 'link_copy_next', 'link_curr_copy', 'advance_curr', 'complete_phase1'] },
  { id: 'random', title: 'Copy each random pointer through the splice', actions: ['init_random_pass', 'loop_random', 'check_random', 'wire_clone_random', 'advance_random', 'complete_phase2'] },
  { id: 'split', title: 'Split the interleaved list apart', actions: ['init_decouple', 'set_copy_head', 'loop_decouple', 'get_copy', 'restore_orig_next', 'check_copy_next', 'wire_clone_next', 'advance_decouple', 'complete_decouple'] },
  { id: 'return', title: 'Return the copied head', actions: ['return_head'] },
]

const SCENE_TEXT = {
  setup: 'The first lines only check for an empty list and point curr at the head. Nothing is copied yet.',
  interleave: 'Each original gets a clone placed directly after it. Read the bottom row as the clones, each one linked from its original.',
  random: 'Each clone copies its random target from the original. The clone of the target is found through the original pointer that was just spliced.',
  split: 'Originals are given back their own next node, and the clones are chained together. Both lists stand alone at the end.',
  return: 'The first clone is the head of the copied list, and it is returned.',
}

const chipStyle = {
  minWidth: 64, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
  border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 2,
  background: 'var(--surface)', color: 'var(--text)',
}
const activeStyle = { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }
const dimStyle = { opacity: 0.45 }

// Turns a frame key into words: "orig-3" is node 3, "clone-3" is the copy of node 3, null is None.
function label(key) {
  if (key === null || key === undefined) return 'None'
  const [kind, index] = key.split('-')
  return kind === 'clone' ? `copy ${index}` : `node ${index}`
}

function Row({ title, nodes, isCopy, frame }) {
  if (!nodes.length) return <p><em>empty list</em></p>
  const activeIndex = isCopy ? frame.copy : frame.curr
  return <div aria-label={title} style={{ margin: '6px 0' }}>
    <strong>{title}</strong>
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'flex-start', marginTop: 4 }}>
      {nodes.map((node, i) => {
        const absent = isCopy && !node.created
        const isActive = activeIndex === i || (isCopy && frame.copyHead === i)
        const caption = isActive ? (isCopy && frame.copy === i ? 'copy' : (isCopy ? 'head' : 'curr')) : ''
        return <span key={i} style={{ ...chipStyle, ...(isActive ? activeStyle : {}), ...(absent ? dimStyle : {}) }}>
          <span>{isCopy ? `copy ${i}` : `node ${i}`}</span>
          <span>val {node.val}</span>
          <small>next: {absent ? 'not made' : label(node.nextKey)}</small>
          <small>random: {absent ? 'not made' : label(node.randomKey)}</small>
          {caption && <small>{caption}</small>}
        </span>
      })}
    </div>
  </div>
}

// Both lists for one frame: originals on top, the copied list underneath.
function ListState({ frame }) {
  return <>
    <Row title="Original list" nodes={frame.originalNodes} isCopy={false} frame={frame} />
    <Row title="Copied list" nodes={frame.clonedNodes} isCopy={true} frame={frame} />
  </>
}

function frameFor(run, scene) {
  const entry = LEARNING_SCENES.find(item => item.id === scene.id)
  if (!entry || !run) return []
  return run.frames.filter(frame => entry.actions.includes(frame.action))
}

// One step per frame of the scene: the reason for that line, then the lists as the line leaves them.
export function getLearningSteps({ scene, run }) {
  return frameFor(run, scene).map(frame => ({ title: scene.title, narration: frame.why, frame }))
}

export default function LearningScenes({ scene, run }) {
  const frames = frameFor(run, scene)
  if (!SCENE_TEXT[scene.id]) return <p>{scene.title}</p>
  if (!frames.length) return <>
    <p>{SCENE_TEXT[scene.id]}</p>
    <p>This step does not run for the current input.</p>
  </>
  return <>
    <p>{SCENE_TEXT[scene.id]}</p>
    <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.why}</p>
      <ListState frame={frame} />
    </li>)}</ol>
  </>
}
