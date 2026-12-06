// Guided-story scenes for Redundant Connection. Every beat carries a real frame from buildTrace in algorithm.js,
// and the picture reuses the normal-view RedundantConnectionScene so the story and the workspace show the same state.
import RedundantConnectionScene from './RedundantConnectionScene'

// Scene ids may be the trace phase ids or a few descriptive aliases; each maps to the phases it walks through.
const PHASES_BY_SCENE = {
  init: ['init'], setup: ['init'], start: ['init'],
  check: ['check'], find: ['check'], roots: ['check'],
  union: ['union'], merge: ['union'],
  done: ['done'], result: ['done'], answer: ['done'],
  walkthrough: ['init', 'check', 'union', 'done'], trace: ['init', 'check', 'union', 'done'],
}

const LEAD = {
  init: 'Before any edge is read, every node is a one-node group that is its own root.',
  check: 'For the next edge in input order, climb parent links from each end until reaching a node that points to itself.',
  union: 'The two ends sit in different groups, so this edge links them without forming a loop. The shorter tree hangs under the taller one.',
  done: 'The two ends already reach the same root, so there is already a path between them. Adding this edge would close a loop, so it is the extra edge.',
}

// Groups of nodes that share a root in this frame, so the narration can name what merged.
function groupsOf(frame) {
  const groups = new Map()
  for (let node = 1; node < frame.parent.length; node++) {
    let root = node
    while (frame.parent[root] !== root) root = frame.parent[root]
    if (!groups.has(root)) groups.set(root, [])
    groups.get(root).push(node)
  }
  return groups
}

function narrate(frame) {
  const lead = LEAD[frame.phase] ?? ''
  if (frame.phase === 'union' && frame.roots) {
    const [ru, rv] = frame.roots
    const top = frame.parent[ru] === ru ? ru : rv
    const members = groupsOf(frame).get(top) ?? []
    return `${lead} ${frame.message} Root ${top} now leads the group {${members.join(', ')}}.`
  }
  return `${lead} ${frame.message}`
}

export function getLearningSteps({ scene, run }) {
  if (!run?.frames?.length) return []
  const phases = PHASES_BY_SCENE[scene?.id]
  if (!phases) return []
  return run.frames
    .filter(frame => phases.includes(frame.phase))
    .map(frame => ({ title: scene.title, narration: narrate(frame), frame }))
}

// Current groups as chips, one per root, so a learner sees the forest rather than only parent numbers.
function GroupChips({ frame }) {
  const groups = [...groupsOf(frame).entries()]
  const touched = frame.roots ?? []
  return <div aria-label="Groups by root" style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
    {groups.map(([root, members]) => <span key={root} style={{
      fontFamily: 'monospace', fontSize: 12, padding: '4px 8px', borderRadius: 6,
      border: touched.includes(root) ? '2px solid #0ea5e9' : '1px solid var(--border)',
      background: 'var(--surface)', color: 'var(--text)',
    }}>root {root}: {'{'}{members.join(', ')}{'}'}</span>)}
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  if (!run?.frames?.length) return <p>Run an input to see this scene.</p>
  const frame = beat?.frame ?? (PHASES_BY_SCENE[scene?.id] ? run.frames.find(f => PHASES_BY_SCENE[scene.id].includes(f.phase)) : null)
  if (!frame) return <p>{scene?.description || scene?.title || 'This step does not occur for the current input.'}</p>
  return <div style={{ display: 'grid', gap: 10 }}>
    <p style={{ margin: 0 }}><strong>{frame.message}</strong></p>
    <GroupChips frame={frame} />
    <RedundantConnectionScene run={run} step={frame} />
    {frame.phase === 'done' && <p style={{ margin: 0 }}>Answer for this input: <output>{JSON.stringify(run.result)}</output></p>}
  </div>
}
