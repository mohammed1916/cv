export default function OverviewVisual() {
  const hourBits = [0, 1, 0, 0];
  const minBits = [0, 0, 0, 1, 0, 1];
  return (
    <div className="ov401" role="img" aria-label="Try every hour and minute; a time is valid when its lit LED count (hour bits plus minute bits) equals the number of LEDs that are on">
      <style>{`
.ov401 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov401 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov401 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov401 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov401 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov401 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov401 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov401-hl 6s infinite; }
.ov401 .k0 { animation-delay: 0s; } .ov401 .k1 { animation-delay: 2s; } .ov401 .k2 { animation-delay: 4s; }
.ov401 .mv { fill: var(--primary); animation: ov401-hl 6s infinite; opacity: 0.35; }
.ov401-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov401-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov401-cap 6s infinite; }
.ov401-cap.k1 { animation-delay: 2s; } .ov401-cap.k2 { animation-delay: 4s; }
.ov401-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov401-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov401-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov401 .hl, .ov401 .mv, .ov401-cap { animation: none; }
  .ov401 .hl, .ov401 .mv { opacity: 1; }
  .ov401-caps { display: flex; flex-direction: column; }
  .ov401-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {hourBits.map((b, i) => <circle key={"h" + i} className={"bx" + (b ? " hl k0" : "")} cx={40 + i * 36} cy="36" r="12" />)}
        {minBits.map((b, i) => <circle key={"m" + i} className={"bx" + (b ? " hl k1" : "")} cx={200 + i * 30} cy="36" r="10" />)}
        <text className="dm" x="60" y="70">hours</text>
        <text className="dm" x="250" y="70">minutes</text>
        <text className="tx" x="190" y="110">1 hour LED + 2 minute LEDs: time 2:05 is one match</text>
      </svg>
      <div className="ov401-caps">
        <span className="ov401-cap">Hour bits 0100 read as hour 2 with one LED lit</span>
        <span className="ov401-cap k1">Minute bits 000101 read as minute 5 with two LEDs lit: total 3 LEDs on</span>
        <span className="ov401-cap k2">Keep every time whose LED count is the wanted number, shown as h:mm</span>
      </div>
      <div className="ov401-goal">Goal: all times on a binary watch with exactly turnedOn lit LEDs</div>
    </div>
  );
}
