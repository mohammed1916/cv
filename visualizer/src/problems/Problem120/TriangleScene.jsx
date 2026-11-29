import PointerRail from '../../components/shared/PointerRail';

// Unique scene for Problem 120: the triangle graph, the 1D dp row and the compared children.
// It reads only the frame it is given, so seeking backward needs no history.
export default function TriangleScene({ run, step }) {
  const triangle = run.input
  const { currentRow, currentCol, comparing, highlightRoute, dp } = step
  const onRoute = (r, c) => highlightRoute?.some(p => p.row === r && p.col === c)

  const nodeState = (r, c) => {
    if (onRoute(r, c)) return 'route'
    if (currentRow === r && currentCol === c) return 'active'
    if (comparing) {
      const chosenChild = comparing.chosen === 0 ? comparing.left : comparing.right
      const otherChild = comparing.chosen === 0 ? comparing.right : comparing.left
      if (r === chosenChild.row && c === chosenChild.col) return 'chosen'
      if (r === otherChild.row && c === otherChild.col) return 'other'
    }
    return ''
  }

  return <div className="tri-scene">
    <section aria-label="Triangle">
      <h4>Triangle (row, column)</h4>
      <div className="tri-rows">
        {triangle.map((row, r) => <div key={r} className="tri-row">
          {row.map((value, c) => {
            const state = nodeState(r, c)
            return <div key={c} className={`tri-node${state ? ` tri-node--${state}` : ''}`} data-state={state}>
              <strong>{value}</strong><small>({r},{c})</small>
            </div>
          })}
        </div>)}
      </div>
      <p className="tri-legend">Active cell: outlined. Chosen child: amber. Other child: grey. Route: green.</p>
    </section>
    {Array.isArray(dp) && dp.length > 0 && currentCol >= 0 && <PointerRail
      title="Row pointer j over the dp array"
      values={dp}
      pointers={[{ id: 'j', index: currentCol, label: `j = ${currentCol}`, tone: 'primary' },
        { id: 'j1', index: currentCol + 1, label: 'j + 1', tone: 'primary' }].filter(pointer => pointer.index < dp.length)}
      note={`Row i = ${currentRow}. dp[j] and dp[j + 1] are the two child costs being compared.`}
    />}
    <section aria-label="dp array">
      <h4>dp (cheapest sum from this row's cell down to the base)</h4>
      <div className="tri-dp">
        {dp.map((cost, index) => <div key={index} className={`tri-dp-cell${currentCol === index ? ' tri-dp-cell--updated' : ''}`}>
          <strong>{cost}</strong><small>dp[{index}]</small>
        </div>)}
      </div>
    </section>
    <style>{`
      .tri-scene{display:flex;flex-direction:column;gap:12px}
      .tri-scene h4{margin:0 0 6px;font-size:12px}
      .tri-rows{display:flex;flex-direction:column;align-items:center;gap:6px}
      .tri-row{display:flex;gap:6px;justify-content:center}
      .tri-node{min-width:52px;padding:6px 4px;border:1px solid var(--border);border-radius:6px;text-align:center;background:var(--surface)}
      .tri-node strong{display:block;font-size:14px}
      .tri-node small{font-size:10px;color:var(--text-muted)}
      .tri-node--active{outline:3px solid #2563eb;outline-offset:1px}
      .tri-node--chosen{background:#fbbf24;color:#111827}
      .tri-node--other{background:#e5e7eb;color:#374151}
      .tri-node--route{background:#86efac;color:#14532d;border-color:#16a34a}
      .tri-legend{font-size:11px;color:var(--text-muted);margin:6px 0 0}
      .tri-dp{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}
      .tri-dp-cell{min-width:52px;padding:6px 4px;border:1px solid var(--border);border-radius:6px;text-align:center}
      .tri-dp-cell strong{display:block}
      .tri-dp-cell small{font-size:10px;color:var(--text-muted)}
      .tri-dp-cell--updated{border:2px solid #2563eb;background:#dbeafe;color:#0f172a;}
    `}</style>
  </div>
}
