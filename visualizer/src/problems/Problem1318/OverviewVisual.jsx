export default function OverviewVisual() {
  return (
    <div className="ov1318" role="img" aria-label="Bits of a, b and c are compared column by column; each mismatch needs one or two flips">
      <style>{`
        .ov1318 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1318 .bit { fill: var(--surface2); stroke: var(--border); }
        .ov1318 .flip { fill: var(--primary); animation: ov1318-flip 4s steps(1) infinite; }
        .ov1318 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; font-family: monospace; }
        .ov1318 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1318-flip { 0%,40% { opacity: .15; } 50%,100% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1318 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 150">
        <text className="cap" x="20" y="22">a</text><text className="cap" x="20" y="54">b</text><text className="cap" x="20" y="86">c</text>
        {[1,0,1,0,1].map((v,i) => <rect key={'a'+i} className="bit" x={50+i*36} y="8" width="28" height="22" rx="3" />)}
        {[1,0,1,0,1].map((v,i) => <text key={'at'+i} x={64+i*36} y="19">{v}</text>)}
        {[0,1,1,0,1].map((v,i) => <rect key={'b'+i} className="bit" x={50+i*36} y="40" width="28" height="22" rx="3" />)}
        {[0,1,1,0,1].map((v,i) => <text key={'bt'+i} x={64+i*36} y="51">{v}</text>)}
        {[1,1,0,0,1].map((v,i) => <rect key={'c'+i} className={[0,2].includes(i)?'flip':'bit'} x={50+i*36} y="72" width="28" height="22" rx="3" />)}
        {[1,1,0,0,1].map((v,i) => <text key={'ct'+i} x={64+i*36} y="83">{v}</text>)}
        <text className="cap" x="20" y="120">Count the bits that need flipping to match the OR of a and b.</text>
      </svg>
    </div>
  )
}
