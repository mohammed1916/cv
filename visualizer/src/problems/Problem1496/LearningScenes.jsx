import { getLearningSteps, traceFor, EDGE_CASES } from './learningSteps.js'

// Scene visuals for the guided story. Edge scenes show their fixed walk; step scenes show the real run.
function WalkStrip({ trace, current }) {
  const visited = trace.frames.at(-1).snapshot.visited
  return <div className="guided-learning__pieces" aria-label="Visited positions">
    {visited.map(p => <span key={p} className="guided-learning__piece" data-tone={p === current ? 'current' : undefined}>({p})</span>)}
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const edge = EDGE_CASES.find(e => e.id === scene.id)
  if (edge) {
    const trace = beat?.run ?? traceFor(edge.path)
    return <>
      <p>Path <code>{JSON.stringify(edge.path)}</code></p>
      <WalkStrip trace={trace} />
      <p role="status">Result: {String(trace.result)}</p>
    </>
  }
  if (scene.id === 'problem-input-output') return <>
    <p>Input path <code>{JSON.stringify(run.input)}</code>; result {String(run.result)}.</p>
  </>
  if (beat?.step) return <>
    <p role="status">{beat.narration}</p>
    <WalkStrip trace={run} current={`${beat.step.snapshot.x},${beat.step.snapshot.y}`} />
  </>
  return <p>{beat?.narration ?? getLearningSteps({ scene, run })[0]?.narration}</p>
}

export { getLearningSteps }
