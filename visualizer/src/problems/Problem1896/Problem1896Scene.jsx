// Expression characters with the group being priced highlighted, and the prices computed so far.
export default function Problem1896Scene({ run, step }) {
  if (!run || !step) {
    return <section aria-label="Expression pricing"><p>Press Play to price each part of the expression.</p></section>
  }
  const { expression } = run.input
  const [from, to] = step.span ?? [0, 0]
  return (
    <section aria-label="Expression pricing">
      <div role="group" aria-label="Expression characters" style={{ display: 'flex', flexWrap: 'wrap', gap: 4, fontFamily: 'monospace', fontSize: 20 }}>
        {[...expression].map((ch, i) => {
          const inside = i >= from && i < to
          return <span key={i} style={{ padding: '2px 6px', borderRadius: 4, background: inside ? 'rgba(190, 24, 93, 0.22)' : 'transparent', fontWeight: inside ? 700 : 400 }}>{ch}</span>
        })}
      </div>
      <table aria-label="Prices of groups so far" style={{ marginTop: 12, borderCollapse: 'collapse' }}>
        <thead><tr><th>Group</th><th>Value</th><th>Cost to 0</th><th>Cost to 1</th></tr></thead>
        <tbody>{step.nodes.map((node, i) => (
          <tr key={i} data-current={i === step.nodes.length - 1 ? 'yes' : undefined}>
            <td>{node.label}</td><td>{node.value}</td><td>{node.cost[0]}</td><td>{node.cost[1]}</td>
          </tr>
        ))}</tbody>
      </table>
    </section>
  )
}
