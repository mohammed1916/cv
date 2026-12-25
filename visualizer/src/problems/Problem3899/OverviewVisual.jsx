const CSS = `
.ov3899{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3899 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3899-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3899-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3899-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3899-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3899-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3899-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3899-s{opacity:0;animation:ov3899-w 16s infinite}
.ov3899-c0{animation-delay:0s}
.ov3899-c1{animation-delay:4s}
.ov3899-c2{animation-delay:8s}
.ov3899-c3{animation-delay:12s}
@keyframes ov3899-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3899 *{animation:none!important}.ov3899-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3899" aria-label="A triangle with sides a, b, c, where the law of cosines turns side lengths into the three angles">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 190" role="img" aria-hidden="true">
        <path className="ov3899-b" d="M60 150 L260 150 L120 50 Z" />
        <text className="ov3899-t" x={60} y={168}>A</text><text className="ov3899-t" x={262} y={168}>B</text><text className="ov3899-t" x={116} y={40}>C</text>
        <text className="ov3899-d" x={160} y={166}>side c</text>
        <text className="ov3899-d" x={80} y={96}>side b</text>
        <text className="ov3899-d" x={204} y={96}>side a</text>
        <path className="ov3899-hi ov3899-s ov3899-c1" d="M120 50 L 60 150 L 260 150 Z" fill="none" strokeWidth={2} />
        <text className="ov3899-cap ov3899-s ov3899-c0" x={160} y={184}>Check a + b &gt; c first: a positive-area triangle</text>
        <text className="ov3899-cap ov3899-s ov3899-c1" x={160} y={184}>Opposite sides map to vertices A, B, C</text>
        <text className="ov3899-cap ov3899-s ov3899-c2" x={160} y={184}>Law of cosines gives each angle</text>
        <text className="ov3899-cap ov3899-s ov3899-c3 ov3899-e" x={160} y={184}>Goal: the three angles, sorted</text>
      </svg>
      <figcaption>Validate positive area, map opposite sides to vertices, and derive sorted angles with the law of cosines.</figcaption>
    </figure>
  )
}
