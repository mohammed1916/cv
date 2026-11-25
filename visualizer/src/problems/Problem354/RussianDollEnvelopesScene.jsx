// Unique scene for Problem 354: envelopes plotted as width (x) against height (y), the tails
// array with binary-search pointers, and the nesting chain for the current longest tail.
// It reads only the frame it is given.
export default function RussianDollEnvelopesScene({ run, step }) {
  const pts = step.sorted
  const maxW = Math.max(1, ...pts.map(p => p.w))
  const maxH = Math.max(1, ...pts.map(p => p.h))
  const W = 320, H = 200, pad = 26
  const x = w => pad + (w / (maxW + 1)) * (W - pad * 2)
  const y = h => H - pad - (h / (maxH + 1)) * (H - pad * 2)
  const chainSet = new Set(step.chain)
  return <div className="rde-scene" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
    <section aria-label="Envelopes plotted">
      <h4 style={{ margin: '0 0 6px', fontSize: 12 }}>Envelopes (x = width, y = height), sorted order in brackets</h4>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', maxWidth: W, background: 'var(--surface2)', borderRadius: 6 }} role="img" aria-label="Envelope scatter plot">
        <line x1={pad} y1={H - pad} x2={W - pad} y2={H - pad} stroke="var(--border)" />
        <line x1={pad} y1={pad} x2={pad} y2={H - pad} stroke="var(--border)" />
        {pts.map((p, pos) => {
          const current = step.currentIdx === pos
          const inChain = chainSet.has(pos)
          return <g key={`e-${pos}`}>
            {inChain && <circle cx={x(p.w)} cy={y(p.h)} r={11} fill="#bbf7d0" />}
            <circle cx={x(p.w)} cy={y(p.h)} r={current ? 7 : 5} fill={current ? '#f59e0b' : inChain ? '#16a34a' : '#60a5fa'} />
            <text x={x(p.w) + 8} y={y(p.h) - 6} fontSize="10" fill="var(--text)">[{pos}] {p.w},{p.h}</text>
          </g>
        })}
      </svg>
    </section>
    <section aria-label="Tails array">
      <h4 style={{ margin: '0 0 6px', fontSize: 12 }}>tails: smallest height ending a chain of each length</h4>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', minHeight: 44 }}>
        {step.tails.length === 0 ? <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>empty</span>
          : step.tails.map((entry, k) => {
            const isLeft = step.left === k && step.left !== null
            const isMid = step.mid === k
            return <div key={`t-${k}`} style={{ minWidth: 52, padding: '6px 8px', borderRadius: 6, textAlign: 'center', fontSize: 12, fontWeight: 600, border: '2px solid', borderColor: isMid ? '#f59e0b' : '#3b82f6', background: isLeft ? '#dbeafe' : 'var(--surface)' }}>
              <div>{entry.h}</div>
              <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>len {k + 1}</div>
            </div>
          })}
      </div>
      {step.left !== null && step.right !== null && <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>left={step.left}, right={step.right}{step.mid !== null ? `, mid=${step.mid}` : ''}</div>}
    </section>
    <section aria-label="Current nesting chain">
      <h4 style={{ margin: '0 0 6px', fontSize: 12 }}>Nesting chain ending at the longest tail ({step.chain.length})</h4>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {step.chain.length === 0 ? <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>none yet</span>
          : step.chain.map(pos => <span key={`c-${pos}`} style={{ padding: '4px 8px', borderRadius: 4, border: '1px solid #22c55e', background: '#dcfce7', color: '#15803d', fontSize: 12, fontWeight: 700 }}>{pts[pos].w},{pts[pos].h}</span>)}
      </div>
    </section>
  </div>
}
