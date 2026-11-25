import PointerRail from '../../components/shared/PointerRail';

// Unique scene for Problem 143: the list with slow and fast pointers, the two halves,
// the reversed second half and the woven output. It reads only the frame it is given.
export default function ReorderListScene({ run, step }) {
  const values = run.input
  const pointers = []
  if (step.slow >= 0 && step.slow < values.length) pointers.push({ id: 'slow', label: 'slow', index: step.slow, tone: 'primary' })
  if (step.fast >= 0 && step.fast < values.length) pointers.push({ id: 'fast', label: 'fast', index: step.fast, tone: 'warning' })

  const half = (title, items, tone) => <div className={`rl-half rl-half--${tone}`}>
    <h4>{title}</h4>
    <div className="rl-values">
      {items.length === 0 ? <span className="rl-empty">empty</span>
        : items.map((value, index) => <span key={index} className="rl-value">{value}</span>)}
    </div>
  </div>

  const hasSplit = step.split !== null && step.split !== undefined
  return <div className="rl-scene">
    <PointerRail lift={{ scale: 1.1 }} title="Input list with slow and fast pointers" values={values} pointers={pointers} />
    {hasSplit && <div className="rl-halves">
      {half('First half (front)', step.firstHalf ?? [], 'front')}
      {half(step.reversing ? 'Second half, reversing' : 'Second half', step.reversing ?? step.second ?? [], 'back')}
    </div>}
    <section aria-label="Woven output">
      <h4>Output so far</h4>
      <div className="rl-values">
        {step.result.length === 0 ? <span className="rl-empty">nothing appended yet</span>
          : step.result.map((value, index) => <span key={index} className={`rl-value${index === step.result.length - 1 ? ' rl-value--new' : ''}`}>{value}</span>)}
      </div>
    </section>
    <style>{`
      .rl-scene{display:flex;flex-direction:column;gap:12px}
      .rl-scene h4{margin:0 0 6px;font-size:12px}
      .rl-halves{display:grid;grid-template-columns:1fr 1fr;gap:8px}
      .rl-half{padding:8px;border-radius:6px;background:var(--surface2);border:1px solid var(--border)}
      .rl-half--front{border-color:#2563eb}
      .rl-half--back{border-color:#dc2626}
      .rl-values{display:flex;gap:4px;flex-wrap:wrap;min-height:30px}
      .rl-value{min-width:28px;padding:4px 6px;text-align:center;border:1px solid var(--border);border-radius:4px;font-weight:700;font-size:12px;background:var(--surface)}
      .rl-value--new{background:#86efac;border-color:#16a34a;color:#14532d}
      .rl-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
