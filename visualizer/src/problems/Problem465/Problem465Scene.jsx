// Unique scene for Problem 465: the debt graph (people on a circle, settlements drawn on it),
// the net balance table, the debts[] search state with its cursor and partner, and the transfers on
// the current path. Every value comes from the frame, so seeking backward needs no history.
const CX = 180
const CY = 120
const R = 92

export default function Problem465Scene({ run, step }) {
  const persons = [...new Set(run.input.flatMap(([from, to]) => [from, to]))]
  const positions = new Map(persons.map((person, index) => {
    const angle = (index / persons.length) * Math.PI * 2 - Math.PI / 2
    return [person, { x: CX + R * Math.cos(angle), y: CY + R * Math.sin(angle) }]
  }))
  const balanceOf = new Map((step.balances ?? []).map(({ person, value }) => [person, value]))
  const cursorPerson = step.cursor !== null && step.cursor !== undefined ? step.people?.[step.cursor] : undefined
  const partnerPerson = step.partner !== null && step.partner !== undefined ? step.people?.[step.partner] : undefined
  const signed = value => (value > 0 ? `+${value}` : `${value}`)

  return <div className="p465-scene">
    <section aria-label="Debt graph">
      <h4>Debt graph: green is owed, red owes, path transfers are drawn</h4>
      <svg className="p465-graph" viewBox="0 0 360 240" role="img" aria-label="Debt graph of the transactions">
        {(step.path ?? []).map((edge, index) => {
          const a = positions.get(edge.from)
          const b = positions.get(edge.to)
          if (!a || !b) return null
          const mx = (a.x + b.x) / 2
          const my = (a.y + b.y) / 2
          return <g key={`edge-${index}`}>
            <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#6366f1" strokeWidth="2.5" opacity="0.8" />
            <text x={mx} y={my - 4} textAnchor="middle" fontSize="11" fill="#4338ca" fontWeight="700">{edge.amount}</text>
          </g>
        })}
        {persons.map(person => {
          const p = positions.get(person)
          const value = balanceOf.get(person) ?? 0
          const isCursor = person === cursorPerson
          const isPartner = person === partnerPerson
          const fill = value === 0 ? '#f3f4f6' : value > 0 ? '#d1fae5' : '#fee2e2'
          const stroke = isCursor ? '#eab308' : isPartner ? '#6366f1' : '#9ca3af'
          return <g key={`node-${person}`}>
            <circle cx={p.x} cy={p.y} r="22" fill={fill} stroke={stroke} strokeWidth={isCursor || isPartner ? 3 : 1.5} />
            <text x={p.x} y={p.y - 2} textAnchor="middle" fontSize="12" fontWeight="700" fill="#111827">P{person}</text>
            <text x={p.x} y={p.y + 11} textAnchor="middle" fontSize="10" fill="#374151">{signed(value)}</text>
          </g>
        })}
      </svg>
    </section>

    <section aria-label="Debts array">
      <h4>debts[] search state</h4>
      {(step.debts ?? []).length === 0
        ? <p className="p465-note">No non-zero balances in this state.</p>
        : <div className="p465-debts">
          {step.debts.map((value, index) => {
            const cls = ['p465-debt', index === step.cursor ? 'p465-debt--cursor' : '', index === step.partner ? 'p465-debt--partner' : '', value === 0 ? 'p465-debt--zero' : ''].join(' ')
            return <div key={index} className={cls}>
              <span>P{step.people?.[index]}</span>
              <strong>{signed(value)}</strong>
            </div>
          })}
        </div>}
    </section>

    <section aria-label="Transfers on this path">
      <h4>Transfers on this path ({(step.path ?? []).length})</h4>
      {(step.path ?? []).length === 0
        ? <p className="p465-note">No transfers yet on the current path.</p>
        : <ul className="p465-list">
          {step.path.map((edge, index) => <li key={index} className="p465-mono">P{edge.from} pays P{edge.to}: {edge.amount}</li>)}
        </ul>}
    </section>

    <div className="p465-tiles">
      <div className="p465-tile">
        <span>Recursion depth</span>
        <strong>{step.depth ?? 0}</strong>
      </div>
      <div className="p465-tile p465-tile--best">
        <span>Best from this state</span>
        <strong>{step.best === null || step.best === undefined ? 'infinity' : step.best}</strong>
      </div>
    </div>

    <style>{`
      .p465-scene{display:flex;flex-direction:column;gap:12px}
      .p465-scene h4{margin:0 0 6px;font-size:12px}
      .p465-graph{width:100%;max-width:360px;height:auto;display:block}
      .p465-note{margin:0;font-size:12px;color:var(--text-muted)}
      .p465-debts{display:flex;flex-wrap:wrap;gap:6px}
      .p465-debt{padding:6px 8px;border:1px solid var(--border);border-radius:6px;display:flex;flex-direction:column;align-items:center;min-width:56px;font-size:12px}
      .p465-debt strong{font-family:monospace}
      .p465-debt--cursor{outline:3px solid #eab308;outline-offset:1px}
      .p465-debt--partner{border-color:#6366f1;background:#eef2ff;color:#0f172a;}
      .p465-debt--zero{opacity:.45}
      .p465-list{margin:0;padding-left:18px;font-size:12px;display:flex;flex-direction:column;gap:3px}
      .p465-mono{font-family:monospace}
      .p465-tiles{display:grid;grid-template-columns:1fr 1fr;gap:8px}
      .p465-tile{padding:10px;border:1px solid var(--border);border-radius:6px;display:flex;flex-direction:column;gap:4px;font-size:12px}
      .p465-tile strong{font-size:20px;font-family:monospace}
      .p465-tile--best{background:#fef3c7;border-color:#fcd34d;color:#0f172a;}
    `}</style>
  </div>
}
