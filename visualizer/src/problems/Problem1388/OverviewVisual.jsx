export default function OverviewVisual() {
  return (
    <div className="ov1388" role="img" aria-label="Slices of a round pizza; pick a set of slices with no two neighbours, wrapping around the ends">
      <style>{`
        .ov1388 svg { width: 100%; max-width: 260px; height: auto; display: block; margin: 0 auto; }
        .ov1388 .slice { fill: var(--surface2); stroke: var(--border); }
        .ov1388 .pick { fill: var(--primary); opacity: .6; animation: ov1388-pick 5s steps(1) infinite; }
        .ov1388 .cap { fill: var(--text-dim); font-size: 10px; text-anchor: middle; }
        @keyframes ov1388-pick { 0%,100% { opacity: .3; } 50% { opacity: .9; } }
        @media (prefers-reduced-motion: reduce) { .ov1388 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 220 230">
        {Array.from({length: 9}, (_, i) => { const a0 = (i/9)*2*Math.PI - Math.PI/2, a1 = ((i+1)/9)*2*Math.PI - Math.PI/2; const x0 = 110+90*Math.cos(a0), y0 = 100+90*Math.sin(a0), x1 = 110+90*Math.cos(a1), y1 = 100+90*Math.sin(a1); return <path key={i} className={i%2===0?'pick':'slice'} d={`M110 100 L${x0.toFixed(1)} ${y0.toFixed(1)} A90 90 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z`} />; })}
        <text className="cap" x="110" y="222">Choose slices with no two adjacent; maximise the total.</text>
      </svg>
    </div>
  )
}
