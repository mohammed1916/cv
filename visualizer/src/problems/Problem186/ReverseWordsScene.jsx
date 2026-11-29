// Unique scene for Problem 186: the character array as tiles, with the swap pointers,
// the current word range and the scan position. It reads only the frame it is given.
export default function ReverseWordsScene({ run, step }) {
  const inRange = index => step.wordRange !== null && index >= step.wordRange[0] && index <= step.wordRange[1]
  return <div className="rwii-scene">
    <section aria-label="Character array">
      <h4>Character array (in place)</h4>
      <div className="rwii-tiles">
        {step.arr.map((ch, index) => {
          const swapped = step.swapped !== null && (index === step.swapped[0] || index === step.swapped[1])
          const pointer = [step.left === index ? 'L' : '', step.right === index ? 'R' : '', step.i === index ? 'i' : '', step.start === index ? 's' : ''].filter(Boolean).join(' ')
          return <div key={index} className={`rwii-cell${inRange(index) ? ' rwii-cell--word' : ''}${swapped ? ' rwii-cell--swap' : ''}`}>
            <span className="rwii-pointer">{pointer || ' '}</span>
            <span className="rwii-char">{ch === ' ' ? '␣' : ch}</span>
            <span className="rwii-index">{index}</span>
          </div>
        })}
      </div>
      <p className="rwii-legend">L and R: swap pointers. s: word start. i: scan position. Shaded: current word.</p>
    </section>
    <section aria-label="Current text">
      <h4>Text now</h4>
      <div className="rwii-text">{step.arr.join('') || '(empty)'}</div>
    </section>
    <style>{`
      .rwii-scene{display:flex;flex-direction:column;gap:12px}
      .rwii-scene h4{margin:0 0 6px;font-size:12px}
      .rwii-tiles{display:flex;flex-wrap:wrap;gap:4px}
      .rwii-cell{display:flex;flex-direction:column;align-items:center;min-width:24px;padding:4px 3px;border:1px solid var(--border);border-radius:4px;font-size:12px}
      .rwii-cell--word{background:#f1f5f9;color:#0f172a;}
      .rwii-cell--swap{background:#fde68a;font-weight:700;color:#0f172a;}
      .rwii-pointer{min-height:14px;color:#0369a1;font-weight:700;font-size:10px}
      .rwii-char{font-family:ui-monospace,monospace;font-size:14px}
      .rwii-index{color:var(--text-muted);font-size:10px}
      .rwii-legend{margin:6px 0 0;color:var(--text-muted);font-size:11px}
      .rwii-text{font-family:ui-monospace,monospace;font-size:14px;padding:6px;border-radius:4px;background:var(--surface);overflow-wrap:anywhere}
    `}</style>
  </div>
}
