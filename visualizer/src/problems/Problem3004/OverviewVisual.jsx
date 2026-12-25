export default function OverviewVisual() {
  return (
    <div className="ov3004" role="img" aria-label="In a tree of colours, find the largest subtree whose nodes all share one colour">
      <style>{`
        .ov3004 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov3004 .lvl { display: flex; gap: 10px; }
        .ov3004 .n { min-width: 30px; text-align: center; padding: 5px 8px; border-radius: 50%; border: 2px solid var(--border); background: var(--surface2); }
        .ov3004 .same { border-color: var(--primary); box-shadow: 0 0 0 3px color-mix(in srgb, var(--primary) 25%, transparent); animation: ov3004-p 3.4s ease-in-out infinite; }
        .ov3004 .red { border-color: #dc2626; }
        .ov3004 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3004-p { 0%, 100% { opacity: 0.6 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3004 * { animation: none !important } }
      `}</style>
      <div className="lvl"><span className="n same">A</span></div>
      <div className="lvl"><span className="n same">B</span><span className="n red">C</span></div>
      <div className="lvl"><span className="n same">D</span><span className="n same">E</span></div>
      <div className="info">the highlighted subtree is all one colour; its size is the answer</div>
    </div>
  )
}
