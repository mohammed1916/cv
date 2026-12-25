export default function OverviewVisual() {
  const bits = '1001011'
  return (
    <div className="ov2904" role="img" aria-label="A window grows across bits until it holds exactly k ones, then shrinks to the shortest choice">
      <style>{`
        .ov2904 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 14px; }
        .ov2904 .bits { display: flex; gap: 4px; font-family: monospace; }
        .ov2904 .b { width: 22px; text-align: center; padding: 4px 0; border-radius: 4px; border: 1px solid var(--border); background: var(--surface2); }
        .ov2904 .win { position: absolute; top: -6px; bottom: -6px; border: 2px solid var(--primary); border-radius: 6px; animation: ov2904-win 5s ease-in-out infinite; }
        .ov2904 .wrap { position: relative; display: flex; }
        .ov2904 .one { color: var(--primary); font-weight: 700; }
        .ov2904 .info { font-size: 11px; color: var(--text-dim); }
        @keyframes ov2904-win { 0% { left: 0; width: 22px } 35% { left: 0; width: 134px } 55%, 70% { left: 0; width: 84px } 90%, 100% { left: 0; width: 84px } }
        @media (prefers-reduced-motion: reduce) { .ov2904 * { animation: none !important } }
      `}</style>
      <div className="wrap">
        <div className="bits">
          {bits.split('').map((c, i) => <div key={i} className={`b ${c === '1' ? 'one' : ''}`}>{c}</div>)}
        </div>
        <div className="win" aria-hidden="true" />
      </div>
      <div className="info">find the shortest window with exactly k ones, lexicographic tie-break</div>
    </div>
  )
}
