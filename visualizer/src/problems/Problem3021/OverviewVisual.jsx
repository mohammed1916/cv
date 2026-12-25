export default function OverviewVisual() {
  const odd = 3
  const even = 2
  return (
    <div className="ov3021" role="img" aria-label="Count pairs of boundary positions where one count is odd and the other even, in both orders">
      <style>{`
        .ov3021 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov3021 .row { display: flex; gap: 22px; }
        .ov3021 .set { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 10px 14px; border-radius: 10px; border: 1px solid var(--border); background: var(--surface2); }
        .ov3021 .dots { display: flex; gap: 4px; }
        .ov3021 .d { width: 12px; height: 12px; border-radius: 50%; }
        .ov3021 .o { background: #0ea5e9; animation: ov3021-p 3s ease-in-out infinite; }
        .ov3021 .e { background: #f59e0b; animation: ov3021-p 3s ease-in-out infinite reverse; }
        .ov3021 .res { color: var(--primary); font-weight: 700; }
        .ov3021 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3021-p { 0%, 100% { opacity: 0.5 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3021 * { animation: none !important } }
      `}</style>
      <div className="row">
        <div className="set"><span>odd side</span><div className="dots">{Array.from({ length: odd }, (_, i) => <span key={i} className="d o" />)}</div></div>
        <div className="set"><span>even side</span><div className="dots">{Array.from({ length: even }, (_, i) => <span key={i} className="d e" />)}</div></div>
      </div>
      <div className="res">pairs with one of each = {odd * even * 2} ordered</div>
      <div className="info">the answer counts both orders of an odd and even pick</div>
    </div>
  )
}
