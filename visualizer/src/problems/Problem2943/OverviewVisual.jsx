export default function OverviewVisual() {
  return (
    <div className="ov2943" role="img" aria-label="Remove some grid bars to open the largest square-shaped hole">
      <style>{`
        .ov2943 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 11px; }
        .ov2943 .grid { position: relative; width: 150px; height: 150px; border: 2px solid var(--border); background: var(--surface2); }
        .ov2943 .bar-h, .ov2943 .bar-v { position: absolute; background: var(--text-dim); }
        .ov2943 .bar-h { left: 0; right: 0; height: 3px; }
        .ov2943 .bar-v { top: 0; bottom: 0; width: 3px; }
        .ov2943 .gone { animation: ov2943-gone 4s ease-in-out infinite; }
        .ov2943 .hole { position: absolute; background: color-mix(in srgb, var(--primary) 30%, transparent); border: 2px solid var(--primary); animation: ov2943-hole 4s ease-in-out infinite; }
        .ov2943 .info { color: var(--text-dim); }
        @keyframes ov2943-gone { 0%, 30% { opacity: 1 } 55%, 100% { opacity: 0.1 } }
        @keyframes ov2943-hole { 0%, 40% { opacity: 0 } 60%, 100% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2943 * { animation: none !important } .ov2943 .hole { opacity: 1 } }
      `}</style>
      <div className="grid">
        <div className="bar-h gone" style={{ top: 50 }} />
        <div className="bar-h" style={{ top: 100 }} />
        <div className="bar-v gone" style={{ left: 50 }} />
        <div className="bar-v" style={{ left: 100 }} />
        <div className="hole" style={{ left: 53, top: 53, width: 44, height: 44 }} />
      </div>
      <div className="info">removing bars widens the open square; find the biggest one</div>
    </div>
  )
}
