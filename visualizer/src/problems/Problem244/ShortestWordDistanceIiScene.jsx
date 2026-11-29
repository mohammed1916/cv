// Unique scene for Problem 244: the word strip, the two sorted position lists and their pointers.
// It reads only the frame it is given, so seeking backward needs no history.
function PositionRow({ label, list, pointer, tone }) {
  return <div className="swd2-row">
    <span className="swd2-label">{label}</span>
    {list.length === 0 ? <span className="swd2-empty">no positions yet</span>
      : list.map((position, index) => <span key={index} className={`swd2-pos swd2-pos--${tone}${pointer === index ? ' swd2-pos--pointer' : ''}`}>
          {position}{pointer === index ? ' (pointer)' : ''}
        </span>)}
  </div>
}

export default function ShortestWordDistanceIiScene({ run, step }) {
  const { words, word1, word2 } = run.input
  return <div className="swd2-scene">
    <section aria-label="Word list">
      <h4>Words with positions</h4>
      <div className="swd2-strip">
        {words.map((word, index) => {
          const tone = word === word1 ? 'a' : word === word2 ? 'b' : ''
          const current = step.i === index
          return <span key={index} className={`swd2-cell${tone ? ` swd2-cell--${tone}` : ''}${current ? ' swd2-cell--current' : ''}`}>
            <b>{word}</b><small>[{index}]</small>
          </span>
        })}
      </div>
    </section>
    <section aria-label="Sorted position lists">
      <h4>Sorted positions of the two query words</h4>
      <PositionRow label={`A: ${word1}`} list={step.a} pointer={step.p} tone="a" />
      <PositionRow label={`B: ${word2}`} list={step.b} pointer={step.q} tone="b" />
    </section>
    <p className="swd2-best" role="status">
      Smallest gap so far: {step.best ?? 'none yet'}
      {step.pair ? `, last pair ${step.pair[0]} and ${step.pair[1]}` : ''}
    </p>
    <style>{`
      .swd2-scene{display:flex;flex-direction:column;gap:12px}
      .swd2-scene h4{margin:0 0 6px;font-size:12px}
      .swd2-strip{display:flex;flex-wrap:wrap;gap:4px}
      .swd2-cell{display:flex;flex-direction:column;align-items:center;min-width:52px;padding:4px 6px;border:1px solid var(--border);border-radius:6px;font-size:12px}
      .swd2-cell small{color:var(--text-muted)}
      .swd2-cell--a{border-color:#0ea5e9;background:#e0f2fe;color:#0f172a;}
      .swd2-cell--b{border-color:#f59e0b;background:#fef3c7;color:#0f172a;}
      .swd2-cell--current{outline:2px solid #111827}
      .swd2-row{display:flex;flex-wrap:wrap;gap:4px;align-items:center;min-height:32px;margin-bottom:6px}
      .swd2-label{font-size:12px;font-weight:700;margin-right:6px}
      .swd2-pos{padding:4px 8px;border-radius:4px;font-size:12px;font-weight:700}
      .swd2-pos--a{background:#e0f2fe;color:#075985;border:1px solid #0ea5e9}
      .swd2-pos--b{background:#fef3c7;color:#92400e;border:1px solid #f59e0b}
      .swd2-pos--pointer{outline:2px solid #111827}
      .swd2-empty{color:var(--text-muted);font-size:12px}
      .swd2-best{margin:0;font-size:13px;font-weight:700}
    `}</style>
  </div>
}
