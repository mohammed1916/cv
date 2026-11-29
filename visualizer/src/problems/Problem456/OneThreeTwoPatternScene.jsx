// Unique scene for 132 Pattern: value bars scanned right to left, the candidate "3" stack and third.
// It reads only the frame it is given, so seeking backward needs no history.
export default function OneThreeTwoPatternScene({ run, step }) {
  const nums = step.nums
  const min = Math.min(0, ...nums)
  const max = Math.max(1, ...nums)
  const span = Math.max(max - min, 1)
  const thirdText = step.third === -Infinity ? '-∞' : String(step.third)
  return <div className="o132-scene">
    <section aria-label="Array scanned from the right">
      <h4>Array (scan right to left)</h4>
      <div className="o132-bars">
        {nums.map((value, index) => {
          const height = 12 + ((value - min) / span) * 96
          const onStack = step.stackIdx.includes(index)
          const current = step.pointer === index
          const className = ['o132-bar', current ? 'o132-bar--current' : '', onStack ? 'o132-bar--stack' : '',
            step.found && current ? 'o132-bar--found' : ''].join(' ')
          return <div key={index} className="o132-col">
            <div className={className} style={{ height }} />
            <span className="o132-val">{value}</span>
            <span className="o132-idx">{index}</span>
          </div>
        })}
      </div>
      <div className="o132-legend">
        <span><i className="o132-sw o132-sw--current" /> current value</span>
        <span><i className="o132-sw o132-sw--stack" /> on stack ("3" candidate)</span>
      </div>
    </section>
    <section aria-label="Candidate stack and third">
      <div className="o132-state">
        <div>
          <h4>Stack (top first)</h4>
          <div className="o132-stack">
            {step.stack.length === 0 ? <span className="o132-empty">empty</span>
              : [...step.stack].reverse().map((value, index) => <span key={index} className={`o132-chip${index === 0 ? ' o132-chip--top' : ''}`}>{value}</span>)}
          </div>
        </div>
        <div>
          <h4>third (the "2")</h4>
          <span className="o132-third">{thirdText}</span>
          <p className="o132-note">Any later value below third completes the pattern as the "1".</p>
        </div>
      </div>
    </section>
    {step.result !== undefined && <p className={`o132-result ${step.result ? 'o132-result--yes' : 'o132-result--no'}`}>Result: {String(step.result)}</p>}
    <style>{`
      .o132-scene{display:flex;flex-direction:column;gap:12px}
      .o132-scene h4{margin:0 0 6px;font-size:12px}
      .o132-bars{display:flex;gap:6px;align-items:flex-end;min-height:130px;flex-wrap:wrap}
      .o132-col{display:flex;flex-direction:column;align-items:center;gap:2px;min-width:28px}
      .o132-bar{width:24px;border-radius:4px 4px 0 0;background:#e5e7eb;border:1px solid #9ca3af;color:#0f172a;}
      .o132-bar--stack{background:#bfdbfe;border-color:#2563eb;color:#0f172a;}
      .o132-bar--current{background:#fde68a;border-color:#d97706;color:#0f172a;}
      .o132-bar--found{background:#86efac;border-color:#16a34a;color:#0f172a;}
      .o132-val{font-size:12px;font-weight:700}
      .o132-idx{font-size:10px;color:var(--text-muted)}
      .o132-legend{display:flex;gap:12px;font-size:11px;margin-top:6px;flex-wrap:wrap}
      .o132-sw{display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:4px;vertical-align:middle}
      .o132-sw--current{background:#fde68a;color:#0f172a;}
      .o132-sw--stack{background:#bfdbfe;color:#0f172a;}
      .o132-state{display:grid;grid-template-columns:1fr 1fr;gap:12px}
      .o132-stack{display:flex;flex-direction:column-reverse;gap:4px;min-height:34px;align-items:flex-start}
      .o132-chip{padding:4px 10px;border:1px solid #2563eb;border-radius:4px;background:#dbeafe;color:#1e40af;font-weight:700}
      .o132-chip--top{border-width:2px}
      .o132-third{display:inline-block;padding:6px 12px;border:2px solid #d97706;border-radius:4px;background:#fef3c7;color:#92400e;font-weight:700}
      .o132-note{font-size:11px;color:var(--text-muted);margin:6px 0 0}
      .o132-empty{color:var(--text-muted);font-size:12px}
      .o132-result{font-weight:700;margin:0}
      .o132-result--yes{color:#15803d}
      .o132-result--no{color:#b91c1c}
    `}</style>
  </div>
}
