export default function OverviewVisual() {
  const x = 5
  const y = 6
  return (
    <div className="ov2932" role="img" aria-label="Two values form a strong pair when their gap is at most the smaller value; the pair XOR is scored">
      <style>{`
        .ov2932 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov2932 .pair { display: flex; gap: 12px; align-items: center; }
        .ov2932 .v { width: 44px; height: 44px; display: grid; place-items: center; border-radius: 50%; border: 2px solid var(--primary); font-weight: 700; }
        .ov2932 .gap { font-size: 12px; color: var(--text-dim); }
        .ov2932 .ok { color: #16a34a; font-weight: 700; animation: ov2932-ok 3s ease-in-out infinite; }
        .ov2932 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2932-ok { 0%, 100% { opacity: 0.4 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2932 * { animation: none !important } }
      `}</style>
      <div className="pair">
        <div className="v">{x}</div>
        <div className="gap">gap {Math.abs(x - y)} ≤ min {Math.min(x, y)}</div>
        <div className="v">{y}</div>
      </div>
      <div className="ok">strong pair: XOR = {x ^ y}</div>
      <div className="info">score only the strong pairs and keep the best XOR</div>
    </div>
  )
}
