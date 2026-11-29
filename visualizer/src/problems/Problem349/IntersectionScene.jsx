// Unique scene for Problem 349: nums1 as the hash-set contents, nums2 as a scan strip with the
// current value marked, and the result set growing. It reads only the frame it is given.
export default function IntersectionScene({ run, step }) {
  const seen = new Set(step.seen)
  return <div className="ix-scene">
    <section aria-label="Hash set from nums1">
      <h4>Set built from nums1</h4>
      <div className="ix-chips">
        {step.seen.length === 0 ? <span className="ix-empty">empty</span>
          : step.seen.map(v => <span key={v} className={`ix-chip ix-chip--set${step.phase === 'hit' && step.value === v ? ' ix-chip--hit' : ''}`}>{v}</span>)}
      </div>
    </section>
    <section aria-label="Scan of nums2">
      <h4>Scan nums2 (current index {step.index >= 0 ? step.index : '—'})</h4>
      <div className="ix-strip">
        {run.input.nums2.map((v, index) => {
          const current = index === step.index
          const done = index < step.index
          const cls = ['ix-cell', current ? 'ix-cell--current' : '', current && step.phase === 'hit' ? 'ix-cell--hit' : '',
            current && step.phase === 'miss' ? 'ix-cell--miss' : '', done ? 'ix-cell--done' : ''].filter(Boolean).join(' ')
          return <div key={index} className={cls}><b>{v}</b><small>{index}</small></div>
        })}
      </div>
      {step.value !== null && <p className="ix-status">{step.value} is {seen.has(step.value) ? 'in' : 'not in'} the set</p>}
    </section>
    <section aria-label="Result">
      <h4>Result ({step.result.length} distinct)</h4>
      <div className="ix-chips">
        {step.result.length === 0 ? <span className="ix-empty">none yet</span>
          : step.result.map(v => <span key={v} className="ix-chip ix-chip--out">{v}</span>)}
      </div>
    </section>
    <style>{`
      .ix-scene{display:flex;flex-direction:column;gap:12px;padding:12px}
      .ix-scene h4{margin:0 0 6px;font-size:12px}
      .ix-chips,.ix-strip{display:flex;gap:6px;flex-wrap:wrap;min-height:34px}
      .ix-chip{padding:4px 10px;border-radius:999px;font-weight:700;border:1px solid var(--border,#d1d5db)}
      .ix-chip--set{background:#e0f2fe;color:#075985;border-color:#38bdf8}
      .ix-chip--hit{background:#fde68a;border-color:#f59e0b;color:#0f172a;}
      .ix-chip--out{background:#dcfce7;color:#14532d;border-color:#22c55e}
      .ix-cell{display:flex;flex-direction:column;align-items:center;min-width:38px;padding:6px;border:1px solid var(--border,#d1d5db);border-radius:6px;background:var(--surface,#f9fafb)}
      .ix-cell small{font-size:10px;color:var(--text-muted,#6b7280)}
      .ix-cell--done{opacity:.55}
      .ix-cell--current{outline:3px solid #0284c7}
      .ix-cell--hit{background:#dcfce7;border-color:#22c55e;color:#0f172a;}
      .ix-cell--miss{background:#fee2e2;border-color:#f87171;color:#0f172a;}
      .ix-status{margin:6px 0 0;font-size:13px}
      .ix-empty{color:var(--text-muted,#6b7280);font-size:12px}
    `}</style>
  </div>
}
