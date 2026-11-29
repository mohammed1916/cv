// Unique scene for Problem 409: a letter tally where each count is split into mirrored
// pairs and at most one leftover copy, plus the palindrome that the processed pairs build.
// It reads only the frame it is given, so seeking backward needs no history.
export default function PalindromeTallyScene({ run, step }) {
  const s = run.input
  const processed = step.tally.slice(0, step.paired)
  const leftHalf = processed.map(({ char, count }) => char.repeat(Math.floor(count / 2))).join('')
  const centreEntry = processed.find(({ count }) => count % 2 === 1)
  const centre = step.center && centreEntry ? centreEntry.char : ''
  const preview = leftHalf + centre + [...leftHalf].reverse().join('')

  return <div className="pt-scene">
    <section aria-label="Input letters">
      <h4>Input · {step.phase === 'count' ? `reading position ${step.index + 1} of ${s.length}` : `${s.length} letters`}</h4>
      <div className="pt-row">
        {[...s].map((ch, k) => <span key={k} className={`pt-letter${step.phase === 'count' && k === step.index ? ' pt-letter--current' : ''}${step.phase === 'count' && k <= step.index ? ' pt-letter--seen' : ''}`}>{ch}</span>)}
      </div>
    </section>
    <section aria-label="Frequency tally">
      <h4>Tally · each count becomes mirrored pairs</h4>
      {step.tally.length === 0 ? <span className="pt-empty">no letters counted yet</span> : <div className="pt-tally">
        {step.tally.map(({ char, count }, index) => {
          const pairs = Math.floor(count / 2)
          const odd = count % 2 === 1
          const isCurrent = step.current === char
          const isDone = index < step.paired
          return <div key={char} className={`pt-col${isCurrent ? ' pt-col--current' : ''}${isDone ? ' pt-col--done' : ''}`}>
            <strong>{char}</strong>
            <span className="pt-count">count {count}</span>
            <span className="pt-pairs" aria-label={`${pairs} pairs`}>
              {Array.from({ length: pairs }, (_, p) => <i key={p} className="pt-pair">{char}{char}</i>)}
              {pairs === 0 && <em className="pt-none">no pairs</em>}
            </span>
            {odd && <span className="pt-odd">+1 spare</span>}
          </div>
        })}
      </div>}
    </section>
    <section aria-label="Palindrome built so far">
      <h4>Palindrome so far · length {step.length}</h4>
      <div className="pt-preview">
        {preview === '' ? <span className="pt-empty">empty</span> : <>
          <span className="pt-half">{leftHalf}</span>
          {centre && <span className="pt-centre">{centre}</span>}
          <span className="pt-half">{[...leftHalf].reverse().join('')}</span>
        </>}
      </div>
    </section>
    <style>{`
      .pt-scene{display:flex;flex-direction:column;gap:12px}
      .pt-scene h4{margin:0 0 6px;font-size:12px}
      .pt-row{display:flex;gap:3px;flex-wrap:wrap}
      .pt-letter{padding:4px 6px;border:1px solid var(--border);border-radius:4px;font-family:monospace;font-weight:700;background:var(--surface2)}
      .pt-letter--seen{background:#fce7f3;border-color:#f9a8d4;color:#0f172a;}
      .pt-letter--current{border:2px solid #ec4899;background:#fbcfe8;color:#831843}
      .pt-tally{display:flex;gap:8px;flex-wrap:wrap}
      .pt-col{display:flex;flex-direction:column;align-items:center;gap:4px;min-width:72px;padding:8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-size:12px}
      .pt-col strong{font-family:monospace;font-size:16px}
      .pt-col--current{border:2px solid #ec4899}
      .pt-col--done{background:#f0fdf4;border-color:#86efac;color:#0f172a;}
      .pt-count{color:var(--text-muted)}
      .pt-pairs{display:flex;gap:3px;flex-wrap:wrap;justify-content:center}
      .pt-pair{font-style:normal;font-family:monospace;padding:2px 4px;border-radius:3px;background:#d1fae5;color:#065f46;font-weight:700}
      .pt-none{color:var(--text-muted)}
      .pt-odd{padding:2px 6px;border:1px dashed #db2777;border-radius:4px;color:#9d174d;font-weight:600}
      .pt-preview{display:flex;gap:2px;align-items:center;min-height:36px;padding:8px;border-radius:6px;background:var(--surface);font-family:monospace;font-size:16px;flex-wrap:wrap}
      .pt-half{color:#047857;font-weight:700}
      .pt-centre{padding:2px 8px;border:2px solid #db2777;border-radius:4px;color:#9d174d;font-weight:700;background:#fdf2f8}
      .pt-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
