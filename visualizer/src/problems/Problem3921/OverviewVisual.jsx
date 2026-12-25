const CSS = `
.ov3921{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3921 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3921-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3921-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3921-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3921-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3921-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3921-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3921-s{opacity:0;animation:ov3921-w 16s infinite}
.ov3921-c0{animation-delay:0s}
.ov3921-c1{animation-delay:4s}
.ov3921-c2{animation-delay:8s}
.ov3921-c3{animation-delay:12s}
@keyframes ov3921-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3921 *{animation:none!important}.ov3921-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const tok = ['4', 'W', '1', 'W']
  return (
    <figure className="ov3921" aria-label="Score tokens read in order, adding runs and stopping at the tenth wicket">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {tok.map((t, i) => (
          <g key={i}>
            <rect className={t === 'W' ? 'ov3921-hi' : 'ov3921-b'} x={34 + i * 60} y={34} width={44} height={36} rx={7} />
            <text className="ov3921-t" x={56 + i * 60} y={52}>{t}</text>
          </g>
        ))}
        <text className="ov3921-t ov3921-s ov3921-c0" x={160} y={100}>runs 4</text>
        <text className="ov3921-t ov3921-s ov3921-c1" x={160} y={100}>W: wickets 1</text>
        <text className="ov3921-t ov3921-s ov3921-c2" x={160} y={100}>runs 5</text>
        <text className="ov3921-t ov3921-s ov3921-c3" x={160} y={100}>W: wickets 2</text>
        <text className="ov3921-cap ov3921-s ov3921-c0" x={160} y={144}>Token 4 adds 4 runs</text>
        <text className="ov3921-cap ov3921-s ov3921-c1" x={160} y={144}>W adds a wicket; the scan keeps going</text>
        <text className="ov3921-cap ov3921-s ov3921-c2" x={160} y={144}>Counts stay until the tenth wicket</text>
        <text className="ov3921-cap ov3921-s ov3921-c3 ov3921-e" x={160} y={144}>Goal: the final score when the tenth wicket falls</text>
      </svg>
      <figcaption>Walk the event tokens, add runs or extras to the score, and stop the moment the tenth wicket falls.</figcaption>
    </figure>
  )
}
