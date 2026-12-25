export default function OverviewVisual() {
  const shares = [3, 2, 4]
  const limit = 4
  return (
    <div className="ov2927" role="img" aria-label="Candies split among three children with each child capped at a limit">
      <style>{`
        .ov2927 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2927 .kids { display: flex; gap: 18px; align-items: flex-end; }
        .ov2927 .kid { display: flex; flex-direction: column; align-items: center; gap: 4px; }
        .ov2927 .cup { width: 48px; height: 80px; border: 2px solid var(--border); border-radius: 0 0 10px 10px; display: flex; flex-direction: column-reverse; padding: 3px; gap: 2px; overflow: hidden; }
        .ov2927 .candy { height: 12px; border-radius: 3px; background: var(--primary); animation: ov2927-drop 4s ease-in-out infinite; }
        .ov2927 .cap { position: absolute; left: 0; right: 0; border-top: 2px dashed #dc2626; }
        .ov2927 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2927-drop { 0%, 100% { opacity: 0.3 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2927 * { animation: none !important } }
      `}</style>
      <div className="kids">
        {shares.map((s, i) => (
          <div key={i} className="kid">
            <div className="cup">{Array.from({ length: s }, (_, j) => <div key={j} className="candy" style={{ animationDelay: `${j * 0.2}s` }} />)}</div>
            <span>child {i + 1}: {s}</span>
          </div>
        ))}
      </div>
      <div className="info">each child holds at most {limit}; count every split of the total</div>
    </div>
  )
}
