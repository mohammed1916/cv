// Two strips: the array being read (run highlighted, read pointer marked) and the written prefix (write pointer marked).
export default function StringCompressionScene({ run, step }) {
  const chars = step.chars
  const inRun = index => step.ch !== null && index >= step.runStart && index < step.read
  return <div className="sc-scene">
    <section aria-label="Array being read">
      <h4>Array: read pointer at {step.read}, run starts at {step.runStart}</h4>
      <div className="sc-strip">
        {run.input.map((original, index) => {
          const cls = ['sc-cell',
            index === step.read && step.read < run.input.length ? 'sc-cell--read' : '',
            inRun(index) ? 'sc-cell--run' : '',
            index < step.write ? 'sc-cell--written' : ''].join(' ')
          return <div key={index} className={cls}>
            <span className="sc-idx">{index}</span>
            <strong>{chars[index] ?? original}</strong>
          </div>
        })}
      </div>
    </section>
    <section aria-label="Written prefix">
      <h4>Written prefix: write pointer at {step.write}, count {step.count}</h4>
      <div className="sc-strip">
        {step.write === 0 ? <span className="sc-empty">nothing written yet</span>
          : chars.slice(0, step.write).map((c, index) => <div key={index} className={`sc-cell sc-cell--out${index === step.write - 1 ? ' sc-cell--last' : ''}`}>
            <span className="sc-idx">{index}</span>
            <strong>{c}</strong>
          </div>)}
      </div>
    </section>
    <style>{`
      .sc-scene{display:flex;flex-direction:column;gap:12px;font-size:12px}
      .sc-scene h4{margin:0 0 6px;font-size:12px}
      .sc-strip{display:flex;gap:4px;flex-wrap:wrap;min-height:40px}
      .sc-cell{min-width:28px;display:flex;flex-direction:column;align-items:center;padding:3px 4px;border:2px solid var(--border);border-radius:5px;background:var(--surface)}
      .sc-cell strong{font-size:13px}
      .sc-idx{color:var(--text-muted);font-size:10px}
      .sc-cell--run{background:#dbeafe;border-color:#60a5fa;color:#0f172a;}
      .sc-cell--read{border-color:#dc2626;border-style:dashed}
      .sc-cell--written{opacity:.7}
      .sc-cell--out{background:#ecfdf5;border-color:#10b981;color:#0f172a;}
      .sc-cell--last{border-color:#16a34a;border-width:3px}
      .sc-empty{color:var(--text-muted)}
    `}</style>
  </div>
}
