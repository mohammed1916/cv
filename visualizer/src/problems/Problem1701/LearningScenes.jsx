// Scenes for the guided story. Every picture is drawn from the same trace frames the walkthrough uses.
import { getLearningSteps, EDGE_EXAMPLES } from './learningSteps.js'
import { buildTrace, parseInput } from './algorithm.js'

export { getLearningSteps }

const DEFAULT_INPUT = '[[2,4],[3,2],[9,1]]'

// One row per customer on a shared time axis. Light bar = queue wait, dark bar = cooking,
// the dot = arrival. The highlighted row is the order the current code line works on.
function Timeline({ orders, highlight = -1, clock }) {
  if (!orders.length) return <p><small>No orders have been served yet. The chef is free at time {clock ?? 0}.</small></p>
  const span = Math.max(1, ...orders.map(o => o.finish))
  const pct = t => `${(t / span) * 100}%`
  return <figure aria-label="Chef timeline" style={{ margin: '8px 0' }}>
    {orders.map((o, i) => {
      const hot = i === highlight
      return <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '4px 0', fontWeight: hot ? 700 : 400 }}>
        <span style={{ width: 90, fontFamily: 'monospace' }}>Customer {i + 1}</span>
        <div style={{ position: 'relative', flex: 1, height: 16, borderRadius: 4, background: 'var(--surface)', border: '1px solid var(--border)' }}>
          <div title="queue wait" style={{ position: 'absolute', left: pct(o.arrival), width: pct(o.start - o.arrival), top: 0, bottom: 0, background: 'var(--border)', opacity: hot ? 1 : 0.6 }} />
          <div title="cooking" style={{ position: 'absolute', left: pct(o.start), width: pct(o.finish - o.start), top: 0, bottom: 0, background: hot ? 'var(--primary)' : 'var(--primary)', opacity: hot ? 1 : 0.55 }} />
          <div title="arrival" style={{ position: 'absolute', left: pct(o.arrival), top: -3, bottom: -3, width: 2, background: 'var(--text)' }} />
        </div>
        <span style={{ width: 150, fontFamily: 'monospace' }}>arr {o.arrival}, done {o.finish}, wait {o.wait}</span>
      </div>
    })}
    <figcaption><small>Axis runs from time 0 to {span}. Light = queue wait, dark = cooking, line = arrival.{clock !== undefined ? ` Chef is free at ${clock}.` : ''}</small></figcaption>
  </figure>
}

function EdgeTable({ orders }) {
  return <table className="waiting-time-view" aria-label="Edge example orders">
    <thead><tr><th>Order</th><th>Arrives</th><th>Starts</th><th>Done</th><th>Waits</th></tr></thead>
    <tbody>{orders.map((o, i) => <tr key={i}><td>{i + 1}</td><td>{o.arrival}</td><td>{o.start}</td><td>{o.finish}</td><td>{o.wait}</td></tr>)}</tbody>
  </table>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const edge = EDGE_EXAMPLES[id]
  const trace = edge ? buildTrace(parseInput(edge)) : (run ?? buildTrace(parseInput(DEFAULT_INPUT)))
  const orders = trace.frames.at(-1).snapshot.orders

  if (id === 'impl-start' || id === 'impl-cook' || id === 'impl-wait' || id === 'impl-done') {
    const phase = { 'impl-start': 'start', 'impl-cook': 'cook', 'impl-wait': 'wait', 'impl-done': 'done' }[id]
    const frames = trace.frames.filter(f => f.phase === phase)
    return <ol>{frames.map((frame, k) => <li key={k}>
      <p>{frame.message}</p>
      <Timeline orders={frame.snapshot.orders} highlight={frame.index} clock={frame.snapshot.current} />
      <p><small>Running total: {frame.snapshot.total}{frame.result !== undefined ? ` · average ${frame.result}` : ''}</small></p>
    </li>)}</ol>
  }

  if (edge) return <>
    <Timeline orders={orders} />
    <EdgeTable orders={orders} />
  </>

  if (id === 'walkthrough') return <Timeline orders={orders} />

  return <Timeline orders={orders} clock={trace.frames.at(-1).snapshot.current} />
}
