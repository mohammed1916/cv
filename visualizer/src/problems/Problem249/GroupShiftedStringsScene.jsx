// Unique scene for Problem 249: each word's letters with the cyclic gap between neighbours,
// and the groups built so far. It reads only the frame it is given.
function gap(a, b) {
  return (b.charCodeAt(0) - a.charCodeAt(0) + 26) % 26
}

export default function GroupShiftedStringsScene({ run, step }) {
  const word = step.word
  return <div className="gss-scene">
    <section aria-label="Current word">
      <h4>Current word</h4>
      {word === null
        ? <p className="gss-muted">{step.phase === 'done' ? 'Every word has been placed.' : 'No word selected yet.'}</p>
        : <>
          <div className="gss-tiles">
            {[...word].map((letter, i) => <span key={i} className="gss-pair">
              <span className="gss-tile">{letter}</span>
              {i < word.length - 1 && <span className="gss-gap">+{gap(letter, word[i + 1])}</span>}
            </span>)}
          </div>
          <p className="gss-muted">Signature: <code>{step.signature || '(single letter, empty gaps)'}</code></p>
        </>}
    </section>
    <section aria-label="Groups">
      <h4>Groups so far ({step.groups.length} of {run.result.length} final)</h4>
      {step.groups.length === 0 ? <p className="gss-muted">No groups yet.</p> : step.groups.map(group => {
        const current = step.signature !== null && group.signature === step.signature
        return <div key={group.signature || 'empty'} className={`gss-group${current ? ' gss-group--current' : ''}`}>
          <span className="gss-sig">[{group.signature || 'empty'}]</span>
          <span className="gss-members">{group.members.map((member, i) => <b key={`${i}-${member}`} className={current && member === word && i === group.members.length - 1 ? 'gss-member--new' : ''}>{member}</b>)}</span>
        </div>
      })}
    </section>
    <style>{`
      .gss-scene{display:flex;flex-direction:column;gap:12px}
      .gss-scene h4{margin:0 0 6px;font-size:12px}
      .gss-muted{color:var(--text-muted);font-size:12px;margin:4px 0}
      .gss-tiles{display:flex;flex-wrap:wrap;gap:4px;align-items:center}
      .gss-pair{display:inline-flex;align-items:center;gap:2px}
      .gss-tile{padding:6px 10px;border:1px solid #06b6d4;border-radius:4px;background:#cffafe;color:#155e75;font-weight:700}
      .gss-gap{font-size:11px;color:var(--text-muted);min-width:24px;text-align:center}
      .gss-group{display:flex;gap:8px;align-items:center;padding:6px;border:1px solid var(--border);border-radius:6px;margin-bottom:4px;flex-wrap:wrap}
      .gss-group--current{border:2px solid #0891b2;background:#ecfeff;color:#0f172a;}
      .gss-sig{font-family:monospace;font-size:12px;color:var(--text-muted)}
      .gss-members{display:flex;gap:4px;flex-wrap:wrap}
      .gss-members b{padding:3px 8px;border-radius:4px;background:#f3f4f6;color:#111827}
      .gss-member--new{background:#fde68a!important;color:#0f172a;}
    `}</style>
  </div>
}
