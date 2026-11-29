// Unique scene for Problem 243: the word list with the latest index of each target word and the current gap.
// It reads only the frame it is given, so seeking backward needs no history.
export default function ShortestWordDistanceScene({ run, step }) {
  const { words, word1, word2 } = run.input
  const gapText = step.distance !== undefined ? `|${step.index1} − ${step.index2}| = ${step.distance}` : 'no pair measured yet'
  return <div className="swd-scene">
    <section aria-label="Word list">
      <h4>Words (index in small text)</h4>
      <div className="swd-row">
        {words.map((word, index) => {
          const current = index === step.i
          const isLatest1 = index === step.index1
          const isLatest2 = index === step.index2
          const cls = ['swd-word',
            current ? 'swd-word--current' : '',
            isLatest1 || isLatest2 ? 'swd-word--latest' : '',
            step.phase === 'measure' && (isLatest1 || isLatest2) ? 'swd-word--pair' : ''].join(' ')
          return <div key={index} className={cls} aria-label={`index ${index} ${word}`}>
            <span>{word}</span>
            <i>{index}</i>
            {word === word1 ? <b className="swd-tag">word1</b> : word === word2 ? <b className="swd-tag swd-tag--2">word2</b> : null}
          </div>
        })}
      </div>
      <p className="swd-legend">Outlined: the word being read. Gold: the latest index of word1 or word2.</p>
    </section>
    <section aria-label="Latest indexes">
      <h4>Latest indexes</h4>
      <p className="swd-state">word1 "{word1}": {step.index1 >= 0 ? step.index1 : 'not seen'}</p>
      <p className="swd-state">word2 "{word2}": {step.index2 >= 0 ? step.index2 : 'not seen'}</p>
    </section>
    <section aria-label="Gap">
      <h4>Gap</h4>
      <p className="swd-state">{gapText}</p>
      <p className="swd-state">Best so far: <b>{step.best === null ? 'none yet' : step.best}</b></p>
    </section>
    <style>{`
      .swd-scene{display:flex;flex-direction:column;gap:12px}
      .swd-scene h4{margin:0 0 6px;font-size:12px}
      .swd-row{display:flex;gap:6px;flex-wrap:wrap}
      .swd-word{position:relative;display:flex;flex-direction:column;align-items:center;min-width:56px;padding:8px 8px 4px;border:1px solid var(--border);border-radius:6px;background:var(--surface);font-family:monospace;font-size:13px}
      .swd-word i{font-style:normal;font-size:10px;color:var(--text-muted)}
      .swd-word--current{outline:2px solid #0ea5e9}
      .swd-word--latest{background:#fef3c7;border-color:#b45309;color:#0f172a;}
      .swd-word--pair{background:#fbbf24;font-weight:700;color:#0f172a;}
      .swd-tag{position:absolute;top:-8px;font-size:9px;padding:0 4px;border-radius:3px;background:#0ea5e9;color:#fff}
      .swd-tag--2{background:#8b5cf6}
      .swd-state{margin:0 0 4px;font-size:12px}
      .swd-legend{margin:6px 0 0;font-size:11px;color:var(--text-muted)}
    `}</style>
  </div>
}
