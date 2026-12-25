export default function OverviewVisual() {
  const words = ['aab', 'bbc', 'cd']
  return (
    <div className="ov3035" role="img" aria-label="Swap letters across words freely; count how many palindromes the words can be rearranged into">
      <style>{`
        .ov3035 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov3035 .row { display: flex; gap: 10px; }
        .ov3035 .w { padding: 6px 10px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-family: monospace; }
        .ov3035 .pool { display: flex; gap: 3px; flex-wrap: wrap; justify-content: center; max-width: 220px; }
        .ov3035 .t { width: 22px; height: 22px; display: grid; place-items: center; border-radius: 5px; background: var(--primary); color: #fff; font-size: 11px; font-weight: 700; animation: ov3035-t 3.6s ease-in-out infinite; }
        .ov3035 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3035-t { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-3px) } }
        @media (prefers-reduced-motion: reduce) { .ov3035 * { animation: none !important } }
      `}</style>
      <div className="row">{words.map(w => <span key={w} className="w">{w}</span>)}</div>
      <div className="pool" aria-hidden="true">
        {words.join('').split('').map((c, i) => <span key={i} className="t" style={{ animationDelay: `${i * 0.1}s` }}>{c}</span>)}
      </div>
      <div className="info">pool all letters, then count how many palindromes you can build</div>
    </div>
  )
}
