// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { getLearningSteps, edgeExamples } from './learningSteps.js'

export { getLearningSteps }

// Balloons drawn as a row of cells. Colour letter on top, removal time below.
// The current run is outlined, the pointer j is marked, the kept balloon is filled,
// and balloons already paid for are struck through.
function BalloonRow({ input, snapshot = {}, showRemoved = true }) {
  const { colors, neededTime } = input
  const { start = -1, end = -1, j = -1, best = -1, removed = [] } = snapshot
  const removedSet = new Set(showRemoved ? removed : [])
  return <div aria-label="Balloons" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {[...colors].map((letter, k) => {
      const hi = end >= 0 ? end : j
      const inRun = start >= 0 && hi >= start && k >= start && k <= hi
      const kept = k === best
      const gone = removedSet.has(k)
      return <div key={k} style={{
        width: 46, textAlign: 'center', fontFamily: 'monospace', borderRadius: 6, padding: '4px 2px',
        border: inRun ? '2px solid var(--primary)' : '1px solid var(--border)',
        background: kept ? 'var(--primary)' : 'var(--surface)',
        color: kept ? 'var(--on-primary, #fff)' : 'var(--text)',
        opacity: gone ? 0.45 : 1,
        textDecoration: gone ? 'line-through' : 'none',
      }}>
        <div style={{ fontWeight: 700 }}>{letter}</div>
        <div>{neededTime[k]}</div>
        <div style={{ fontSize: 11 }}>{k === j ? 'j' : ''}{k === best ? ' keep' : ''}</div>
        <div style={{ fontSize: 11 }}>{k}</div>
      </div>
    })}
  </div>
}

// Runs as a table, used by the summary scenes.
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
    const max = Math.max(...costs)
    return { ...r, total, max, pay: total - max }
  })
}

function RunTable({ input }) {
  return <table className="guided-table">
    <thead><tr><th>Run</th><th>Indices</th><th>Total</th><th>Keep</th><th>Pay</th></tr></thead>
    <tbody>{runsOf(input).map(r => <tr key={r.from}>
      <td>{r.color}</td><td>{r.from} to {r.to}</td><td>{r.total}</td><td>{r.max}</td><td>{r.pay}</td>
    </tr>)}</tbody>
  </table>
}

// Running total shown as a bar per run: each run contributes its pay.
function PayBars({ input, upTo = Infinity }) {
  const runs = runsOf(input).filter((_, index) => index < upTo)
  const max = Math.max(1, ...runs.map(r => r.total))
  return <div aria-label="Pay per run" style={{ display: 'grid', gap: 4, margin: '8px 0' }}>
    {runs.map(r => <div key={r.from} style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
      <span style={{ fontFamily: 'monospace', width: 90 }}>{r.color} [{r.from}-{r.to}]</span>
      <span style={{ display: 'inline-block', height: 10, width: (r.pay / max) * 160, background: 'var(--primary)', borderRadius: 3 }} />
      <span>pay {r.pay}</span>
    </div>)}
  </div>
}

export default function LearningScenes({ scene, run }) {
  if (!run) return null
  const id = scene.id
  const total = run.result
  const input = run.input

  if (['start', 'group', 'keep', 'remove', 'done'].includes(id)) {
    const frames = run.frames.filter(f => f.phase === id)
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <p role={index === frames.length - 1 ? 'status' : undefined}>{frame.message}</p>
      <BalloonRow input={input} snapshot={frame.snapshot} />
      <p>Running total: <strong>{frame.snapshot?.total ?? 0}</strong></p>
    </li>)}
    </ol>
  }
  if (id === 'input-output') return <>
    <p>{input.colors.length} balloons. Each has a colour letter and a removal time.</p>
    <BalloonRow input={input} snapshot={{}} />
    <RunTable input={input} />
  </>
  if (id === 'expected-result') return <>
    <p>The answer for this input is <strong>{total}</strong>.</p>
    <PayBars input={input} />
  </>
  if (id === 'chosen-strategy') return <>
    <p>For each run: total time minus the kept maximum. Sum over all runs.</p>
    <PayBars input={input} />
  </>
  if (id.startsWith('edge-')) {
    const example = edgeExamples?.[id]
    const shown = example ? JSON.parse(example) : input
    const result = example ? run.result : total
    return <>
      <p>Example input for this case: <code>{JSON.stringify(shown)}</code></p>
      <BalloonRow input={shown} snapshot={{}} />
      <PayBars input={shown} />
      <p>Answer: <strong>{example ? (runsOf(shown).reduce((a, r) => a + r.pay, 0)) : result}</strong></p>
    </>
  }
  if (id === 'req-one-per-run' || id === 'req-keep-costliest' || id === 'keep-maximum') return <>
    <BalloonRow input={input} snapshot={{}} showRemoved={false} />
    <PayBars input={input} />
  </>
  if (id === 'run-boundaries' || id === 'runs-independent' || id === 'req-neighbours-only') return <>
    <BalloonRow input={input} snapshot={{}} showRemoved={false} />
    <RunTable input={input} />
  </>
  return <>
    <BalloonRow input={input} snapshot={{}} showRemoved={false} />
    <RunTable input={input} />
  </>
}
