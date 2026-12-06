// Guided-story scenes for Problem 637. Every beat is one frame of the real trace from buildTrace.

const PHASE_OF_SCENE = { start: 'start', visit: 'visit', inspect: 'visit', level: 'level', update: 'level', done: 'done' }

// Values by node id, read from the same tree the trace walked.
function valuesById(root) {
  const map = new Map()
  const queue = root ? [root] : []
  for (let i = 0; i < queue.length; i++) {
    const node = queue[i]
    map.set(node.id, node.value)
    if (node.left) queue.push(node.left)
    if (node.right) queue.push(node.right)
  }
  return map
}

const fmt = n => Number.isInteger(n) ? String(n) : Number(n.toFixed(5)).toString()

function narrate(frame, position, values, rootValue) {
  const count = frame.levelIds.length
  if (frame.phase === 'start') {
    return { title: 'Root', narration: `Level 0 holds only the root, value ${rootValue}. Its average is that single value.` }
  }
  if (frame.phase === 'visit') {
    const value = values.get(frame.current)
    return { title: `Level ${frame.depth}: node ${position} of ${count}`, narration: `Add the value ${value} from node ${frame.current}. The running sum for level ${frame.depth} is now ${frame.running}, with ${position} of ${count} nodes counted.` }
  }
  if (frame.phase === 'level') {
    const average = frame.running / count
    return { title: `Level ${frame.depth} average`, narration: `Every node on level ${frame.depth} has been added. Divide the sum ${frame.running} by the count ${count} to get ${fmt(average)}. The children of this level become the next level.` }
  }
  return { title: 'Finished', narration: `The next level is empty, so the walk stops. The averages from the root down are ${frame.averages.map(fmt).join(', ')}.` }
}

// One beat per trace frame in the scene's phase. Each beat carries the frame it was drawn from.
export function getLearningSteps({ scene, run }) {
  if (!scene || !run) return []
  const phase = PHASE_OF_SCENE[scene.id]
  if (!phase) return [{ title: scene.title ?? scene.id, narration: scene.title ?? scene.id, frame: null }]
  const values = valuesById(run.root)
  const frames = run.frames.filter(frame => frame.phase === phase)
  let position = 0
  return frames.map(frame => {
    if (frame.phase === 'visit') position = frame.levelIds.indexOf(frame.current) + 1
    const text = narrate(frame, position, values, run.root?.value)
    return { title: text.title, narration: text.narration, frame }
  })
}

export default function LearningScenes({ scene, beat, run }) {
  if (!run) return <p role="status">Enter valid input to see this scene.</p>
  const frame = beat?.frame
  if (!frame) return <p role="status">{beat?.narration ?? 'Nothing to show for this step.'}</p>
  const values = valuesById(run.root)
  const count = frame.levelIds.length
  return <>
    <p>Level <strong>{frame.depth}</strong> has {count} node{count === 1 ? '' : 's'}.</p>
    <div role="img" aria-label={`Level ${frame.depth} nodes`} style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {frame.levelIds.map(id => {
        const done = frame.seen.includes(id) && (frame.phase !== 'visit' || id !== frame.current)
        const current = frame.current === id
        return <div key={id} style={{ minWidth: 44, padding: '4px 8px', fontFamily: 'monospace', textAlign: 'center', color: 'var(--text)', border: '1px solid var(--border)', background: current ? 'var(--surface2)' : done ? 'color-mix(in srgb, var(--success) 35%, var(--surface2))' : 'var(--surface)' }}>
          {values.get(id)}
        </div>
      })}
    </div>
    {frame.phase !== 'done' && <p>Running sum: <strong>{frame.running}</strong></p>}
    {frame.averages.length > 0 && <p>Averages so far: <code>[{frame.averages.map(fmt).join(', ')}]</code></p>}
  </>
}
