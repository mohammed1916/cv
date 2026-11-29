// Unique scene for Problem 241: the expression tokens with the active range, the recursion stack, the memo table
// and the values produced so far. It reads only the frame it is given, so seeking backward needs no history.
export default function DifferentWaysToAddParenthesesScene({ run, step }) {
  const { nums, ops } = run.input
  const [lo, hi] = step.range ?? [-1, -1]
  const tokens = []
  nums.forEach((value, index) => {
    tokens.push({ kind: 'num', index, text: String(value) })
    if (index < ops.length) tokens.push({ kind: 'op', index, text: ops[index] })
  })
  return <div className="dwp-scene">
    <section aria-label="Expression">
      <h4>Expression (numbers 0..{nums.length - 1})</h4>
      <div className="dwp-row">
        {tokens.map(token => {
          if (token.kind === 'num') {
            const inRange = token.index >= lo && token.index <= hi
            return <span key={`n${token.index}`} className={`dwp-num${inRange ? ' dwp-num--range' : ''}`}>
              {token.text}<i>#{token.index}</i>
            </span>
          }
          const isSplit = step.split === token.index
          const inRange = token.index >= lo && token.index < hi
          return <span key={`o${token.index}`} className={`dwp-op${isSplit ? ' dwp-op--split' : inRange ? ' dwp-op--range' : ''}`}>{token.text}</span>
        })}
      </div>
      <p className="dwp-note">Active range: numbers {lo} to {hi}. {step.op ? <>Operator <b>{step.op}</b> is the split point.</> : null}</p>
    </section>
    <section aria-label="Call stack">
      <h4>Recursion stack</h4>
      <div className="dwp-row">
        {step.stack.map(([i, j], depth) => <span key={`${depth}-${i}-${j}`} className={`dwp-frame${depth === step.stack.length - 1 ? ' dwp-frame--top' : ''}`}>{i}..{j}</span>)}
      </div>
    </section>
    <section aria-label="Memo table">
      <h4>Memo ({step.memo.length} ranges stored)</h4>
      <div className="dwp-list">
        {step.memo.length === 0 ? <span className="dwp-empty">nothing stored yet</span>
          : step.memo.map(entry => <div key={`${entry.range[0]}-${entry.range[1]}`} className="dwp-memo">
            <b>{entry.range[0]}..{entry.range[1]}</b> → [{entry.values.join(', ')}]
          </div>)}
      </div>
    </section>
    {step.produced ? <section aria-label="Produced values">
      <h4>Produced by {step.op} at split {step.split}</h4>
      <div className="dwp-row">{step.produced.map((value, index) => <span key={index} className="dwp-value">{value}</span>)}</div>
    </section> : null}
    <section aria-label="Values so far">
      <h4>Values for this range ({step.results ? step.results.length : 0})</h4>
      <div className="dwp-row">
        {(step.results ?? []).length === 0 ? <span className="dwp-empty">none yet</span>
          : step.results.map((value, index) => <span key={index} className={`dwp-value${step.phase === 'done' ? ' dwp-value--final' : ''}`}>{value}</span>)}
      </div>
    </section>
    <style>{`
      .dwp-scene{display:flex;flex-direction:column;gap:12px}
      .dwp-scene h4{margin:0 0 6px;font-size:12px}
      .dwp-row{display:flex;gap:6px;flex-wrap:wrap;align-items:flex-end;min-height:30px}
      .dwp-num{display:flex;flex-direction:column;align-items:center;padding:4px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface);font-weight:700}
      .dwp-num i{font-style:normal;font-size:10px;color:var(--text-muted);font-weight:400}
      .dwp-num--range{background:#e0f2fe;border-color:#0ea5e9;color:#0f172a;}
      .dwp-op{padding:4px 8px;font-weight:700;color:var(--text-muted)}
      .dwp-op--range{color:#0369a1}
      .dwp-op--split{background:#fbbf24;border-radius:4px;color:#111827}
      .dwp-frame{padding:3px 8px;border:1px solid var(--border);border-radius:4px;font-size:12px}
      .dwp-frame--top{background:#dbeafe;border-color:#3b82f6;font-weight:700;color:#0f172a;}
      .dwp-list{display:flex;flex-direction:column;gap:4px;font-size:12px}
      .dwp-memo{padding:4px 8px;border-radius:4px;background:var(--surface);border:1px solid var(--border)}
      .dwp-value{padding:4px 8px;border:1px solid #c4b5fd;border-radius:4px;background:#f5f3ff;color:#5b21b6;font-weight:700}
      .dwp-value--final{border:2px solid #7c3aed;background:#ddd6fe;color:#0f172a;}
      .dwp-empty{color:var(--text-muted);font-size:12px}
      .dwp-note{margin:6px 0 0;font-size:11px;color:var(--text-muted)}
    `}</style>
  </div>
}
