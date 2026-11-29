// Unique scene for Problem 493: the array tiles, the active range split at its midpoint,
// the left pointer i, the right pointer j, and the running pair count.
// It reads only the frame it is given.
export default function ReversePairsScene({ run, step }) {
  const arr = step.arr
  const inRange = index => step.lo !== null && index >= step.lo && index < step.hi
  return <div className="rp-scene">
    <section aria-label="Array">
      <h4>Array (range [{step.lo ?? 0}, {step.hi ?? arr.length}){step.mid !== null && step.mid !== undefined ? `, split at ${step.mid}` : ''})</h4>
      <div className="rp-tiles">
        {arr.map((value, index) => {
          const left = step.i === index
          const right = step.j === index && step.mid !== null && step.j < (step.hi ?? 0)
          const cls = ['rp-tile', inRange(index) ? 'rp-tile--range' : '', index === step.mid ? 'rp-tile--mid' : '',
            left ? 'rp-tile--left' : '', right ? 'rp-tile--right' : ''].join(' ')
          return <div key={index} className={cls} aria-label={`index ${index} value ${value}`}>
            <span className="rp-index">{index}</span>
            <strong>{value}</strong>
            <small>{left ? 'i' : right ? 'j' : ''}</small>
          </div>
        })}
      </div>
    </section>
    <section aria-label="Comparison">
      <h4>Comparison</h4>
      {step.i !== null && step.i !== undefined && step.j !== null && step.j !== undefined
        ? <div className={`rp-compare rp-compare--${step.verdict ?? 'idle'}`}>
          <span>nums[i] = {arr[step.i]}</span>
          <span>2 × nums[j] = {step.j < arr.length ? 2 * arr[step.j] : 'end of right half'}</span>
          <span>{step.verdict === 'advance' ? 'more than: j advances' : step.verdict === 'stop' ? 'not more than: stop' : ''}</span>
        </div>
        : <span className="rp-empty">no comparison in this step</span>}
    </section>
    <div className="rp-count">
      <span>Reverse pairs so far</span>
      <strong>{step.count}</strong>
      {step.added ? <em>+{step.added} for nums[{step.i}]</em> : null}
    </div>
    <section aria-label="Final result">
      <span className="rp-result">{step.phase === 'done' ? `Result: ${step.count} reverse pairs` : `Input has ${run.input.length} values`}</span>
    </section>
    <style>{`
      .rp-scene{display:flex;flex-direction:column;gap:12px}
      .rp-scene h4{margin:0 0 6px;font-size:12px}
      .rp-tiles{display:flex;flex-wrap:wrap;gap:6px}
      .rp-tile{position:relative;min-width:48px;padding:14px 6px 6px;border:1px solid var(--border);border-radius:6px;text-align:center;background:var(--surface2)}
      .rp-tile--range{background:#f5f3ff;color:#0f172a;}
      .rp-tile--mid{border-right:3px solid #8b5cf6}
      .rp-tile--left{border:3px solid #0284c7;background:#dbeafe;color:#0f172a;}
      .rp-tile--right{border:2px solid #06b6d4;background:#cffafe;color:#0f172a;}
      .rp-tile strong{display:block;font-family:monospace;font-size:14px}
      .rp-tile small{display:block;min-height:12px;font-weight:700;color:#0c4a6e}
      .rp-index{position:absolute;top:2px;left:4px;font-size:9px;color:var(--text-muted)}
      .rp-compare{display:flex;flex-wrap:wrap;gap:8px;padding:8px;border-radius:6px;border:1px solid var(--border);font-size:12px}
      .rp-compare--advance{border-color:#22c55e;background:#dcfce7;color:#0f172a;}
      .rp-compare--stop{border-color:#ef4444;background:#fee2e2;color:#0f172a;}
      .rp-empty{color:var(--text-muted);font-size:12px}
      .rp-count{display:flex;align-items:baseline;gap:10px;padding:10px;border-radius:6px;background:#fef3c7;border:1px solid #f59e0b;font-size:12px;color:#92400e}
      .rp-count strong{font-family:monospace;font-size:18px;color:#a36907}
      .rp-count em{font-style:normal;color:#166534;font-weight:700}
      .rp-result{font-size:12px;font-weight:600;color:var(--text)}
    `}</style>
  </div>
}
