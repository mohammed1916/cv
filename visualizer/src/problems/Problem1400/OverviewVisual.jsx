export default function OverviewVisual() {
  return (
    <div className="ov1400" role="img" aria-label="A string is cut into k pieces; each piece must read the same backwards and forwards">
      <style>{`
        .ov1400 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1400 .p { fill: var(--surface2); stroke: var(--border); }
        .ov1400 .ok { fill: var(--primary); opacity: .4; animation: ov1400-ok 4s ease-in-out infinite; }
        .ov1400 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; font-family: monospace; }
        .ov1400 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1400-ok { 0%,100% { opacity: .2; } 50% { opacity: .8; } }
        @media (prefers-reduced-motion: reduce) { .ov1400 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        <rect className="ok" x="14" y="20" width="90" height="34" rx="6" /><text x="59" y="37">aba</text>
        <rect className="p" x="116" y="20" width="90" height="34" rx="6" /><text x="161" y="37">cde</text>
        <rect className="ok" x="218" y="20" width="90" height="34" rx="6" /><text x="263" y="37">xx</text>
        <text className="cap" x="14" y="82">Cut into k parts; each part must be a palindrome.</text>
      </svg>
    </div>
  )
}
