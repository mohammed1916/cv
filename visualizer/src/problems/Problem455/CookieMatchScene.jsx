// Unique scene for Problem 455: sorted children and cookies with the two pointers, the pairs made so far
// and the cookies passed over. It reads only the frame it is given.
export default function CookieMatchScene({ run, step }) {
  const pointing = step.phase !== 'start' && step.phase !== 'sorted'
  const fedBy = new Map(step.pairs.map(([child, cookie]) => [child, cookie]))
  const usedCookies = new Set(step.pairs.map(([, cookie]) => cookie))
  return <div className="cm-scene">
    <section aria-label="Children">
      <h4>Children: greed factors</h4>
      <div className="cm-row">
        {step.greed.map((value, k) => {
          const pointer = pointing && k === step.i && step.i < step.greed.length
          const tone = fedBy.has(k) ? ' cm-item--fed' : pointer ? ' cm-item--pointer' : ''
          return <div key={k} className={`cm-item${tone}`}>
            <span>{value}</span>
            <small>{fedBy.has(k) ? `cookie ${step.cookies[fedBy.get(k)]}` : pointer ? 'i' : ''}</small>
          </div>
        })}
      </div>
    </section>
    <section aria-label="Cookies">
      <h4>Cookies: sizes</h4>
      <div className="cm-row">
        {step.cookies.map((value, k) => {
          const pointer = pointing && k === step.j && step.j < step.cookies.length
          const passed = k < step.j && !usedCookies.has(k)
          const tone = usedCookies.has(k) ? ' cm-item--fed' : pointer ? ' cm-item--pointer' : passed ? ' cm-item--passed' : ''
          return <div key={k} className={`cm-item${tone}`}>
            <span>{value}</span>
            <small>{usedCookies.has(k) ? 'given' : pointer ? 'j' : passed ? 'passed' : ''}</small>
          </div>
        })}
      </div>
      {step.cookies.length === 0 && <p className="cm-note">No cookies: nobody can be satisfied.</p>}
    </section>
    <section aria-label="Satisfied count">
      <h4>Satisfied children</h4>
      <div className="cm-count"><strong>{step.matched}</strong> of {step.greed.length}</div>
    </section>
    <style>{`
      .cm-scene{display:flex;flex-direction:column;gap:12px}
      .cm-scene h4{margin:0 0 6px;font-size:12px}
      .cm-row{display:flex;gap:6px;flex-wrap:wrap;min-height:58px;align-items:flex-start}
      .cm-item{display:flex;flex-direction:column;align-items:center;min-width:52px;padding:6px 8px;border:2px solid #3b82f6;border-radius:6px;background:#dbeafe;color:#1e40af;font-weight:700;font-size:12px}
      .cm-item small{font-size:10px;font-weight:500;color:var(--text-muted)}
      .cm-item--pointer{background:#fef08a;border-color:#eab308;color:#713f12}
      .cm-item--fed{background:#d1fae5;border-color:#10b981;color:#047857}
      .cm-item--passed{background:#fecdd3;border-color:#f87171;color:#dc2626}
      .cm-count{font-size:12px}
      .cm-count strong{font-size:28px;color:#15803d;margin-right:6px}
      .cm-note{margin:4px 0 0;font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}
