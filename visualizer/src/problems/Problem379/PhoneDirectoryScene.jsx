// Unique scene for Problem 379: the slot strip (free, in use, released), the released stack and the last operation.
// It reads only the frame it is given, so seeking backward needs no history.
export default function PhoneDirectoryScene({ run, step }) {
  const slots = Array.from({ length: step.maxNumbers }, (_, number) => number)
  const releasedSet = new Set(step.released)
  const stateOf = number => {
    if (step.inUse[number]) return 'in use'
    if (releasedSet.has(number)) return 'released'
    if (number >= step.nextFresh) return 'fresh'
    return 'free'
  }
  return <div className="pd-scene">
    <section aria-label="Phone numbers">
      <h4>Numbers 0–{step.maxNumbers - 1} (text label and colour)</h4>
      <div className="pd-slots">
        {slots.map(number => {
          const state = stateOf(number)
          const active = step.number === number
          return <div key={number} className={`pd-slot pd-slot--${state.replace(' ', '-')}${active ? ' pd-slot--active' : ''}`}>
            <strong>{number}</strong><small>{state}</small>
          </div>
        })}
      </div>
    </section>
    <section aria-label="Released stack">
      <h4>Released stack (top on the right)</h4>
      <div className="pd-stack">
        {step.released.length === 0 ? <span className="pd-empty">empty</span>
          : step.released.map((number, index) => <span key={`${index}-${number}`} className="pd-stack-item">{number}</span>)}
      </div>
    </section>
    <p className="pd-status">
      Fresh pointer: {step.nextFresh} · {step.output !== null && step.output !== undefined ? `output ${String(step.output)}` : step.message}
    </p>
    <style>{`
      .pd-scene{display:flex;flex-direction:column;gap:12px}
      .pd-scene h4{margin:0 0 6px;font-size:12px}
      .pd-slots{display:grid;grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:6px}
      .pd-slot{padding:6px;border-radius:6px;border:1px solid var(--border);text-align:center;font-size:12px;background:var(--surface2)}
      .pd-slot small{display:block;font-size:10px;color:var(--text-muted)}
      .pd-slot--in-use{background:#fecaca;border-color:#dc2626;color:#7f1d1d}
      .pd-slot--released{background:#fde68a;border-color:#d97706;color:#78350f}
      .pd-slot--fresh{background:#dcfce7;border-color:#16a34a;color:#14532d}
      .pd-slot--free{background:#dbeafe;border-color:#2563eb;color:#1e3a8a}
      .pd-slot--active{outline:3px solid #0ea5e9;outline-offset:1px}
      .pd-stack{display:flex;gap:6px;flex-wrap:wrap;min-height:30px;padding:6px;border-radius:4px;background:var(--surface)}
      .pd-stack-item{padding:4px 10px;border:1px solid #d97706;border-radius:4px;background:#fde68a;font-weight:700;font-size:12px;color:#0f172a;}
      .pd-empty{color:var(--text-muted);font-size:12px}
      .pd-status{margin:0;font-size:12px;font-weight:600}
    `}</style>
  </div>
}
