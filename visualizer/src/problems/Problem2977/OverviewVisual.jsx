export default function OverviewVisual() {
  return (
    <div className="ov2977" role="img" aria-label="Replace whole substrings using allowed rules, each with its own cost, to turn one string into another">
      <style>{`
        .ov2977 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 13px; font-family: monospace; }
        .ov2977 .str { display: flex; gap: 4px; }
        .ov2977 .ch { padding: 4px 6px; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); }
        .ov2977 .rep { padding: 4px 8px; border-radius: 6px; border: 2px solid var(--primary); color: var(--primary); font-weight: 700; animation: ov2977-swap 4s ease-in-out infinite; }
        .ov2977 .info { color: var(--text-dim); font-size: 11px; font-family: inherit; }
        @keyframes ov2977-swap { 0%, 30% { opacity: 0.3 } 60%, 100% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2977 * { animation: none !important } }
      `}</style>
      <div className="str">
        <span className="ch">ab</span><span className="rep">xy</span><span className="ch">c</span>
      </div>
      <div className="info">substring swaps each cost something; find the cheapest total</div>
    </div>
  )
}
