// Unique scene for Problem 380: the array slots, the value-to-index map and the swap during delete.
// It reads only the frame it is given, so seeking backward needs no history.
export default function RandomizedSetScene({ step }) {
  const indexMap = new Map(step.indexOf)
  return <div className="rs-scene">
    <section aria-label="Array">
      <h4>array (the getRandom pool, {step.array.length} items)</h4>
      <div className="rs-array">
        {step.array.length === 0 ? <span className="rs-empty">empty</span>
          : step.array.map((value, index) => {
            const swapSlot = step.swapIndex === index
            const pick = step.pickIndex === index
            return <div key={index} className={`rs-slot${swapSlot ? ' rs-slot--swap' : ''}${pick ? ' rs-slot--pick' : ''}${index === step.array.length - 1 ? ' rs-slot--last' : ''}`}>
              <small>[{index}]</small><strong>{value}</strong>
            </div>
          })}
      </div>
    </section>
    <section aria-label="Value to index map">
      <h4>map: value → index</h4>
      <div className="rs-map">
        {indexMap.size === 0 ? <span className="rs-empty">empty</span>
          : [...indexMap.entries()].map(([value, index]) => <span key={value} className="rs-map-item">{value} → {index}</span>)}
      </div>
    </section>
    <p className="rs-status">{step.message}</p>
    <style>{`
      .rs-scene{display:flex;flex-direction:column;gap:12px}
      .rs-scene h4{margin:0 0 6px;font-size:12px}
      .rs-array,.rs-map{display:flex;gap:6px;flex-wrap:wrap;min-height:36px;padding:6px;border-radius:4px;background:var(--surface)}
      .rs-slot{min-width:44px;padding:6px;border:1px solid var(--border);border-radius:4px;text-align:center;background:var(--surface2)}
      .rs-slot small{display:block;font-size:10px;color:var(--text-muted)}
      .rs-slot strong{font-size:12px}
      .rs-slot--last{border:2px dashed #7c3aed}
      .rs-slot--swap{background:#fde68a;border:2px solid #f59e0b;color:#0f172a;}
      .rs-slot--pick{background:#bbf7d0;border:2px solid #16a34a;color:#0f172a;}
      .rs-map-item{padding:4px 8px;border-radius:4px;border:1px solid #7c3aed;background:#ede9fe;color:#4c1d95;font-size:12px;font-weight:600}
      .rs-empty{color:var(--text-muted);font-size:12px}
      .rs-status{margin:0;font-size:12px;font-weight:600}
    `}</style>
  </div>
}
