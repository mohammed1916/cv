// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// Scene ids for the guided story. Wire these into storyGuide.guidedTutorial when it is added.
export const LEARNING_SCENES = [
  { id: 'req-regroup', title: 'What has to change' },
  { id: 'req-positions', title: 'Odd and even positions' },
  { id: 'edge-short', title: 'Fewer than two nodes' },
  { id: 'impl-start', title: 'Start two chains' },
  { id: 'impl-rewire', title: 'Rewire one pair' },
  { id: 'impl-join', title: 'Join the chains' },
  { id: 'impl-done', title: 'Read the result' },
]

const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-rewire': frame => frame.phase === 'rewire',
  'impl-join': frame => frame.phase === 'join',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Keep the first node as odd and the second as even, and save the even head before any pointer moves.',
  'impl-rewire': 'Each pass makes three pointer moves: odd skips the even node, even skips the odd node, and the loop checks whether another pair exists.',
  'impl-join': 'After the loop, the last odd node points to the saved even head, so the even chain follows the odd chain.',
  'impl-done': 'The head is returned. Walking next pointers from the head gives odd positions first, then even positions.',
}

const SCENE_TEXT = {
  'req-regroup': 'The result keeps the original order inside each group. Nodes at odd positions (1st, 3rd, 5th, ...) come first, then nodes at even positions. Only next pointers change; the values are not moved.',
  'edge-short': 'A list with no node, or one node, has nothing to regroup. The early return sends the head back unchanged, so the loop never reads a next pointer that does not exist.',
}

// Authored sample input for the short-list scene. It is not a statement example.
const SHORT_SAMPLE = '{"values":[7]}'

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({
      title: scene.title,
      narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`,
      frame,
    }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

// Indices whose next pointer differs from the previous frame. These are the pointers this step changed.
function changedPointers(frames, frame) {
  const at = frames.indexOf(frame)
  if (at <= 0) return new Set()
  const before = frames[at - 1].next
  const changed = new Set()
  frame.next.forEach((target, index) => { if (target !== before[index]) changed.add(index) })
  return changed
}

function NodeRow({ values, frame, changed }) {
  const markers = index => [
    frame.odd === index ? 'odd' : null,
    frame.even === index ? 'even' : null,
    frame.evenHead === index ? 'even head' : null,
  ].filter(Boolean)
  return <div aria-label="Nodes by original position" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {values.map((value, index) => {
      const target = frame.next[index]
      const isOdd = index % 2 === 0
      return <div key={index} style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 60, padding: 6, borderRadius: 6,
        border: changed.has(index) ? '2px solid var(--primary)' : '1px solid var(--border)',
        borderTop: `3px solid ${isOdd ? '#0ea5e9' : '#f59e0b'}`, background: 'var(--surface)', color: 'var(--text)',
      }}>
        <small>#{index + 1} {isOdd ? 'odd' : 'even'}</small>
        <strong>{value}</strong>
        <small>next: {target === -1 || target === null ? 'null' : `#${target + 1}`}</small>
        <span style={{ display: 'flex', gap: 2, flexWrap: 'wrap', justifyContent: 'center', minHeight: 14 }}>
          {markers(index).map(mark => <b key={mark} style={{ fontSize: 10, padding: '0 3px', borderRadius: 3, background: '#e5e7eb', color: '#111827' }}>{mark}</b>)}
        </span>
      </div>
    })}
  </div>
}

function ChainLine({ values, next, label }) {
  const chain = []
  for (let cursor = values.length ? 0 : -1; cursor !== -1 && chain.length <= values.length; cursor = next[cursor]) chain.push(cursor)
  if (!chain.length) return <p><em>empty list</em></p>
  return <div aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 4 }}>
    <span>{label}:</span>
    {chain.map((index, position) => <span key={`${index}-${position}`}>
      <span style={{ fontFamily: 'monospace', fontWeight: 700, padding: '3px 7px', borderRadius: 4, border: '1px solid var(--border)' }}>{values[index]}</span>
      {position < chain.length - 1 && <span> → </span>}
    </span>)}
  </div>
}

function ImplementationScene({ scene, run, beat }) {
  const frames = run.frames.filter(IMPLEMENTATION_FILTERS[scene.id])
  if (!frames.length) return <p>This step does not run for the current input.</p>
  const shown = beat?.frame && frames.includes(beat.frame) ? [beat.frame] : frames
  const values = run.input.values
  return <ol style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
    {shown.map((frame, index) => <li key={index}>
      <NodeRow values={values} frame={frame} changed={changedPointers(run.frames, frame)} />
      <div style={{ marginTop: 8 }}><ChainLine values={values} next={frame.next} label="Chain from head" /></div>
      <p>{frame.why}</p>
    </li>)}
  </ol>
}

function PositionScene({ run }) {
  const values = run.input.values
  const odd = values.filter((_, i) => i % 2 === 0)
  const even = values.filter((_, i) => i % 2 === 1)
  if (!values.length) return <p>The list is empty, so there are no positions to group.</p>
  return <>
    <p>Original positions, grouped by parity:</p>
    <p><strong>odd positions:</strong> {odd.join(', ')}</p>
    <p><strong>even positions:</strong> {even.length ? even.join(', ') : 'none'}</p>
    <p>Expected order after the regroup: <output>{[...odd, ...even].join(', ')}</output></p>
  </>
}

function ShortListScene() {
  const sample = buildTrace(parseInput(SHORT_SAMPLE))
  return <>
    <p>{SCENE_TEXT['edge-short']}</p>
    <p>Sample with one node: returned as <output>{sample.result.join(', ')}</output>, unchanged.</p>
  </>
}

export default function LearningScenes({ scene, run, beat }) {
  if (scene.id in IMPLEMENTATION_FILTERS) return <ImplementationScene scene={scene} run={run} beat={beat} />
  if (scene.id === 'req-positions') return <PositionScene run={run} />
  if (scene.id === 'edge-short') return <ShortListScene />
  return <p>{SCENE_TEXT[scene.id] ?? ''}</p>
}
