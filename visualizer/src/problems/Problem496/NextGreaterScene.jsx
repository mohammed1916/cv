// Unique scene for Problem 496: nums2 as tiles, the monotonic stack (bottom to top), the
// values resolved so far, and the nums1 answers as they are read. Reads only the frame it is given.
export default function NextGreaterScene({ run, step }) {
  const { nums1, nums2 } = run.input
  const resolved = new Map(step.resolved)
  const stack = step.stack
  return <div className="ng-scene">
    <section aria-label="nums2 scan">
      <h4>nums2 (left to right)</h4>
      <div className="ng-row">
        {nums2.map((value, index) => {
          const current = step.index === index
          const done = step.index !== null && step.index !== undefined && index < step.index
          const onStack = done && stack.includes(value)
          const cls = ['ng-cell', current ? 'ng-cell--current' : '', onStack ? 'ng-cell--stack' : '', done && !onStack ? 'ng-cell--resolved' : ''].join(' ')
          return <div key={index} className={cls}>
            <small>{index}</small>
            <strong>{value}</strong>
            <em>{done && !onStack && resolved.has(value) ? `→ ${resolved.get(value)}` : ''}</em>
          </div>
        })}
      </div>
    </section>
    <section aria-label="Monotonic stack">
      <h4>Stack (bottom → top)</h4>
      <div className="ng-stack">
        {stack.length === 0 ? <span className="ng-empty">empty</span>
          : stack.map((value, index) => <span key={`${index}-${value}`} className={`ng-stack-item${index === stack.length - 1 ? ' ng-stack-item--top' : ''}`}>{value}</span>)}
      </div>
    </section>
    <section aria-label="Answers for nums1">
      <h4>nums1 answers</h4>
      <div className="ng-answers">
        {nums1.map((x, index) => {
          const answered = step.answers && index < step.answers.length
          const value = answered ? step.answers[index] : null
          return <div key={index} className={`ng-answer${step.answered && step.answered[0] === x ? ' ng-answer--current' : ''}`}>
            <span>{x}</span>
            <b>{answered ? (value === -1 ? '-1' : value) : '?'}</b>
          </div>
        })}
      </div>
    </section>
    <p className="ng-message">{step.message}</p>
    <style>{`
      .ng-scene{display:flex;flex-direction:column;gap:12px}
      .ng-scene h4{margin:0 0 6px;font-size:12px}
      .ng-row{display:flex;flex-wrap:wrap;gap:6px}
      .ng-cell{min-width:48px;padding:6px;border:1px solid var(--border);border-radius:6px;text-align:center;background:var(--surface2);font-size:12px}
      .ng-cell small{display:block;color:var(--text-muted);font-size:9px}
      .ng-cell strong{display:block;font-family:monospace;font-size:14px}
      .ng-cell em{display:block;min-height:12px;font-style:normal;color:#b45309;font-size:11px;font-weight:700}
      .ng-cell--current{outline:3px solid #f59e0b;background:#fef3c7;color:#0f172a;}
      .ng-cell--stack{border-color:#1b6df5;background:#dbeafe;color:#0f172a;}
      .ng-cell--resolved{opacity:0.7}
      .ng-stack{display:flex;flex-direction:column-reverse;gap:4px;min-height:34px;align-items:flex-start;padding:6px;border-radius:6px;background:var(--surface)}
      .ng-stack-item{padding:4px 10px;border:1px solid #1b6df5;border-radius:4px;background:#dbeafe;color:#1e3a8a;font-family:monospace;font-weight:700}
      .ng-stack-item--top{outline:2px solid #f59e0b}
      .ng-empty{color:var(--text-muted);font-size:12px}
      .ng-answers{display:flex;flex-wrap:wrap;gap:6px}
      .ng-answer{display:flex;gap:8px;align-items:center;padding:6px 10px;border:1px solid var(--border);border-radius:6px;font-family:monospace;font-size:12px}
      .ng-answer b{color:#b45309}
      .ng-answer--current{border-color:#f59e0b;background:#fef3c7;color:#0f172a;}
      .ng-message{margin:0;font-size:12px;color:var(--text)}
    `}</style>
  </div>
}
