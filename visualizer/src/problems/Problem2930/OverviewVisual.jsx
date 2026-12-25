export default function OverviewVisual() {
  const need = ['a', 'b', 'c']
  return (
    <div className="ov2930" role="img" aria-label="Letters must cover a required set; the rest of the string can be any letters that arrange around it">
      <style>{`
        .ov2930 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov2930 .row { display: flex; gap: 6px; }
        .ov2930 .tile { width: 32px; height: 32px; display: grid; place-items: center; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-family: monospace; font-weight: 700; }
        .ov2930 .need { border-color: var(--primary); color: var(--primary); animation: ov2930-hit 3.2s ease-in-out infinite; }
        .ov2930 .n2 { animation-delay: 0.5s; }
        .ov2930 .n3 { animation-delay: 1s; }
        .ov2930 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2930-hit { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-4px) } }
        @media (prefers-reduced-motion: reduce) { .ov2930 * { animation: none !important } }
      `}</style>
      <div className="row">
        {need.map((c, i) => <div key={c} className={`tile need n${i + 1}`}>{c}</div>)}
        <div className="tile">·</div>
        <div className="tile">·</div>
      </div>
      <div className="info">count length-n strings that contain the required letters after rearranging</div>
    </div>
  )
}
