// Unique scene for Problem 320: each letter is skipped into a pending count or kept,
// and completed abbreviations accumulate. It reads only the frame it is given.
export default function GeneralizedAbbreviationScene({ run, step }) {
  const preview = step.phase === 'record-result' ? step.recorded : `${step.partial}${step.count > 0 ? step.count : ''}`
  return <div className="gab-scene">
    <section aria-label="Letter decisions">
      <h4>Letter decisions</h4>
      <div className="gab-chars">
        {step.chars.map(character => <div key={character.idx} className="gab-char">
          <div className={`gab-box gab-box--${character.state}${character.isCurrent ? ' gab-box--current' : ''}`}>{character.ch}</div>
          <span className="gab-tag">{character.state === 'keep' ? 'keep' : character.state === 'abbr' ? 'counted' : ''}</span>
        </div>)}
      </div>
    </section>
    <section aria-label="Building abbreviation">
      <h4>Building</h4>
      <div className="gab-preview">
        <span className="gab-preview-text">{step.phase === 'done' ? '—' : preview || '(empty so far)'}</span>
        <span>index <b>{step.index}</b></span>
        <span>pending count <b>{step.count}</b></span>
      </div>
    </section>
    <section aria-label="Completed abbreviations">
      <h4>Completed ({step.results.length} of {run.result.length})</h4>
      <div className="gab-results">
        {step.results.length === 0 ? <span className="gab-empty">none yet</span>
          : step.results.map((text, index) => <span key={`${index}-${text}`}
            className={`gab-result${index === step.highlightResult ? ' gab-result--new' : ''}`}>{text || 'empty'}</span>)}
      </div>
    </section>
    <style>{`
      .gab-scene{display:flex;flex-direction:column;gap:12px}
      .gab-scene h4{margin:0 0 6px;font-size:12px}
      .gab-chars{display:flex;gap:8px;flex-wrap:wrap}
      .gab-char{display:flex;flex-direction:column;align-items:center;gap:4px}
      .gab-box{width:40px;height:44px;display:flex;align-items:center;justify-content:center;font:700 20px monospace;border:2px solid transparent;border-radius:8px;background:rgba(100,116,139,.15);color:var(--text-muted)}
      .gab-box--keep{background:#22c55e;color:#0b1120}
      .gab-box--abbr{background:#a78bfa;color:#0b1120}
      .gab-box--current{box-shadow:0 0 0 3px rgba(248,250,252,.35);border-color:var(--surface)}
      .gab-tag{font-size:10px;color:var(--text-muted);font-family:monospace}
      .gab-preview{display:flex;gap:14px;flex-wrap:wrap;align-items:center;padding:10px;border-radius:6px;background:rgba(167,139,250,.1);border:1px solid rgba(167,139,250,.35);font-size:12px}
      .gab-preview-text{font:700 20px monospace}
      .gab-results{display:flex;gap:8px;flex-wrap:wrap;min-height:34px}
      .gab-result{padding:6px 10px;border-radius:6px;font:500 14px monospace;border:1px solid rgba(148,163,184,.25);background:rgba(148,163,184,.12)}
      .gab-result--new{background:#22c55e;color:#0b1120;border-color:#22c55e;font-weight:700}
      .gab-empty{font-size:12px;color:var(--text-muted);font-style:italic}
    `}</style>
  </div>
}
