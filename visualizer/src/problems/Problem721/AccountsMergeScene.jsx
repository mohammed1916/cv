// Unique scene for Problem 721: each email with its union-find parent, and the merged groups built so far.
// It reads only the frame it is given, so seeking backward needs no history.
const PALETTE = ['#0ea5e9', '#22c55e', '#f59e0b', '#a855f7', '#ef4444', '#14b8a6', '#eab308', '#6366f1']

export default function AccountsMergeScene({ run, step }) {
  const rootIndex = i => { let x = i; while (step.parent[x] !== x) x = step.parent[x]; return x }
  const rootOrder = [...new Set(step.emails.map((_, i) => rootIndex(i)))]
  const colourOf = i => PALETTE[rootOrder.indexOf(rootIndex(i)) % PALETTE.length]
  const highlighted = new Set(step.highlighted)
  return <div className="am-scene">
    <section aria-label="Emails and parents">
      <h4>Emails and union-find parent ({step.emails.length} distinct)</h4>
      <div className="am-emails">
        {step.emails.map((email, i) => {
          const isRoot = step.parent[i] === i
          return <div key={email} className={`am-email${highlighted.has(email) ? ' am-email--hot' : ''}${isRoot ? ' am-email--root' : ''}`}
            style={{ borderColor: colourOf(i) }}>
            <strong>{email}</strong>
            <span>{isRoot ? 'ROOT' : `→ ${step.emails[step.parent[i]]}`}</span>
            <small>name {step.owner[i]}</small>
          </div>
        })}
      </div>
    </section>
    <section aria-label="Current pair">
      <h4>Current pair</h4>
      <p className="am-text">{step.pair ? `${step.pair[0]} and ${step.pair[1]}` : 'none'}</p>
    </section>
    <section aria-label="Groups">
      <h4>Groups so far ({step.groups.length})</h4>
      <div className="am-groups">
        {step.groups.length === 0 ? <span className="am-empty">none yet</span>
          : step.groups.map((list, g) => <div key={list.join('|')} className="am-group" style={{ borderColor: PALETTE[g % PALETTE.length] }}>
            <strong>{step.owner[step.emails.indexOf(list[0])]}</strong>
            <span>{list.join(', ')}</span>
          </div>)}
      </div>
    </section>
    <style>{`
      .am-scene{display:flex;flex-direction:column;gap:12px;min-width:0;max-width:100%}
      .am-scene h4{margin:0 0 6px;font-size:12px}
      .am-emails,.am-groups{display:flex;flex-wrap:wrap;gap:6px}
      .am-email{border:2px solid;border-radius:6px;padding:6px 8px;display:grid;gap:2px;font-size:12px;background:var(--surface)}
      .am-email span{font-family:monospace;font-size:11px}
      .am-email small,.am-empty{color:var(--text-muted);font-size:11px}
      .am-email--root{font-weight:700}
      .am-email--hot{box-shadow:0 0 0 2px #0ea5e9;background:var(--tint-sky-pale-bg);color:var(--tint-sky-pale-ink);}
      .am-group{border:2px solid;border-radius:8px;padding:6px 8px;display:grid;gap:2px;font-size:12px}
      .am-group span{font-family:monospace;font-size:11px;word-break:break-all}
      .am-text{margin:0;font-family:monospace;font-size:13px}
      .am-email,.am-group{min-width:0;max-width:100%;box-sizing:border-box}
      .am-email span,.am-group span{overflow-wrap:anywhere;word-break:break-all}
      @media (max-width:480px){.am-emails,.am-groups{gap:4px}.am-email,.am-group{font-size:11px;padding:5px 6px}.am-text{font-size:12px;overflow-wrap:anywhere}}
    `}</style>
  </div>
}
