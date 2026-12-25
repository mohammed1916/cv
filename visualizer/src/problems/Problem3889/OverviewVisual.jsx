const CSS = `
.ov3889{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3889 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3889-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3889-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3889-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3889-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3889-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3889-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3889-s{opacity:0;animation:ov3889-w 16s infinite}
.ov3889-c0{animation-delay:0s}
.ov3889-c1{animation-delay:4s}
.ov3889-c2{animation-delay:8s}
.ov3889-c3{animation-delay:12s}
@keyframes ov3889-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3889 *{animation:none!important}.ov3889-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3889" aria-label="Each letter is paired with its alphabet mirror and the frequency gap of each pair is added up">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <text className="ov3889-t" x={60} y={40}>a</text><text className="ov3889-t" x={260} y={40}>z</text>
        <path className="ov3889-ln" d="M66 40 Q160 6 254 40" />
        <text className="ov3889-t" x={60} y={100}>b</text><text className="ov3889-t" x={260} y={100}>y</text>
        <path className="ov3889-ln" d="M66 100 Q160 70 254 100" />
        <text className="ov3889-d" x={160} y={24}>a pairs with z</text>
        <text className="ov3889-d" x={160} y={84}>b pairs with y</text>
        <g className="ov3889-s ov3889-c1"><rect className="ov3889-hi" x={36} y={24} width={50} height={26} rx={6} /><rect className="ov3889-hi" x={236} y={24} width={50} height={26} rx={6} /><text className="ov3889-t" x={160} y={130}>f(a) = 3, f(z) = 1: gap 2</text></g>
        <g className="ov3889-s ov3889-c2"><text className="ov3889-t" x={160} y={150}>digits pair 0 with 9, 1 with 8, and so on</text></g>
        <text className="ov3889-cap ov3889-s ov3889-c0" x={160} y={172}>Pair each letter with its reverse in the alphabet</text>
        <text className="ov3889-cap ov3889-s ov3889-c1" x={160} y={172}>Add the gap between the two counts of each pair</text>
        <text className="ov3889-cap ov3889-s ov3889-c2" x={160} y={172}>Digits use the same idea with 0 to 9</text>
        <text className="ov3889-cap ov3889-s ov3889-c3 ov3889-e" x={160} y={172}>Goal: total of all pair gaps</text>
      </svg>
      <figcaption>Pair each letter with its reverse in the alphabet and each digit with its reverse in 0 to 9, then add up the frequency gaps of the pairs.</figcaption>
    </figure>
  )
}
