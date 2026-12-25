export default function OverviewVisual() {
  return (
    <div className="ov2925" role="img" aria-label="On a rooted tree, reduce node values so every root-to-leaf path keeps a positive value">
      <style>{`
        .ov2925 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2925 .tree { display: flex; flex-direction: column; align-items: center; gap: 4px; }
        .ov2925 .lvl { display: flex; gap: 16px; }
        .ov2925 .n { min-width: 34px; text-align: center; padding: 5px 6px; border-radius: 16px; border: 1px solid var(--border); background: var(--surface2); }
        .ov2925 .zero { color: var(--text-dim); text-decoration: line-through; animation: ov2925-zero 4s ease-in-out infinite; }
        .ov2925 .keep { color: var(--primary); font-weight: 700; }
        .ov2925 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2925-zero { 0%, 30% { opacity: 1 } 60%, 100% { opacity: 0.35 } }
        @media (prefers-reduced-motion: reduce) { .ov2925 * { animation: none !important } }
      `}</style>
      <div className="tree">
        <div className="lvl"><span className="n keep">5</span></div>
        <div className="lvl"><span className="n zero">3</span><span className="n keep">4</span></div>
        <div className="lvl"><span className="n keep">2</span><span className="n zero">6</span></div>
      </div>
      <div className="info">zero some nodes; each root-to-leaf path must stay positive</div>
    </div>
  )
}
