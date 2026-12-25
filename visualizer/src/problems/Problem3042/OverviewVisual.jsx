export default function OverviewVisual() {
  const a = 'ab'
  const b = 'abcab'
  return (
    <div className="ov3042" role="img" aria-label="A pair counts when the earlier word is both a prefix and a suffix of the later word">
      <style>{`
        .ov3042 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov3042 .w { display: flex; gap: 3px; font-family: monospace; }
        .ov3042 .c { width: 22px; text-align: center; padding: 4px 0; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); }
        .ov3042 .pre { border-color: #0ea5e9; color: #0ea5e9; font-weight: 700; animation: ov3042-p 3.2s ease-in-out infinite; }
        .ov3042 .suf { border-color: #f59e0b; color: #f59e0b; font-weight: 700; animation: ov3042-p 3.2s ease-in-out infinite; }
        .ov3042 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3042-p { 0%, 100% { opacity: 0.5 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3042 * { animation: none !important } }
      `}</style>
      <div className="w">{a.split('').map((c, i) => <span key={i} className="c pre">{c}</span>)}</div>
      <div className="w">
        {b.split('').map((c, i) => <span key={i} className={`c ${i < a.length ? 'pre' : ''} ${i >= b.length - a.length ? 'suf' : ''}`}>{c}</span>)}
      </div>
      <div className="info">blue = prefix match, amber = suffix match; both must hold</div>
    </div>
  )
}
