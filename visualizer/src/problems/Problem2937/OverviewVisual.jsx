export default function OverviewVisual() {
  const strs = ['abca', 'bca', 'cab']
  return (
    <div className="ov2937" role="img" aria-label="Delete letters from the ends of three strings until they all match">
      <style>{`
        .ov2937 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; font-family: monospace; }
        .ov2937 .s { display: flex; gap: 3px; }
        .ov2937 .ch { width: 18px; text-align: center; padding: 3px 0; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); }
        .ov2937 .del { color: #dc2626; animation: ov2937-del 3.6s ease-in-out infinite; }
        .ov2937 .info { color: var(--text-dim); font-size: 11px; font-family: inherit; }
        @keyframes ov2937-del { 0%, 30% { opacity: 1 } 55%, 100% { opacity: 0.2 } }
        @media (prefers-reduced-motion: reduce) { .ov2937 * { animation: none !important } }
      `}</style>
      {strs.map((s, r) => (
        <div key={r} className="s">
          {s.split('').map((c, i) => <span key={i} className={`ch ${i === 0 && r === 0 ? 'del' : ''}`}>{c}</span>)}
        </div>
      ))}
      <div className="info">trim from the ends only; report −1 if the strings can never match</div>
    </div>
  )
}
