const CSS = `
.ov3986{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3986 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3986-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3986-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3986-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3986-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3986-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3986-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3986-s{opacity:0;animation:ov3986-w 16s infinite}
.ov3986-c0{animation-delay:0s}
.ov3986-c1{animation-delay:4s}
.ov3986-c2{animation-delay:8s}
.ov3986-c3{animation-delay:12s}
@keyframes ov3986-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3986 *{animation:none!important}.ov3986-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3986" aria-label="Two clock readings converted to seconds past midnight, then subtracted">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <rect className="ov3986-b" x={30} y={28} width={120} height={40} rx={8} />
        <text className="ov3986-t" x={90} y={48}>01:00:00</text>
        <rect className="ov3986-b" x={170} y={28} width={120} height={40} rx={8} />
        <text className="ov3986-t" x={230} y={48}>02:30:15</text>
        <text className="ov3986-d ov3986-s ov3986-c1" x={90} y={90}>3600 seconds</text>
        <text className="ov3986-d ov3986-s ov3986-c1" x={230} y={90}>9015 seconds</text>
        <text className="ov3986-t ov3986-s ov3986-c2" x={160} y={124}>9015 - 3600 = 5415</text>
        <text className="ov3986-cap ov3986-s ov3986-c0" x={160} y={160}>Convert each reading to seconds past midnight</text>
        <text className="ov3986-cap ov3986-s ov3986-c1" x={160} y={160}>Hours times 3600, minutes times 60, plus seconds</text>
        <text className="ov3986-cap ov3986-s ov3986-c2" x={160} y={160}>Subtract the earlier from the later</text>
        <text className="ov3986-cap ov3986-s ov3986-c3 ov3986-e" x={160} y={178}>Goal: elapsed seconds between the two times</text>
      </svg>
      <figcaption>Turn two HH:MM:SS clock readings into seconds past midnight and subtract. Both readings share a day, so no wrap-around handling is needed.</figcaption>
    </figure>
  )
}
