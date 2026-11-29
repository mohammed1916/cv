// Unique scene for Problem 30: the string with its candidate window, the word slice being read,
// and the seen-versus-needed table. It reads only the frame it is given.
export default function SubstringConcatenationScene({ run, step }) {
  const { s, words } = run.input
  const [winStart, winEnd] = step.window ?? [-1, -1]
  const distinct = Object.keys(step.need)
  return <div className="sc-scene">
    <section aria-label="Words">
      <h4>Words (each {step.wlen} characters, {step.k} needed)</h4>
      <div className="sc-words">
        {words.map((word, index) => <span key={`${index}-${word}`} className="sc-word">{word}</span>)}
      </div>
    </section>
    <section aria-label="String">
      <h4>String s</h4>
      <div className="sc-string">
        {[...s].map((ch, index) => {
          const inWindow = index >= winStart && index <= winEnd
          const inWord = index >= step.wordStart && index <= step.wordEnd
          const hit = step.result.some(r => index >= r && index < r + step.total)
          const cls = ['sc-ch', inWindow && 'sc-ch--window', hit && 'sc-ch--hit', inWord && 'sc-ch--word'].filter(Boolean).join(' ')
          return <span key={index} className={cls} title={`index ${index}`}>
            <i>{index}</i>{ch}
          </span>
        })}
      </div>
      <p className="sc-caption">
        {step.window ? `Window [${winStart}..${winEnd}] = "${s.slice(winStart, winEnd + 1)}"` : 'No window yet'}
        {step.word !== null && <> · current slice <b>"{step.word}"</b> at {step.wordStart}..{step.wordEnd}</>}
      </p>
    </section>
    <div className="sc-row">
      <section aria-label="Seen in this window" className="sc-half">
        <h4>Seen vs needed</h4>
        {distinct.length === 0 ? <span className="sc-empty">no counts</span> : distinct.map(word => {
          const seen = step.seen[word] ?? 0
          return <div key={word} className={`sc-count${seen > step.need[word] ? ' sc-count--over' : ''}`}>
            <span>{word}</span><b>{seen} / {step.need[word]}</b>
          </div>
        })}
      </section>
      <section aria-label="Recorded indices" className="sc-half">
        <h4>Result indices ({step.result.length})</h4>
        <div className="sc-results">
          {step.result.length === 0 ? <span className="sc-empty">none yet</span>
            : step.result.map(index => <span key={index} className="sc-index">{index}</span>)}
        </div>
      </section>
    </div>
    <style>{`
      .sc-scene{display:flex;flex-direction:column;gap:12px}
      .sc-scene h4{margin:0 0 6px;font-size:12px}
      .sc-words{display:flex;flex-wrap:wrap;gap:6px}
      .sc-word{padding:4px 8px;border:1px solid #fca5a5;border-radius:4px;background:#fef2f2;font-family:monospace;font-size:12px;color:#0f172a;}
      .sc-string{display:flex;flex-wrap:wrap;gap:2px;padding:6px;border-radius:4px;background:var(--surface)}
      .sc-ch{position:relative;display:inline-flex;align-items:center;justify-content:center;min-width:20px;height:28px;border-radius:3px;font-family:monospace;font-weight:700;font-size:13px;color:var(--text)}
      .sc-ch i{position:absolute;top:-12px;left:0;right:0;text-align:center;font-style:normal;font-size:9px;font-weight:400;color:var(--text-muted)}
      .sc-ch--window{background:#e0f2fe;color:#0f172a;}
      .sc-ch--hit{box-shadow:inset 0 -3px 0 #22c55e}
      .sc-ch--word{background:#fbbf24;transform:translateY(-3px);color:#0f172a;}
      .sc-caption{margin:8px 0 0;font-size:12px;color:var(--text-muted)}
      .sc-row{display:grid;grid-template-columns:1fr 1fr;gap:12px}
      .sc-half{min-width:0}
      .sc-count{display:flex;justify-content:space-between;gap:8px;padding:4px 6px;border:1px solid var(--border);border-radius:4px;font-size:12px;margin-bottom:4px}
      .sc-count--over{border:2px solid #ef4444;color:#b91c1c}
      .sc-results{display:flex;flex-wrap:wrap;gap:6px;min-height:28px}
      .sc-index{padding:4px 8px;border-radius:4px;border:1px solid #86efac;background:#f0fdf4;color:#15803d;font-weight:700}
      .sc-empty{color:var(--text-muted);font-size:12px}
      @media (max-width: 640px){.sc-row{grid-template-columns:1fr}}
    `}</style>
  </div>
}
