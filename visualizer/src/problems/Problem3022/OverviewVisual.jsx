export default function OverviewVisual() {
  const vals = [3, 5, 6]
  return (
    <div className="ov3022" role="img" aria-label="Merge neighbouring values with AND-style operations to shrink the OR of what remains">
      <style>{`
        .ov3022 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; font-family: monospace; }
        .ov3022 .row { display: flex; gap: 8px; }
        .ov3022 .c { padding: 6px 10px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov3022 .m { color: var(--primary); border-color: var(--primary); font-weight: 700; animation: ov3022-m 3.2s ease-in-out infinite; }
        .ov3022 .info { color: var(--text-dim); font-size: 11px; font-family: inherit; }
        @keyframes ov3022-m { 0%, 100% { opacity: 0.4 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3022 * { animation: none !important } }
      `}</style>
      <div className="row">
        {vals.map((v, i) => <div key={i} className={`c ${i < 2 ? 'm' : ''}`}>{v.toString(2).padStart(3, '0')}</div>)}
      </div>
      <div className="info">a limited number of merges; aim for the smallest OR of what remains</div>
    </div>
  )
}
