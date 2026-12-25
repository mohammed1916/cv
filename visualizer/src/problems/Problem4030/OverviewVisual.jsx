const CSS = `
.ov4030{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4030 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4030-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4030-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4030-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4030-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4030-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4030-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4030-s{opacity:0;animation:ov4030-w 16s infinite}
.ov4030-c0{animation-delay:0s}
.ov4030-c1{animation-delay:4s}
.ov4030-c2{animation-delay:8s}
.ov4030-c3{animation-delay:12s}
@keyframes ov4030-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4030 *{animation:none!important}.ov4030-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov4030" aria-label="Each letter written as eight ASCII bits, the bit string joined and checked for reading the same backwards">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <rect className="ov4030-b" x={40} y={28} width={60} height={34} rx={6} />
        <text className="ov4030-t" x={70} y={45}>a</text>
        <text className="ov4030-d" x={70} y={76}>01100001</text>
        <rect className="ov4030-b" x={130} y={28} width={60} height={34} rx={6} />
        <text className="ov4030-t" x={160} y={45}>a</text>
        <text className="ov4030-d" x={160} y={76}>01100001</text>
        <text className="ov4030-d ov4030-s ov4030-c1" x={160} y={100}>joined bit string built from the letters</text>
        <text className="ov4030-t ov4030-s ov4030-c2" x={160} y={122}>the bits read the same backwards: palindrome</text>
        <text className="ov4030-cap ov4030-s ov4030-c0" x={160} y={154}>Each letter becomes an 8-bit ASCII code</text>
        <text className="ov4030-cap ov4030-s ov4030-c1" x={160} y={154}>Join the bits in order</text>
        <text className="ov4030-cap ov4030-s ov4030-c2" x={160} y={154}>Compare the string with its reverse</text>
        <text className="ov4030-cap ov4030-s ov4030-c3 ov4030-e" x={160} y={172}>Goal: is the bit string a palindrome</text>
      </svg>
      <figcaption>Write each letter as its 8-bit ASCII code, join the bits, and check whether the bit string reads the same backwards.</figcaption>
    </figure>
  )
}
