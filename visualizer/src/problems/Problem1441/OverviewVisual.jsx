export default function OverviewVisual() {
  return (
    <div className="ov1441" role="img" aria-label="A stack simulation: push a number, and pop it again when the next target needs it skipped">
      <style>{`
        .ov1441 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1441 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1441 .push { fill: var(--primary); opacity: .6; animation: ov1441-push 5s steps(1) infinite; }
        .ov1441 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1441 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1441-push { 0%,100% { opacity: .3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1441 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        {[1,2,3].map((v,i) => <g key={i}><rect className={i===2?'push':'c'} x="60" y={96-i*30} width="110" height="24" rx="4" /><text x="115" y={108-i*30}>{v}</text></g>)}
        <text className="cap" x="14" y="20">Target: 1, 3. Push each number; pop the ones you skip.</text>
      </svg>
    </div>
  )
}
