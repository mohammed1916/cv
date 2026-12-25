export default function OverviewVisual() {
  const bytes = [["197", "110xxxxx lead, 2 bytes"], ["130", "10xxxxxx continuation"], ["1", "0xxxxxxx one byte"]];
  return (
    <div className="ov393" role="img" aria-label="Read each byte: a lead byte says how many continuation bytes follow, and every continuation byte must start with 10 in its top two bits">
      <style>{`
.ov393 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov393 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov393 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov393 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov393 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov393 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov393 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov393-hl 6s infinite; }
.ov393 .k0 { animation-delay: 0s; } .ov393 .k1 { animation-delay: 2s; } .ov393 .k2 { animation-delay: 4s; }
.ov393 .mv { fill: var(--primary); animation: ov393-hl 6s infinite; opacity: 0.35; }
.ov393-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov393-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov393-cap 6s infinite; }
.ov393-cap.k1 { animation-delay: 2s; } .ov393-cap.k2 { animation-delay: 4s; }
.ov393-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov393-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov393-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov393 .hl, .ov393 .mv, .ov393-cap { animation: none; }
  .ov393 .hl, .ov393 .mv { opacity: 1; }
  .ov393-caps { display: flex; flex-direction: column; }
  .ov393-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {bytes.map((b, i) => <g key={i}><rect className={"bx hl k" + i} x={10 + i * 124} y="20" width="116" height="60" rx="8" /><text className="tx" x={68 + i * 124} y="46">{b[0]}</text><text className="dm" x={68 + i * 124} y="66">{b[1]}</text></g>)}
        <text className="dm" x="190" y="110">a 2-byte character followed by a 1-byte character: valid</text>
      </svg>
      <div className="ov393-caps">
        <span className="ov393-cap">197 begins a 2-byte character (110 prefix), so one continuation byte must follow</span>
        <span className="ov393-cap k1">130 has the 10 prefix, so it is a valid continuation</span>
        <span className="ov393-cap k2">1 is a single-byte character with no continuation needed: the whole data is valid</span>
      </div>
      <div className="ov393-goal">Goal: check UTF-8 byte sequences from their bit prefixes</div>
    </div>
  );
}
