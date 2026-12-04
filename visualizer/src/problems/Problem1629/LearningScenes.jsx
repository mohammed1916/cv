import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

// Press table: one row per press, with the duration that the scan compares.
function PressTable({ run, activeIndex }) {
  const { releaseTimes, keysPressed } = run.input
  return <table className="guided-table">
    <thead><tr><th>Press</th><th>Key</th><th>Released at</th><th>Lasted</th></tr></thead>
    <tbody>{releaseTimes.map((release, i) => <tr key={i} aria-current={i === activeIndex ? 'step' : undefined}>
      <td>{i + 1}</td><td>{keysPressed[i]}</td><td>{release}</td><td>{run.durations[i]}</td>
    </tr>)}</tbody>
  </table>
}

export default function LearningScenes({ scene, beat, run }) {
  // Edge scenes show their own example, so the edge is visible even on a different input.
  if (edgeExamples[scene.id]) {
    const edgeRun = buildTrace(parseInput(edgeExamples[scene.id]))
    return <>
      <p>Example input: release times {edgeRun.input.releaseTimes.join(', ')}; keys {edgeRun.input.keysPressed}.</p>
      <PressTable run={edgeRun} activeIndex={-1} />
      <p role="status">Answer: {edgeRun.result}</p>
    </>
  }
  if (beat?.step) {
    const { step } = beat
    return <>
      <PressTable run={run} activeIndex={step.index} />
      <p role="status">Slowest so far: {step.snapshot.best} ({step.snapshot.bestDuration}).</p>
    </>
  }
  return <PressTable run={run} activeIndex={-1} />
}
