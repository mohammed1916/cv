export default function OverviewVisual() {
  return (
    <div className="ov1316" role="img" aria-label="A substring written as a block followed by the same block again; distinct blocks are counted">
      <style>{`
        .ov1316 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1316 .blk { fill: var(--primary); opacity: .35; }
        .ov1316 .echo { fill: var(--primary); opacity: .6; animation: ov1316-echo 3.5s ease-in-out infinite; }
        .ov1316 text { fill: var(--text); font-size: 13px; text-anchor: middle; dominant-baseline: middle; font-family: monospace; }
        .ov1316 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1316-echo { 0%,100% { opacity: .2; } 50% { opacity: .9; } }
        @media (prefers-reduced-motion: reduce) { .ov1316 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 120">
        <rect className="blk" x="20" y="20" width="60" height="30" rx="5" /><text x="50" y="35">ab</text>
        <rect className="echo" x="84" y="20" width="60" height="30" rx="5" /><text x="114" y="35">ab</text>
        <text className="cap" x="20" y="72">Block then the same block: "echo" pieces.</text>
        <text className="cap" x="20" y="90">Count each distinct echo once, not each position.</text>
      </svg>
    </div>
  )
}
