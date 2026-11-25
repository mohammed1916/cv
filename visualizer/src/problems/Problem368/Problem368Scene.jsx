// Unique scene for Problem 368: the sorted numbers as a row, each with its chain length dp[i],
// the current pair being tested (i and j), the parent links, and the final chain.
export default function Problem368Scene({ run, step }) {
  const sorted = step.sorted ?? []
  const hasDp = step.dp && step.dp.length === sorted.length && step.dp.length > 0
  const chainSet = new Set(step.chain ?? [])
  const cellWidth = 64
  const gap = 18
  const width = Math.max(1, sorted.length) * (cellWidth + gap)
  const x = index => index * (cellWidth + gap) + cellWidth / 2

  return <div className="p368-scene">
    <div className="p368-row-wrap">
      <svg className="p368-svg" viewBox={`0 0 ${width} 130`} role="img" aria-label="Sorted numbers with chain lengths and parent links">
        <defs>
          <marker id="p368-arrow" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#64748b" />
          </marker>
        </defs>
        {hasDp && step.parent.map((parentIndex, index) => parentIndex >= 0 ? (
          <path key={`p-${index}`} d={`M ${x(parentIndex)} 26 Q ${(x(parentIndex) + x(index)) / 2} ${26 - Math.min(24, 6 * Math.abs(index - parentIndex))} ${x(index)} 26`}
            fill="none" stroke={chainSet.has(index) && chainSet.has(parentIndex) ? '#10b981' : '#94a3b8'} strokeWidth="2"
            markerEnd="url(#p368-arrow)" />
        ) : null)}
        {sorted.map((value, index) => {
          const current = step.i === index
          const partner = step.j === index
          const inChain = chainSet.has(index)
          const fill = current ? '#fbbf24' : partner ? '#38bdf8' : inChain ? '#10b981' : 'var(--surface)'
          return <g key={index}>
            <circle cx={x(index)} cy={50} r={22} fill={fill} stroke="var(--border)" strokeWidth="2" />
            <text x={x(index)} y={50} textAnchor="middle" dominantBaseline="middle" fontSize="13" fontWeight="700" fill="#111827">{value}</text>
            <text x={x(index)} y={92} textAnchor="middle" fontSize="11" fill="var(--text-muted)">i{index}</text>
            {hasDp && <text x={x(index)} y={112} textAnchor="middle" fontSize="11" fill="#0369a1">dp {step.dp[index]}</text>}
          </g>
        })}
      </svg>
    </div>
    {step.divisible !== null && step.divisible !== undefined && step.i !== null && step.j !== null && (
      <p className="p368-note">{sorted[step.i]} is {step.divisible ? '' : 'not '}divisible by {sorted[step.j]}{step.improves ? ', so the chain through it is longer.' : '.'}</p>
    )}
    {step.chain?.length > 0 && <p className="p368-chain">Chain: {step.chain.map(index => sorted[index]).join(' → ')}</p>}
    <style>{`
      .p368-scene{display:flex;flex-direction:column;gap:10px}
      .p368-row-wrap{overflow-x:auto;padding:4px}
      .p368-svg{display:block;min-width:100%;height:auto}
      .p368-note{margin:0;font-size:13px}
      .p368-chain{margin:0;font-weight:700;color:#065f46}
    `}</style>
  </div>
}
