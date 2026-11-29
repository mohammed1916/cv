// Unique scene for Problem 65: the character scan, the three flags and the verdict.
// It reads only the frame it is given, so seeking backward needs no history.
export default function ValidNumberScene({ run, step }) {
  const { chars, flags, idx, phase, valid, done } = step
  const verdictTone = done ? (valid ? 'ok' : 'bad') : valid === false ? 'bad' : 'live'
  const verdict = done
    ? (valid ? 'Valid number' : 'Not a valid number')
    : valid === false ? 'Invalid so far' : 'Valid so far'
  return <div className="vn-scene">
    <section aria-label="Input scan">
      <h4>Input scan</h4>
      <div className="vn-chars">
        {chars.length === 0 && <span className="vn-empty">(empty)</span>}
        {chars.map((c, i) => {
          const current = i === idx
          const rejected = current && valid === false
          const past = idx >= 0 && i < idx
          return <div key={i} className="vn-cell">
            <span className="vn-index">{i}</span>
            <span className={`vn-char${current ? ' vn-char--current' : ''}${rejected ? ' vn-char--bad' : ''}${past ? ' vn-char--past' : ''}`}>{c}</span>
          </div>
        })}
      </div>
    </section>
    <section aria-label="Flags">
      <h4>Flags</h4>
      <div className="vn-flags">
        <Flag label="seenDigit" value={flags.seenDigit} />
        <Flag label="seenDot" value={flags.seenDot} />
        <Flag label="seenExp" value={flags.seenExp} />
        <Flag label="digitAfterExp" value={flags.digitAfterExp} />
      </div>
    </section>
    <section aria-label="Verdict" className={`vn-verdict vn-verdict--${verdictTone}`}>
      <strong>{verdict}</strong>
      <span>{step.message}</span>
      <small>Phase: {phase}{done ? ` · result ${run.result ? 'true' : 'false'}` : ''}</small>
    </section>
    <style>{`
      .vn-scene{display:flex;flex-direction:column;gap:12px}
      .vn-scene h4{margin:0 0 6px;font-size:12px}
      .vn-chars{display:flex;flex-wrap:wrap;gap:6px}
      .vn-cell{display:flex;flex-direction:column;align-items:center;gap:2px}
      .vn-index{font-size:10px;color:var(--text-muted);font-family:monospace}
      .vn-char{display:inline-flex;align-items:center;justify-content:center;width:34px;height:40px;border:2px solid var(--border);border-radius:8px;font:700 18px monospace;background:var(--surface)}
      .vn-char--past{background:#eef2ff;border-color:#c7d2fe;color:#4338ca}
      .vn-char--current{background:#ede9fe;border-color:#8b5cf6;color:#5b21b6;transform:translateY(-4px)}
      .vn-char--bad{background:#fee2e2;border-color:#dc2626;color:#991b1b}
      .vn-empty{font-size:12px;color:var(--text-muted);font-style:italic}
      .vn-flags{display:flex;flex-wrap:wrap;gap:8px}
      .vn-flag{display:flex;flex-direction:column;align-items:center;gap:2px;min-width:92px;padding:8px 10px;border-radius:8px;border:2px solid var(--border);background:var(--surface2)}
      .vn-flag--on{background:#dcfce7;border-color:#16a34a;color:#0f172a;}
      .vn-flag b{font:700 11px monospace;color:var(--text-muted)}
      .vn-flag span{font-weight:800;font-size:13px;color:var(--text-muted)}
      .vn-flag--on span{color:#15803d}
      .vn-verdict{display:flex;flex-direction:column;gap:4px;padding:12px;border-radius:8px;border:2px solid #8b5cf6;background:#faf5ff;font-size:13px;color:#0f172a;}
      .vn-verdict--ok{border-color:#16a34a;background:#f0fdf4;color:#0f172a;}
      .vn-verdict--bad{border-color:#dc2626;background:#fef2f2;color:#0f172a;}
      .vn-verdict small{color:var(--text-muted)}
    `}</style>
  </div>
}

function Flag({ label, value }) {
  return <div className={`vn-flag${value ? ' vn-flag--on' : ''}`}>
    <b>{label}</b>
    <span>{value ? 'true' : 'false'}</span>
  </div>
}
