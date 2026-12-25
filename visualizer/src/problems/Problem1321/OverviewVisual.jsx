export default function OverviewVisual() {
  return (
    <div className="ov1321" role="img" aria-label="Customer visits in a sliding window of days; the window total is reported per day">
      <style>{`
        .ov1321 svg { width: 100%; max-width: 400px; height: auto; display: block; margin: 0 auto; }
        .ov1321 .day { fill: var(--surface2); stroke: var(--border); }
        .ov1321 .win { fill: none; stroke: var(--primary); stroke-width: 2.5; animation: ov1321-win 6s steps(5) infinite; }
        .ov1321 .bar { fill: var(--primary); opacity: .55; }
        .ov1321 text { fill: var(--text-dim); font-size: 10px; text-anchor: middle; }
        .ov1321 .cap { fill: var(--text-dim); font-size: 10px; text-anchor: start; }
        @keyframes ov1321-win { 0% { transform: translateX(0); } 100% { transform: translateX(150px); } }
        @media (prefers-reduced-motion: reduce) { .ov1321 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        {[0,1,2,3,4,5,6].map(i => <g key={i}><rect className="day" x={12+i*42} y="40" width="36" height="22" rx="3" /><text x={30+i*42} y="72">d{i+1}</text></g>)}
        <rect className="bar" x="12" y="20" width="60" height="8" rx="3" />
        <rect className="bar" x="54" y="20" width="18" height="8" rx="3" opacity=".3" />
        <rect className="win" x="8" y="34" width="112" height="34" rx="5" />
        <text className="cap" x="12" y="108">Per day: total of the last seven days, averaged in one window.</text>
      </svg>
    </div>
  )
}
