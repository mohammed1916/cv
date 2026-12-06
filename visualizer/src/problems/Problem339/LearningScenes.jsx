// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildNodes, phases } from './algorithm'

const PHASE_TEXT = {
  init: 'Start by calling the walk on the outer list with depth 1. Every element of the outer list sits one level inside it.',
  visit: 'Look at the next element. An integer is weighed at the current depth, and a nested list is entered instead of being weighed.',
  update: 'An integer adds value × depth to the running total. Its weight depends only on how many lists enclose it.',
  recurse: 'A nested list is searched with depth one greater, so every number inside it is weighed one level deeper.',
  done: 'Every element has been visited, so the running total is the final weighted depth sum.',
}

const framesFor = (run, phase) => run.frames.filter(frame => frame.phase === phase)

// The nested list drawn as bracketed groups. The element at the current step is highlighted, and integers
// already counted show their contribution.
function Tree({ run, current }) {
  const nodes = buildNodes(run.input)
  if (!nodes.length) return <p><em>The list is empty, so the sum is 0.</em></p>
  const render = node => {
    if (node.type === 'int') {
      const done = current?.contributions?.[node.id]
      const active = current?.nodeId === node.id
      return <span key={node.id} aria-label={`Integer ${node.value} at depth ${node.depth}`}
        style={{ display: 'inline-flex', gap: 6, alignItems: 'center', margin: 3, padding: '4px 8px', borderRadius: 6,
          border: '1px solid var(--border)', fontFamily: 'monospace', fontWeight: active ? 700 : 400,
          background: active ? 'var(--primary)' : done ? 'var(--surface)' : 'transparent',
          color: active ? 'var(--on-primary, #fff)' : 'var(--text)' }}>
        <span>{node.value}</span>
        <small>depth {node.depth}</small>
        {done && <small>= {done.contribution}</small>}
      </span>
    }
    const active = current?.nodeId === node.id
    return <span key={node.id} aria-label={`List at depth ${node.depth}`}
      style={{ display: 'inline-block', margin: 3, padding: '4px 6px', borderRadius: 6,
        border: '1px dashed var(--border)', background: active ? 'var(--surface)' : 'transparent' }}>
      <small>list, depth {node.depth} [ </small>
      {node.children.map(render)}
      <small> ]</small>
    </span>
  }
  return <div aria-label="Nested list" style={{ margin: '8px 0', lineHeight: 2.2 }}>{nodes.map(render)}</div>
}

function Total({ value }) {
  return <p>Running total: <output>{value}</output></p>
}

// One step per matching frame, so the learner sees each decision of that phase in turn.
function PhaseScene({ run, phase }) {
  const frames = framesFor(run, phase)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <>
    <p>{PHASE_TEXT[phase]}</p>
    <ol>{frames.map((frame, index) => <li key={index}>
      <Tree run={run} current={frame} />
      <p>{frame.message}</p>
      <Total value={frame.total} />
    </li>)}</ol>
  </>
}

// The full walk: one row per step of the trace, so the whole recursion can be read at once.
function FullWalk({ run }) {
  return <>
    <p>{PHASE_TEXT.done}</p>
    <ol>{run.frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      <Total value={frame.total} />
    </li>)}</ol>
  </>
}

// The input and expected answer: the nested list and its weighted depth sum.
function Outcome({ run }) {
  const last = run.frames[run.frames.length - 1]
  return <>
    <Tree run={run} current={null} />
    <p>Weighted depth sum for the current input: <output>{run.result}</output></p>
    {last && <p>{last.why}</p>}
  </>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  if (phases.some(phase => phase.id === scene.id)) {
    return framesFor(run, scene.id).map(frame => ({ title: scene.title, narration: `${PHASE_TEXT[scene.id]} ${frame.why}`, frame }))
  }
  return [{ title: scene.title, narration: 'Walk the list depth-first and add each integer times its depth.' }]
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (phases.some(phase => phase.id === id)) return <PhaseScene run={run} phase={id} />

  if (id === 'input-output' || id === 'expected-answer') return <Outcome run={run} />

  return <>
    <p>Walk the list depth-first and add each integer times its depth.</p>
    <FullWalk run={run} />
  </>
}
