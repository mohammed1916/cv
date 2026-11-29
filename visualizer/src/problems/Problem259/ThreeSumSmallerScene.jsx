// Unique scene for Problem 259: the sorted values with the first, left and right pointers marked,
// the sum under test against the target, and the running count. It reads only the frame it is given.
export default function ThreeSumSmallerScene({ run, step }) {
  const markFor = index => [
    step.first === index ? 'F' : null,
    step.left === index ? 'L' : null,
    step.right === index ? 'R' : null,
  ].filter(Boolean).join(' ')
  const hasTriple = step.first !== null && step.left !== null && step.right !== null
  return <div className="ts-scene">
    <section aria-label="Sorted values">
      <h4>Sorted values (target {step.target}, input has {run.input.nums.length} values)</h4>
      <div className="ts-array">
        {step.nums.map((value, index) => {
          const mark = markFor(index)
          return <div key={index} className={`ts-cell${mark ? ' ts-cell--on' : ''}`}>
            <span className="ts-mark">{mark || ' '}</span>
            <strong>{value}</strong>
          </div>
        })}
      </div>
      <p className="ts-legend">F = first, L = left, R = right. Pointers move inward; the sum is compared with the target.</p>
    </section>
    <section aria-label="Triple under test">
      <h4>Triple under test</h4>
      {hasTriple && step.sum !== null
        ? <p className="ts-sum">{step.nums[step.first]} + {step.nums[step.left]} + {step.nums[step.right]} = {step.sum}
            <span className={step.sum < step.target ? ' ts-verdict ts-verdict--yes' : ' ts-verdict'}>{step.sum < step.target ? 'below target' : 'not below target'}</span></p>
        : <p className="ts-empty">{hasTriple ? 'Pointers set; no sum tested yet.' : 'No triple under test.'}</p>}
    </section>
    <section aria-label="Count">
      <h4>Triples counted</h4>
      <div className="ts-count">{step.count}</div>
    </section>
    <style>{`
      .ts-scene{display:flex;flex-direction:column;gap:12px}
      .ts-scene h4{margin:0 0 6px;font-size:12px}
      .ts-array{display:flex;gap:6px;flex-wrap:wrap}
      .ts-cell{display:flex;flex-direction:column;align-items:center;min-width:38px;padding:4px 6px;border:1px solid var(--border);border-radius:6px}
      .ts-cell--on{border:2px solid #0ea5e9;background:#dbeafe;color:#0f172a;}
      .ts-mark{font-size:11px;font-weight:700;color:#1e40af;min-height:14px}
      .ts-legend,.ts-empty{margin:6px 0 0;font-size:12px;color:var(--text-muted)}
      .ts-sum{margin:0;font-size:14px;font-family:var(--font-mono, monospace);display:flex;gap:8px;align-items:center;flex-wrap:wrap}
      .ts-verdict{padding:2px 8px;border-radius:4px;background:#f3f4f6;color:#374151;font-family:inherit;font-size:12px}
      .ts-verdict--yes{background:#dcfce7;color:#166534}
      .ts-count{font-size:26px;font-weight:700}
    `}</style>
  </div>
}
