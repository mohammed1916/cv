export default function OverviewVisual() {
  return (
    <div className="ov1324" role="img" aria-label="Words in a sentence are stacked so the letters of each column read down, one word per column">
      <style>{`
        .ov1324 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1324 .col { fill: var(--primary); opacity: .15; animation: ov1324-col 5s steps(1) infinite; }
        .ov1324 text { fill: var(--text); font-size: 12px; font-family: monospace; }
        .ov1324 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1324-col { 0%,100% { opacity: .1; } 33% { opacity: .5; } 66% { opacity: .9; } }
        @media (prefers-reduced-motion: reduce) { .ov1324 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 140">
        <rect className="col" x="14" y="10" width="28" height="90" rx="4" />
        <rect className="col" x="86" y="10" width="28" height="90" rx="4" style={{animationDelay:'.5s'}} />
        <rect className="col" x="158" y="10" width="28" height="90" rx="4" style={{animationDelay:'1s'}} />
        <text x="16" y="28">H</text><text x="16" y="46">o</text><text x="16" y="64">w</text>
        <text x="88" y="28">a</text><text x="88" y="46">r</text><text x="88" y="64">e</text>
        <text x="160" y="28">y</text><text x="160" y="46">o</text><text x="160" y="64">u</text>
        <text className="cap" x="14" y="128">Read each column downward; pad short words; trim trailing spaces.</text>
      </svg>
    </div>
  )
}
