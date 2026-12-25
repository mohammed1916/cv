export default function OverviewVisual() {
  const words = [["ab", "00000000000000000000000011"], ["cd", "00000000000000000000001100"], ["abc", "00000000000000000000000111"]];
  return (
    <div className="ov318" role="img" aria-label="Each word becomes a 26-bit mask of its letters; two words share no letter exactly when their masks AND to zero">
      <style>{`
.ov318 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov318 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov318 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov318 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov318 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov318 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov318 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov318-hl 6s infinite; }
.ov318 .k0 { animation-delay: 0s; } .ov318 .k1 { animation-delay: 2s; } .ov318 .k2 { animation-delay: 4s; }
.ov318 .mv { fill: var(--primary); animation: ov318-hl 6s infinite; opacity: 0.35; }
.ov318-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov318-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov318-cap 6s infinite; }
.ov318-cap.k1 { animation-delay: 2s; } .ov318-cap.k2 { animation-delay: 4s; }
.ov318-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov318-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov318-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov318 .hl, .ov318 .mv, .ov318-cap { animation: none; }
  .ov318 .hl, .ov318 .mv { opacity: 1; }
  .ov318-caps { display: flex; flex-direction: column; }
  .ov318-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {words.map((w, i) => <g key={i}><rect className={"bx" + (i < 2 ? " hl k" + i : "")} x="20" y={14 + i * 44} width="90" height="34" rx="6" /><text className="tx" x="65" y={36 + i * 44}>{w[0]}</text><text className="dm" x="250" y={36 + i * 44}>{"mask " + w[1].slice(-6)}</text></g>)}
        <text className="dm" x="190" y="146">ab and cd share no bit: product 2 x 2 = 4</text>
      </svg>
      <div className="ov318-caps">
        <span className="ov318-cap">Mask of ab has bits a and b; mask of cd has bits c and d</span>
        <span className="ov318-cap k1">ab AND cd = 0, so they share no letter: product of lengths 2 x 2 = 4</span>
        <span className="ov318-cap k2">abc shares c with cd, so that pair is skipped</span>
      </div>
      <div className="ov318-goal">Goal: largest length product of two words with no common letter</div>
    </div>
  );
}
