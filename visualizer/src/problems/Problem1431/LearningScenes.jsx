// Scenes for the guided story. Requirement scenes show their fixed example; other scenes show the current run.
import { buildTrace } from './algorithm'
import { edgeExamples, EDGE_SCENES, getLearningSteps } from './learningSteps'

export { getLearningSteps }

const EDGE_KEY = Object.fromEntries(Object.entries(EDGE_SCENES).map(([id, { example }]) => [id, example]))

// One row per child: the count, the count after the extra, and the flag once it is known.
function ChildTable({ input, flags = [], current = null, best }) {
  return <table className="guided-table">
    <thead><tr><th>Child</th><th>Count</th><th>Count + extra</th><th>Flag</th></tr></thead>
    <tbody>{input.candies.map((count, child) => <tr key={child} aria-current={current === child ? 'step' : undefined}
      style={{ fontWeight: current === child ? 700 : 400 }}>
      <td>{child}</td><td>{count}</td><td>{count + input.extraCandies}{best !== undefined && count + input.extraCandies >= best ? ' (at least the bar)' : ''}</td>
      <td>{child < flags.length ? String(flags[child]) : '—'}</td>
    </tr>)}</tbody>
  </table>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const edgeKey = EDGE_KEY[id]
  if (edgeKey) {
    const input = edgeExamples[edgeKey]
    const trace = buildTrace(input)
    return <>
      <p>Example: candies {JSON.stringify(input.candies)}, extra {input.extraCandies}. Greatest original count: <strong>{trace.frames[1].snapshot.best}</strong>.</p>
      <ChildTable input={input} flags={trace.result} best={trace.frames[1].snapshot.best} />
      <p role="status">Flags: {JSON.stringify(trace.result)}</p>
    </>
  }
  if (!run) return null
  const best = Math.max(...run.input.candies)
  if (id === 'input-output') return <>
    <p>{run.input.candies.length} children, extra candies {run.input.extraCandies}.</p>
    <ChildTable input={run.input} best={best} />
  </>
  if (id === 'expected-flags') return <>
    <p>Greatest original count: <strong>{best}</strong>. Flag = count + extra is at least {best}.</p>
    <ChildTable input={run.input} flags={run.result} best={best} />
  </>
  if (id === 'walkthrough') return <p role="status">{beat?.step?.message ?? 'Walk through the trace one frame at a time.'}</p>
  if (id.startsWith('impl-')) {
    const current = beat?.step?.snapshot?.current ?? null
    const flags = beat?.step?.snapshot?.flags ?? []
    return <>
      <ChildTable input={run.input} flags={flags} current={current} best={best} />
      <p role="status">{beat?.step?.message ?? 'Nothing is tested yet.'}</p>
    </>
  }
  return <ChildTable input={run.input} flags={run.result} best={best} />
}
