// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

function runsOf(input) {
  const { colors, neededTime } = input
  const runs = []
  colors.split('').forEach((c, k) => {
    if (k === 0 || c !== colors[k - 1]) runs.push({ color: c, from: k, to: k })
    else runs[runs.length - 1].to = k
  })
  return runs.map(r => {
    const costs = neededTime.slice(r.from, r.to + 1)
    const total = costs.reduce((a, b) => a + b, 0)
    return { ...r, total, max: Math.max(...costs), pay: total - Math.max(...costs) }
  })
}

function RunTable({ run }) {
  return <table className="guided-table">
    <thead><tr><th>Run</th><th>Indices</th><th>Total</th><th>Keep</th><th>Pay</th></tr></thead>
    <tbody>{runsOf(run.input).map(r => <tr key={r.from}>
      <td>{r.color}</td><td>{r.from} to {r.to}</td><td>{r.total}</td><td>{r.max}</td><td>{r.pay}</td>
    </tr>)}</tbody>
  </table>
}

export default function LearningScenes({ scene, run }) {
  if (!run) return null
  const id = scene.id
  const total = run.result

  if (['start', 'group', 'keep', 'remove', 'done'].includes(id)) {
    const latest = run.frames.filter(f => f.phase === id).at(-1)
    return <>
      <p role="status">{latest?.message ?? 'Nothing to show for this step.'}</p>
      <p>Running total: <strong>{latest?.snapshot?.total ?? 0}</strong></p>
    </>
  }
  if (id === 'input-output') return <>
    <p>{run.input.colors.length} balloons. Each has a colour letter and a removal time.</p>
    <RunTable run={run} />
  </>
  if (id === 'expected-result') return <p>The answer for this input is <strong>{total}</strong>.</p>
  if (id === 'chosen-strategy') return <>
    <p>For each run: total time minus the kept maximum. Sum over all runs.</p>
    <RunTable run={run} />
  </>
  if (id.startsWith('edge-')) return <>
    <p>Example input for this case: <code>{JSON.stringify(run.input)}</code></p>
    <RunTable run={run} />
    <p>Answer: <strong>{total}</strong></p>
  </>
  return <RunTable run={run} />
}
