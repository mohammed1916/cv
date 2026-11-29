// Unique scene for Problem 432: the ascending chain of count buckets, the key-to-count
// table, and the operation being applied. It reads only the frame it is given.
export default function AllOneScene({ run, step }) {
  const moving = step.movingKey
  return <div className="ao-scene">
    <section aria-label="Count buckets">
      <h4>Count buckets (ascending)</h4>
      <div className="ao-chain">
        <div className="ao-sentinel">head · 0</div>
        {step.buckets.length === 0 && <span className="ao-empty">no keys yet</span>}
        {step.buckets.map(bucket => <div key={bucket.count} className={`ao-bucket${bucket.keys.length === 0 ? ' ao-bucket--new' : ''}`}>
          <strong>count {bucket.count}</strong>
          <span>{bucket.keys.length === 0 ? 'new, empty' : bucket.keys.map(key => <b key={key} className={key === moving ? 'ao-key--moving' : ''}>{key}</b>)}</span>
        </div>)}
        <div className="ao-sentinel">tail · ∞</div>
      </div>
    </section>
    <section aria-label="Key counts">
      <h4>Key counts</h4>
      <div className="ao-counts">
        {step.counts.length === 0 ? <span className="ao-empty">empty map</span>
          : step.counts.map(({ key, count }) => <span key={key} className={key === moving ? 'ao-count ao-count--moving' : 'ao-count'}>{key}: {count}</span>)}
      </div>
    </section>
    <section aria-label="Current operation">
      <h4>Operation</h4>
      <div className="ao-op">{step.currentOp ?? (step.result !== undefined ? `result "${step.result}"` : 'start')}</div>
      {step.result !== undefined && <p className="ao-answer">Answer: {step.result === '' ? 'empty string' : `"${step.result}"`}</p>}
    </section>
    <style>{`
      .ao-scene{display:flex;flex-direction:column;gap:12px}
      .ao-scene h4{margin:0 0 6px;font-size:12px}
      .ao-chain{display:flex;gap:6px;align-items:stretch;overflow-x:auto;padding:6px;border-radius:6px;background:var(--surface)}
      .ao-sentinel{display:flex;align-items:center;padding:6px 8px;border:1px dashed var(--border);border-radius:6px;font-size:11px;color:var(--text-muted);white-space:nowrap}
      .ao-bucket{display:flex;flex-direction:column;gap:4px;min-width:90px;padding:6px 8px;border:1px solid #0ea5e9;border-radius:6px;background:#e0f2fe;font-size:12px;color:#0f172a;}
      .ao-bucket--new{border-style:dashed;background:#fef9c3;border-color:#ca8a04;color:#0f172a;}
      .ao-bucket span{display:flex;gap:4px;flex-wrap:wrap}
      .ao-bucket b{padding:1px 5px;border-radius:3px;background:#fff;color:#111827}
      .ao-key--moving{background:#fbbf24!important;color:#0f172a;}
      .ao-counts{display:flex;gap:6px;flex-wrap:wrap;min-height:30px}
      .ao-count{padding:4px 8px;border:1px solid var(--border);border-radius:4px;font-size:12px}
      .ao-count--moving{border-color:#f59e0b;background:#fef3c7;font-weight:700;color:#0f172a;}
      .ao-op{font-family:monospace;font-weight:700}
      .ao-answer{margin:6px 0 0;font-size:12px;color:#15803d}
      .ao-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
