export default function OverviewVisual() {
  return (
    <div className="ov3028" role="img" aria-label="An ant walks along a line by given steps; each time it lands back on the boundary, that counts">
      <style>{`
        .ov3028 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov3028 .line { position: relative; width: 240px; height: 40px; }
        .ov3028 .axis { position: absolute; left: 0; right: 0; top: 20px; height: 2px; background: var(--border); }
        .ov3028 .zero { position: absolute; left: 120px; top: 8px; width: 2px; height: 26px; background: var(--primary); }
        .ov3028 .ant { position: absolute; top: 13px; width: 14px; height: 14px; border-radius: 50%; background: #d97706; margin-left: -7px; animation: ov3028-walk 6s steps(1, end) infinite; }
        .ov3028 .hit { color: var(--primary); font-weight: 700; animation: ov3028-h 6s ease-in-out infinite; }
        .ov3028 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3028-walk { 0% { left: 120px } 16% { left: 144px } 33% { left: 108px } 50% { left: 120px } 66% { left: 96px } 83%, 100% { left: 84px } }
        @keyframes ov3028-h { 0%, 40% { opacity: 0.3 } 50%, 70% { opacity: 1 } 80%, 100% { opacity: 0.3 } }
        @media (prefers-reduced-motion: reduce) { .ov3028 * { animation: none !important } }
      `}</style>
      <div className="line">
        <div className="axis" />
        <div className="zero" aria-hidden="true" />
        <span className="ant" aria-hidden="true" />
      </div>
      <div className="info"><span className="hit">back on the boundary</span> = count one</div>
    </div>
  )
}
