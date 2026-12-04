// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { SCENE_TEXT, IMPLEMENTATION_PHASES, edgeExamples, traceFor } from './learningSteps.js'

export { getLearningSteps } from './learningSteps.js'

function ComplementTable({ run }) {
  const k = run.input.k
  return <table className="guided-table">
    <thead><tr><th>Position</th><th>Value</th><th>Partner needed</th></tr></thead>
    <tbody>{run.input.nums.map((value, index) => <tr key={index}>
      <td>{index}</td><td>{value}</td><td>{k - value}</td>
    </tr>)}</tbody>
  </table>
}

function CountChips({ counts }) {
  if (!counts?.length) return <small>nothing waiting</small>
  return <div className="guided-learning__pieces">{counts.map(entry => <span key={entry.value} className="guided-learning__piece">{entry.value} × {entry.count}</span>)}</div>
}

function EdgeExample({ scene }) {
  const example = edgeExamples.find(item => item.sceneId === scene.id)
  if (!example) return null
  const answer = traceFor(example.input).result
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <pre>{example.input}</pre>
    <p>Operations for this example: <output>{answer}</output></p>
  </section>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const phase = IMPLEMENTATION_PHASES[id]

  if (phase) {
    const frames = run.frames.filter(frame => frame.phase === phase)
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      <CountChips counts={frame.snapshot.counts} />
    </li>)}</ol>
  }

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>Target sum <strong>{run.input.k}</strong> over {run.input.nums.length} numbers.</p>
    {id === 'input-output' && <ComplementTable run={run} />}
    <p>Operations counted for the current input: <output>{run.result}</output></p>
  </>

  if (id === 'req-pair-sum' || id === 'req-use-once' || id === 'req-maximize') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ComplementTable run={run} />
  </>

  if (id.startsWith('intuition-')) return <p>{SCENE_TEXT[id]}</p>

  if (id.startsWith('alt-') || id === 'chosen-strategy') return <p>{SCENE_TEXT[id]}</p>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
