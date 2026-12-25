export default function OverviewVisual() {
  const cands = [["ab", "2", "conflict"], ["a1", "1", "ok"]];
  return (
    <div className="ov411" role="img" aria-label="Choose for each position either the letter or a count replacing it; keep the shortest abbreviation that no dictionary word shares">
      <style>{`
.ov411 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov411 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov411 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov411 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov411 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov411 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov411 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov411-hl 6s infinite; }
.ov411 .k0 { animation-delay: 0s; } .ov411 .k1 { animation-delay: 2s; } .ov411 .k2 { animation-delay: 4s; }
.ov411 .mv { fill: var(--primary); animation: ov411-hl 6s infinite; opacity: 0.35; }
.ov411-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov411-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov411-cap 6s infinite; }
.ov411-cap.k1 { animation-delay: 2s; } .ov411-cap.k2 { animation-delay: 4s; }
.ov411-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov411-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov411-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov411 .hl, .ov411 .mv, .ov411-cap { animation: none; }
  .ov411 .hl, .ov411 .mv { opacity: 1; }
  .ov411-caps { display: flex; flex-direction: column; }
  .ov411-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 130">
        {cands.map((c, i) => <g key={i}><rect className={"bx hl k" + i} x={20 + i * 170} y="24" width="150" height="46" rx="8" /><text className="tx" x={95 + i * 170} y="50">{c[0]}</text><text className="dm" x={95 + i * 170} y="64">{c[2]}</text></g>)}
        <text className="dm" x="190" y="112">shorter abbreviations are tried first; the first unique one wins</text>
      </svg>
      <div className="ov411-caps">
        <span className="ov411-cap">Candidate "2" (whole word as a count) clashes with another word of the same length</span>
        <span className="ov411-cap k1">Candidate "1" is tried next and shares no abbreviation with the dictionary</span>
        <span className="ov411-cap k2">Keep the shortest candidate that does not clash</span>
      </div>
      <div className="ov411-goal">Goal: shortest abbreviation of a target that no other dictionary word abbreviates the same way</div>
    </div>
  );
}
