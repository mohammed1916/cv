export default function OverviewVisual() {
  return (
    <div className="ov1294" role="img" aria-label="Average temperature and rainfall for each country map to one of several weather labels">
      <style>{`
        .ov1294 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1294 .tag { fill: var(--surface2); stroke: var(--border); }
        .ov1294 .hot { fill: var(--primary); opacity: .6; animation: ov1294-pick 6s steps(1) infinite; }
        .ov1294 .cap { fill: var(--text-dim); font-size: 10px; }
        .ov1294 text { fill: var(--text); font-size: 11px; dominant-baseline: middle; }
        @keyframes ov1294-pick { 0%,30% { transform: translateY(0); } 33%,63% { transform: translateY(26px); } 66%,100% { transform: translateY(52px); } }
        @media (prefers-reduced-motion: reduce) { .ov1294 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 150">
        <text x="20" y="20">Avg</text><text x="110" y="20">Label</text>
        <rect className="tag" x="10" y="30" width="300" height="22" rx="4" /><text x="20" y="41">Hot</text><text x="110" y="41">above 25</text>
        <rect className="tag" x="10" y="56" width="300" height="22" rx="4" /><text x="20" y="67">Mild</text><text x="110" y="67">between</text>
        <rect className="tag" x="10" y="82" width="300" height="22" rx="4" /><text x="20" y="93">Cold</text><text x="110" y="93">below 5</text>
        <rect className="hot" x="10" y="30" width="300" height="22" rx="4" />
        <text className="cap" x="10" y="136">Each country gets the label whose range its average falls in.</text>
      </svg>
    </div>
  )
}
