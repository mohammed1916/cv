// Unique scene for Problem 41: the array as cells with their index, a home-slot row 1..n
// showing which values are already in place, and the active index and swap target.
export default function FirstMissingPositiveScene({ run, step }) {
  const n = run.input.length
  const arr = step.arr
  const slots = Array.from({ length: n }, (_, k) => k + 1)
  const present = new Set(arr)
  const inPlace = arr.map((value, index) => value === index + 1)
  return <div className="fmp-scene">
    <section aria-label="Array cells">
      <h4>Array (index shown below each value)</h4>
      <div className="fmp-row">
        {arr.map((value, index) => {
          const cls = [
            'fmp-cell',
            index === step.i ? 'fmp-cell--current' : '',
            index === step.j ? 'fmp-cell--target' : '',
            inPlace[index] ? 'fmp-cell--placed' : '',
          ].join(' ')
          return <div key={index} className={cls}>
            <strong>{value}</strong>
            <small>{index}</small>
          </div>
        })}
      </div>
    </section>
    <section aria-label="Home slots 1 to n">
      <h4>Home slots 1..{n} (a slot is home when its value sits at that index)</h4>
      <div className="fmp-row">
        {slots.map(slot => {
          const home = arr[slot - 1] === slot
          const here = present.has(slot)
          return <div key={slot} className={`fmp-slot${home ? ' fmp-slot--home' : here ? ' fmp-slot--elsewhere' : ''}`}>
            <strong>{slot}</strong>
            <small>{home ? 'home' : here ? 'elsewhere' : 'missing'}</small>
          </div>
        })}
      </div>
    </section>
    <section aria-label="Answer so far">
      <h4>Answer</h4>
      <div className="fmp-answer">{step.answer === null ? 'not yet known' : step.answer}</div>
    </section>
    <style>{`
      .fmp-scene{display:flex;flex-direction:column;gap:12px}
      .fmp-scene h4{margin:0 0 6px;font-size:12px}
      .fmp-row{display:flex;gap:6px;flex-wrap:wrap}
      .fmp-cell,.fmp-slot{min-width:44px;padding:6px;border:1px solid var(--border);border-radius:6px;text-align:center;display:flex;flex-direction:column;align-items:center}
      .fmp-cell small,.fmp-slot small{font-size:10px;color:var(--text-muted)}
      .fmp-cell--current{background:#fbbf24;border-color:#b45309;color:#0f172a;}
      .fmp-cell--target{background:#dbeafe;border-color:#0ea5e9;color:#0f172a;}
      .fmp-cell--placed{background:#dcfce7;border-color:#22c55e;color:#0f172a;}
      .fmp-slot--home{background:#dcfce7;border-color:#22c55e;color:#0f172a;}
      .fmp-slot--elsewhere{background:#fef3c7;border-color:#d97706;color:#0f172a;}
      .fmp-answer{font-size:18px;font-weight:700}
    `}</style>
  </div>
}
