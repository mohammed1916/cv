// Unique scene for Problem 87: the two full strings, the pair under test with its split and
// orientation, and the memo table. It reads only the frame it is given.
function Halves({ text, split, tone }) {
  const cut = split == null ? text.length : split
  return <span className="ss-halves">
    <span className={`ss-part ss-part--${tone}`}>{text.slice(0, cut) || '∅'}</span>
    {split != null && <span className="ss-cut" aria-hidden="true">|</span>}
    {split != null && <span className={`ss-part ss-part--${tone}`}>{text.slice(cut) || '∅'}</span>}
  </span>
}

export default function ScrambleStringScene({ run, step }) {
  const { s1, s2 } = run.input
  const split = step.splitIndex
  const n = s1.length
  const swapped = step.branch === 'swap'
  const memoTail = step.memo.slice(-6)
  return <div className="ss-scene">
    <section aria-label="Input strings">
      <h4>s1 and s2</h4>
      <div className="ss-letters">{[...s1].map((ch, index) => <b key={`a${index}`} className="ss-letter ss-letter--s1">{ch}</b>)}</div>
      <div className="ss-letters">{[...s2].map((ch, index) => <b key={`b${index}`} className="ss-letter ss-letter--s2">{ch}</b>)}</div>
    </section>
    <section aria-label="Current pair" className="ss-current">
      <h4>Current pair (depth {step.depth})</h4>
      <div className="ss-pair">
        <div><small>a</small><Halves text={step.a} split={split} tone="s1" /></div>
        <div><small>b</small>
          {split == null
            ? <Halves text={step.b} split={null} tone="s2" />
            : swapped
              ? <span><Halves text={step.b.slice(0, n - split)} split={null} tone="s2" /> <em>(swapped halves)</em>
                <span className="ss-halves"><span className="ss-part ss-part--s2">{step.b.slice(n - split)}</span></span></span>
              : <Halves text={step.b} split={split} tone="s2" />}
        </div>
      </div>
      {split != null && <p className="ss-branch">{swapped ? 'Orientation: swapped' : 'Orientation: kept'}, split at {split}</p>}
    </section>
    <section aria-label="Memo table">
      <h4>Memo ({step.memoSize} stored)</h4>
      <div className="ss-memo">
        {memoTail.length === 0 ? <span className="ss-empty">nothing stored yet</span>
          : memoTail.map(entry => <span key={entry.key} className={`ss-memo-item ${entry.value ? 'ss-yes' : 'ss-no'}`}>{entry.key.replace('|', ' → ')} = {String(entry.value)}</span>)}
      </div>
    </section>
    {step.result !== null && <div className={`ss-result ${step.result ? 'ss-result--yes' : 'ss-result--no'}`} role="status">
      {step.result ? '✓ Scramble' : '✗ Not a scramble'}
    </div>}
    <style>{`
      .ss-scene{display:flex;flex-direction:column;gap:14px;padding:4px}
      .ss-scene h4{margin:0 0 6px;font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:var(--text-muted)}
      .ss-scene small{display:block;font-size:11px;color:var(--text-muted)}
      .ss-letters{display:flex;gap:4px;flex-wrap:wrap;margin-bottom:6px}
      .ss-letter{padding:6px 10px;border-radius:4px;font-family:monospace;font-size:14px}
      .ss-letter--s1{border:2px solid #0284c7;background:#dbeafe;color:#0c4a6e}
      .ss-letter--s2{border:2px solid #dc2626;background:#fee2e2;color:#991b1b}
      .ss-current{padding:10px;border:2px solid #8b5cf6;border-radius:6px}
      .ss-pair{display:flex;flex-direction:column;gap:8px}
      .ss-halves{display:inline-flex;align-items:center;gap:4px;font-family:monospace;font-weight:700}
      .ss-part{padding:4px 8px;border-radius:4px;border:1px solid}
      .ss-part--s1{background:#dbeafe;border-color:#0284c7;color:#0c4a6e}
      .ss-part--s2{background:#fee2e2;border-color:#dc2626;color:#991b1b}
      .ss-cut{color:#b45309;font-weight:900}
      .ss-branch{margin:8px 0 0;font-size:12px;color:var(--text-muted)}
      .ss-scene em{font-size:11px;color:var(--text-muted)}
      .ss-memo{display:flex;gap:6px;flex-wrap:wrap}
      .ss-memo-item{padding:3px 7px;border-radius:4px;font-family:monospace;font-size:12px;border:1px solid}
      .ss-yes{background:#ecfdf5;border-color:#10b981;color:#047857}
      .ss-no{background:#fef2f2;border-color:#ef4444;color:#991b1b}
      .ss-result{padding:12px;border-radius:6px;border:2px solid;text-align:center;font-weight:800;font-family:monospace}
      .ss-result--yes{background:#ecfdf5;border-color:#10b981;color:#047857}
      .ss-result--no{background:#fef2f2;border-color:#ef4444;color:#991b1b}
      .ss-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
