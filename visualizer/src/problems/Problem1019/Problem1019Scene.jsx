// Draws one frame of the waiting-stack walk: the list with each node's answer, and the stack of waiting nodes.
export default function Problem1019Scene({ step }) {
  const box = (active, done) => ({
    display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 46, padding: '6px 4px', margin: 3,
    borderRadius: 8, border: '1px solid #94a3b8', background: active ? '#ddd6fe' : done ? '#e9d5ff' : '#f8fafc', fontSize: 14,
  })
  const values = step.values
  return <div style={{ padding: 12 }}>
    <div style={{ fontSize: 13, color: '#475569', marginBottom: 6 }}>Linked list, read left to right</div>
    <div style={{ display: 'flex', flexWrap: 'wrap' }}>
      {values.map((v, i) => <div key={i} style={box(step.index === i, step.answer[i] !== 0)}>
        <span style={{ fontSize: 11, color: '#64748b' }}>node {i}</span>
        <strong>{v}</strong>
        <span style={{ fontSize: 11 }}>next: {step.answer[i] || 0}</span>
      </div>)}
    </div>
    <div style={{ marginTop: 12, fontSize: 13, color: '#475569' }}>Waiting stack (top at right)</div>
    <div style={{ display: 'flex', flexWrap: 'wrap', minHeight: 40 }} aria-label="stack">
      {step.stack.length === 0 && <span style={{ color: '#94a3b8', fontSize: 13 }}>empty</span>}
      {step.stack.map((node, k) => <div key={k} style={box(step.popped === node, false)}>
        <span style={{ fontSize: 11, color: '#64748b' }}>node {node}</span>
        <strong>{values[node]}</strong>
      </div>)}
    </div>
  </div>
}
