export default function OverviewVisual() {
  const letters = "abacd".split("");
  return (
    <div className="ov214" role="img" aria-label="Find the longest palindromic prefix of abacd, then put the reversed tail in front">
      <style>{`
.ov214 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov214 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov214 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov214 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov214 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov214 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov214 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov214-hl 6s infinite; }
.ov214 .k0 { animation-delay: 0s; } .ov214 .k1 { animation-delay: 2s; } .ov214 .k2 { animation-delay: 4s; }
.ov214 .mv { fill: var(--primary); animation: ov214-hl 6s infinite; opacity: 0.35; }
.ov214-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov214-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov214-cap 6s infinite; }
.ov214-cap.k1 { animation-delay: 2s; } .ov214-cap.k2 { animation-delay: 4s; }
.ov214-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov214-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov214-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov214 .hl, .ov214 .mv, .ov214-cap { animation: none; }
  .ov214 .hl, .ov214 .mv { opacity: 1; }
  .ov214-caps { display: flex; flex-direction: column; }
  .ov214-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 160">
        <rect className="hl k0" x="14" y="18" width="108" height="50" rx="10" />
        {letters.map((c, i) => (
          <g key={i}>
            <rect className="bx" x={22 + i * 44} y="24" width="38" height="38" rx="6" />
            <text className="tx" x={41 + i * 44} y="50">{c}</text>
          </g>
        ))}
        <rect className="hl k1" x="0" y="104" width="92" height="30" rx="8" />
        <text className="tx" x="46" y="124">dc</text>
        <rect className="hl k2" x="100" y="104" width="250" height="30" rx="8" />
        <text className="tx" x="225" y="124">dc + abacd = dcabacd</text>
      </svg>
      <div className="ov214-caps">
        <span className="ov214-cap">"aba" is the longest prefix that reads the same backwards</span>
        <span className="ov214-cap k1">Only the tail "cd" is left, so mirror it: "dc" goes in front</span>
        <span className="ov214-cap k2">Result: dcabacd is the shortest palindrome built from abacd</span>
      </div>
      <div className="ov214-goal">Goal: add the fewest characters to the front</div>
    </div>
  );
}
