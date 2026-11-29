// Unique scene for Problem 556: the digits as tiles, with the pivot, its successor and the
// tail after the pivot marked. Reads only the frame it is given.
export default function NextGreaterScene({ run, step }) {
  const digits = step.digits ?? []
  const pivot = step.pivot
  const successor = step.successor
  const hasPivot = pivot !== null && pivot !== undefined
  return <div className="ng-scene">
    <section aria-label="Digits">
      <h4>Digits of {run.input}</h4>
      <div className="ng-digits">
        {digits.map((digit, index) => {
          const isPivot = hasPivot && index === pivot
          const isSucc = successor !== null && successor !== undefined && index === successor
          const isTail = hasPivot && index > pivot && step.phase === 'reverse'
          return <div key={index} className={`ng-tile${isPivot ? ' ng-tile--pivot' : ''}${isSucc ? ' ng-tile--succ' : ''}${isTail ? ' ng-tile--tail' : ''}`}>
            <b>{digit}</b>
            <small>{index}</small>
            <small>{isPivot ? 'pivot' : isSucc ? 'successor' : ''}</small>
          </div>
        })}
      </div>
    </section>
    <section aria-label="Legend">
      <p className="ng-note">Pivot: the rightmost digit smaller than the digit after it. Successor: the smallest later digit larger than the pivot.</p>
    </section>
    {step.result !== undefined && <section aria-label="Result" className="ng-result">
      <h4>Next greater permutation</h4>
      <strong>{step.result}</strong>
    </section>}
    <style>{`
      .ng-scene{display:flex;flex-direction:column;gap:12px}
      .ng-scene h4{margin:0 0 6px;font-size:12px}
      .ng-digits{display:flex;flex-wrap:wrap;gap:6px}
      .ng-tile{display:flex;flex-direction:column;align-items:center;min-width:44px;padding:6px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface)}
      .ng-tile b{font-size:18px;font-family:monospace}
      .ng-tile small{font-size:10px;color:var(--text-muted);min-height:12px}
      .ng-tile--pivot{border:2px solid #a78bfa;background:#ede9fe;color:#0f172a;}
      .ng-tile--succ{border:2px solid #22c55e;background:#dcfce7;color:#0f172a;}
      .ng-tile--tail{background:#fef9c3;color:#0f172a;}
      .ng-note{margin:0;font-size:12px;color:var(--text-muted)}
      .ng-result strong{font-size:20px;font-family:monospace}
    `}</style>
  </div>
}
