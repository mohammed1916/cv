// Unique scene for Problem 514: the dial as a ring, the pointer's cheapest source, the
// candidate position and the cost table of the current layer. Reads only run and step.
const INF_LABEL = '∞'

export default function FreedomTrailScene({ run, step }) {
  const { ring } = run.input
  const n = ring.length
  const costs = step.phase === 'candidate' ? step.next : step.layer
  const targets = new Set(step.targets)
  const point = index => {
    const angle = (index / n) * 2 * Math.PI - Math.PI / 2
    return { x: 125 + 88 * Math.cos(angle), y: 125 + 88 * Math.sin(angle) }
  }
  const pointer = step.phase === 'candidate' ? step.source : step.phase === 'start' ? 0 : null
  return <div className="ft-scene">
    <section aria-label="Dial ring">
      <h4>Dial ring ({n} letters)</h4>
      <svg className="ft-svg" viewBox="0 0 250 250" role="img" aria-label="Ring of letters with the pointer and candidate">
        <circle cx="125" cy="125" r="88" className="ft-ring" />
        {ring.split('').map((letter, index) => {
          const { x, y } = point(index)
          const classes = [
            index === pointer ? 'ft-pos--source' : '',
            index === step.candidate ? 'ft-pos--candidate' : '',
            targets.has(index) && index !== step.candidate ? 'ft-pos--target' : '',
          ].join(' ')
          return <g key={index} className={`ft-pos ${classes}`}>
            <circle cx={x} cy={y} r="16" />
            <text x={x} y={y} dy="0.35em" textAnchor="middle">{letter}</text>
            <text x={point(index).x} y={y + (y < 125 ? -22 : 28)} className="ft-index" textAnchor="middle">{index}</text>
          </g>
        })}
      </svg>
      <p className="ft-status">
        {step.phase === 'start' && 'Pointer starts at index 0.'}
        {step.phase === 'letter' && `Spell "${step.letter}" (key letter ${step.k + 1}). Matching positions are outlined in blue.`}
        {step.phase === 'candidate' && `Pointer source ${step.source} → position ${step.candidate}: ${step.rotation} rotation(s), then one press.`}
        {step.phase === 'commit' && `Layer for "${step.letter}" recorded.`}
        {step.phase === 'done' && `Minimum steps: ${step.result}.`}
      </p>
    </section>
    <section aria-label="Cost per ring position">
      <h4>Cost to be at each position{step.phase === 'candidate' ? ' (next layer so far)' : ''}</h4>
      <div className="ft-costs">
        {costs.map((cost, index) => <div key={index} className={`ft-cost${index === step.candidate ? ' ft-cost--candidate' : ''}${cost === Infinity ? ' ft-cost--unreachable' : ''}`}>
          <small>{ring[index]}@{index}</small>
          <strong>{cost === Infinity ? INF_LABEL : cost}</strong>
        </div>)}
      </div>
    </section>
    <style>{`
      .ft-scene{display:flex;flex-direction:column;gap:12px}
      .ft-scene h4{margin:0 0 6px;font-size:12px}
      .ft-svg{width:100%;max-width:300px;margin:0 auto;display:block;border:1px solid var(--border);border-radius:6px}
      .ft-ring{fill:none;stroke:var(--border);stroke-width:2}
      .ft-pos circle{fill:var(--surface2);stroke:var(--border);stroke-width:2}
      .ft-pos text{font-family:monospace;font-size:14px;font-weight:700;fill:var(--text)}
      .ft-pos .ft-index{font-size:9px;font-weight:400;fill:var(--text-muted)}
      .ft-pos--target circle{fill:#dbeafe;stroke:#0284c7}
      .ft-pos--source circle{fill:#e9d5ff;stroke:#8b5cf6;stroke-width:3}
      .ft-pos--candidate circle{fill:#fde68a;stroke:#d97706;stroke-width:3}
      .ft-status{margin:6px 0 0;font-size:12px}
      .ft-costs{display:flex;gap:6px;flex-wrap:wrap}
      .ft-cost{min-width:44px;padding:4px;border:1px solid var(--border);border-radius:4px;text-align:center;font-size:11px;background:var(--surface2)}
      .ft-cost small{display:block;color:var(--text-muted)}
      .ft-cost strong{font-family:monospace;font-size:13px}
      .ft-cost--candidate{border:2px solid #d97706}
      .ft-cost--unreachable{opacity:.55}
    `}</style>
  </div>
}
