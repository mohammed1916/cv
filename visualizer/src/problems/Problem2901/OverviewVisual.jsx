export default function OverviewVisual() {
  const chain = ['cat', 'cot', 'cog']
  return (
    <div className="ov2901" role="img" aria-label="Words link into a chain where each step changes one letter and groups alternate">
      <style>{`
        .ov2901 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov2901 .chain { display: flex; align-items: center; gap: 8px; }
        .ov2901 .w { font-family: monospace; padding: 6px 10px; border: 1px solid var(--border); border-radius: 6px; background: var(--surface2); }
        .ov2901 .diff { color: #dc2626; font-weight: 700; animation: ov2901-flash 2.8s ease-in-out infinite; }
        .ov2901 .link { color: var(--primary); animation: ov2901-move 2.8s ease-in-out infinite; }
        .ov2901 .cap { font-size: 11px; color: var(--text-dim); }
        @keyframes ov2901-flash { 0%, 100% { opacity: 0.4 } 50% { opacity: 1 } }
        @keyframes ov2901-move { 0%, 100% { transform: translateX(0) } 50% { transform: translateX(4px) } }
        @media (prefers-reduced-motion: reduce) { .ov2901 * { animation: none !important } }
      `}</style>
      <div className="chain">
        {chain.map((w, i) => [
          <span key={w} className="w">{w.split('').map((ch, j) => <span key={j} className={i > 0 && j === 1 ? 'diff' : ''}>{ch}</span>)}</span>,
          i < chain.length - 1 ? <span key={`${w}-arrow`} className="link">→</span> : null,
        ])}
      </div>
      <div className="cap">one letter changes per step, groups alternate</div>
    </div>
  )
}
