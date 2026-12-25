export default function OverviewVisual() {
  const emails = ['a@mail.com', 'b@site.org', 'c@mail.com']
  return (
    <div className="ov3059" role="img" aria-label="Keep only emails ending in .com and count them by domain">
      <style>{`
        .ov3059 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov3059 .r { display: flex; gap: 8px; align-items: center; padding: 4px 10px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-family: monospace; }
        .ov3059 .com { border-color: var(--primary); animation: ov3059-c 3.2s ease-in-out infinite; }
        .ov3059 .dom { color: var(--primary); font-weight: 700; }
        .ov3059 .skip { opacity: 0.4; }
        .ov3059 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3059-c { 0%, 100% { opacity: 0.6 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3059 * { animation: none !important } }
      `}</style>
      {emails.map(e => {
        const dom = e.split('@')[1]
        const ok = dom.endsWith('.com')
        return (
          <div key={e} className={`r ${ok ? 'com' : 'skip'}`}>
            <span>{e}</span>
            {ok && <span className="dom">{dom}</span>}
          </div>
        )
      })}
      <div className="info">the part after @ is the domain; only .com endings count</div>
    </div>
  )
}
