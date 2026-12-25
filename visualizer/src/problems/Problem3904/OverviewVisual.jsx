const CSS = `
.ov3904{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3904 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3904-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3904-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3904-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3904-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3904-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3904-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3904-s{opacity:0;animation:ov3904-w 16s infinite}
.ov3904-c0{animation-delay:0s}
.ov3904-c1{animation-delay:4s}
.ov3904-c2{animation-delay:8s}
.ov3904-c3{animation-delay:12s}
@keyframes ov3904-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3904 *{animation:none!important}.ov3904-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3904" aria-label="Precomputed prefix maxima and suffix minima let every index be tested in one pass">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <rect className="ov3904-b" x={30} y={30} width={130} height={40} rx={8} />
        <text className="ov3904-t" x={95} y={50}>prefix max, built left to right</text>
        <rect className="ov3904-b" x={170} y={30} width={130} height={40} rx={8} />
        <text className="ov3904-t" x={235} y={50}>suffix min, built right to left</text>
        <g className="ov3904-s ov3904-c1"><path className="ov3904-ln" d="M95 74 L 95 96 L 235 96 L 235 74" /><text className="ov3904-d" x={160} y={112}>both arrays are read once</text></g>
        <g className="ov3904-s ov3904-c2"><rect className="ov3904-hi" x={100} y={120} width={120} height={28} rx={7} /><text className="ov3904-t" x={160} y={134}>test each index in O(1)</text></g>
        <text className="ov3904-cap ov3904-s ov3904-c0" x={160} y={168}>Two passes build the needed extrema</text>
        <text className="ov3904-cap ov3904-s ov3904-c1" x={160} y={168}>Each index then reads its values directly</text>
        <text className="ov3904-cap ov3904-s ov3904-c2" x={160} y={168}>Linear total work for up to 100,000 values</text>
        <text className="ov3904-cap ov3904-s ov3904-c3 ov3904-e" x={160} y={168}>Goal: first stable index in linear time</text>
      </svg>
      <figcaption>Use linear-time suffix and prefix extrema to test stability across up to 100,000 elements.</figcaption>
    </figure>
  )
}
