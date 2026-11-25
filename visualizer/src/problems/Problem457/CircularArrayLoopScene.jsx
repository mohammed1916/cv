// Unique scene for Circular Array Loop: the array drawn as a ring of cells, with the slow and fast
// pointers, the fixed start, and the direction of the current walk. Reads only the frame it is given.
export default function CircularArrayLoopScene({ run, step }) {
  const nums = step.nums
  const n = nums.length
  const size = 300
  const radius = n <= 2 ? 0 : 110
  const center = size / 2
  const positions = nums.map((_, index) => {
    const angle = (index / Math.max(n, 1)) * Math.PI * 2 - Math.PI / 2
    return { x: center + radius * Math.cos(angle), y: center + radius * Math.sin(angle) }
  })
  const pointerLabels = index => {
    const tags = []
    if (step.slow === index) tags.push('slow')
    if (step.fast === index) tags.push('fast')
    if (step.start === index) tags.push('start')
    return tags.join(' + ')
  }
  return <div className="cal-scene">
    <section aria-label="Circular array">
      <h4>Circular array (direction {step.forward === null ? '-' : step.forward ? 'forward' : 'backward'})</h4>
      <svg className="cal-ring" viewBox={`0 0 ${size} ${size}`} role="img" aria-label="Indices arranged in a circle">
        <circle cx={center} cy={center} r={radius} className="cal-track" />
        {nums.map((value, index) => {
          const p = positions[index]
          const active = step.slow === index || step.fast === index
          const cls = ['cal-node', active ? 'cal-node--active' : '', step.start === index ? 'cal-node--start' : '',
            step.found && step.slow === index ? 'cal-node--found' : ''].join(' ')
          return <g key={index}>
            <circle cx={p.x} cy={p.y} r={20} className={cls} />
            <text x={p.x} y={p.y + 4} textAnchor="middle" className="cal-value">{value}</text>
            <text x={p.x} y={p.y - 26} textAnchor="middle" className="cal-index">{index}</text>
            <text x={p.x} y={p.y + 34} textAnchor="middle" className="cal-tag">{pointerLabels(index)}</text>
          </g>
        })}
      </svg>
      <p className="cal-note">Index {step.slow ?? '-'} is slow and index {step.fast ?? '-'} is fast. Each jump moves by nums[i] around the ring.</p>
    </section>
    <section aria-label="Pointer positions">
      <div className="cal-pointers">
        <span className="cal-pill cal-pill--slow">slow: {step.slow ?? '-'}</span>
        <span className="cal-pill cal-pill--fast">fast: {step.fast ?? '-'}</span>
        <span className="cal-pill cal-pill--start">start: {step.start ?? '-'}</span>
      </div>
    </section>
    <style>{`
      .cal-scene{display:flex;flex-direction:column;gap:10px}
      .cal-scene h4{margin:0 0 6px;font-size:12px}
      .cal-ring{width:100%;max-width:320px;height:auto;display:block;margin:0 auto}
      .cal-track{fill:none;stroke:#d1d5db;stroke-width:2}
      .cal-node{fill:#f3f4f6;stroke:#9ca3af;stroke-width:2}
      .cal-node--start{fill:#fef08a;stroke:#eab308}
      .cal-node--active{fill:#dbeafe;stroke:#2563eb;stroke-width:3}
      .cal-node--found{fill:#86efac;stroke:#16a34a}
      .cal-value{font-size:13px;font-weight:700;fill:#111827}
      .cal-index{font-size:10px;fill:#6b7280}
      .cal-tag{font-size:10px;font-weight:700;fill:#1e40af}
      .cal-note{font-size:11px;color:var(--text-muted);margin:6px 0 0}
      .cal-pointers{display:flex;gap:6px;flex-wrap:wrap}
      .cal-pill{padding:4px 10px;border-radius:999px;font-size:12px;font-weight:700;border:1px solid}
      .cal-pill--slow{background:#dbeafe;border-color:#2563eb;color:#1e40af}
      .cal-pill--fast{background:#ede9fe;border-color:#7c3aed;color:#5b21b6}
      .cal-pill--start{background:#fef9c3;border-color:#eab308;color:#713f12}
    `}</style>
  </div>
}
