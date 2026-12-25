export default function OverviewVisual() {
  return (
    <div className="ov2886" role="img" aria-label="Text grade 3.7 becomes whole number 3 by dropping the fraction">
      <style>{`
        .ov2886 { display: flex; gap: 16px; align-items: center; justify-content: center; flex-wrap: wrap; padding: 12px 0; font-size: 14px; color: var(--text); }
        .ov2886 .cell { min-width: 70px; padding: 8px 12px; border: 1px solid var(--border); border-radius: 6px; background: var(--surface2); text-align: center; font-variant-numeric: tabular-nums; }
        .ov2886 .frac { display: inline-block; color: #dc2626; animation: ov2886-drop 3s ease-in-out infinite; }
        .ov2886 .out { color: var(--primary); font-weight: 700; animation: ov2886-out 3s ease-in-out infinite; }
        .ov2886 .arr { color: var(--primary); font-size: 20px; }
        @keyframes ov2886-drop { 0%, 25% { opacity: 1 } 45%, 100% { opacity: 0; transform: translateY(8px) } }
        @keyframes ov2886-out { 0%, 40% { opacity: 0.35 } 60%, 100% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2886 * { animation: none !important } .ov2886 .frac { opacity: 0 } }
      `}</style>
      <div className="cell">text <strong>3<span className="frac">.7</span></strong></div>
      <div className="arr" aria-hidden="true">→</div>
      <div className="cell"><span className="out">3</span></div>
      <div style={{ fontSize: 12, color: 'var(--text-dim)' }}>whole part only</div>
    </div>
  )
}
