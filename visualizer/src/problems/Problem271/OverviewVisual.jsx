export default function OverviewVisual() {
  const parts = [["4", "#", "lint"], ["4", "#", "code"]];
  return (
    <div className="ov271" role="img" aria-label="Each word is written as its length, a # separator, then the word; decoding reads the length first, so any characters are safe">
      <style>{`
.ov271 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov271 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov271 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov271 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov271 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov271 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov271 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov271-hl 6s infinite; }
.ov271 .k0 { animation-delay: 0s; } .ov271 .k1 { animation-delay: 2s; } .ov271 .k2 { animation-delay: 4s; }
.ov271 .mv { fill: var(--primary); animation: ov271-hl 6s infinite; opacity: 0.35; }
.ov271-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov271-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov271-cap 6s infinite; }
.ov271-cap.k1 { animation-delay: 2s; } .ov271-cap.k2 { animation-delay: 4s; }
.ov271-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov271-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov271-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov271 .hl, .ov271 .mv, .ov271-cap { animation: none; }
  .ov271 .hl, .ov271 .mv { opacity: 1; }
  .ov271-caps { display: flex; flex-direction: column; }
  .ov271-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 130">
        {parts.map((p, i) => <g key={i}>{p.map((t, j) => <g key={j}><rect className={"bx hl k" + i} x={20 + i * 170 + j * 42} y="20" width="38" height="36" rx="6" /><text className="tx" x={39 + i * 170 + j * 42} y="44">{t}</text></g>)}</g>)}
        <text className="dm" x="190" y="92">encoded: 4#lint4#code</text>
        <text className="dm" x="190" y="112">read length 4, take exactly 4 characters, repeat</text>
      </svg>
      <div className="ov271-caps">
        <span className="ov271-cap">Write "lint" as 4, then #, then the word</span>
        <span className="ov271-cap k1">Next word "code" gets its own length prefix 4#</span>
        <span className="ov271-cap k2">Decode by reading a length, then exactly that many characters</span>
      </div>
      <div className="ov271-goal">Goal: a reversible string list that survives any character inside a word</div>
    </div>
  );
}
