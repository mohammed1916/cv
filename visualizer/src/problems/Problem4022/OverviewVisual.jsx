const CSS = `
.ov4022{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov4022 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov4022-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4022-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov4022-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov4022-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov4022-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov4022-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov4022-s{opacity:0;animation:ov4022-w 16s infinite}
.ov4022-c0{animation-delay:0s}
.ov4022-c1{animation-delay:4s}
.ov4022-c2{animation-delay:8s}
.ov4022-c3{animation-delay:12s}
@keyframes ov4022-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov4022 *{animation:none!important}.ov4022-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov4022" aria-label="Digit groups skipped by length, then the tens block, the number inside it and the digit found in an infinite digit string">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <rect className="ov4022-b" x={24} y={24} width={70} height={34} rx={6} />
        <text className="ov4022-t" x={59} y={41}>1-digit numbers</text>
        <rect className="ov4022-b" x={104} y={24} width={70} height={34} rx={6} />
        <text className="ov4022-t" x={139} y={41}>2-digit</text>
        <rect className="ov4022-b" x={184} y={24} width={70} height={34} rx={6} />
        <text className="ov4022-t" x={219} y={41}>3-digit</text>
        <rect className="ov4022-hi ov4022-s ov4022-c1" x={104} y={24} width={70} height={34} rx={6} />
        <text className="ov4022-d ov4022-s ov4022-c1" x={139} y={80}>skip whole groups by digit count</text>
        <rect className="ov4022-hi ov4022-s ov4022-c2" x={184} y={24} width={70} height={34} rx={6} />
        <text className="ov4022-d ov4022-s ov4022-c2" x={219} y={80}>then find the number and the digit</text>
        <text className="ov4022-cap ov4022-s ov4022-c0" x={160} y={150}>Subtract whole digit groups first</text>
        <text className="ov4022-cap ov4022-s ov4022-c1" x={160} y={150}>Locate the tens block and number inside it</text>
        <text className="ov4022-cap ov4022-s ov4022-c2" x={160} y={150}>Pick the digit of that number</text>
        <text className="ov4022-cap ov4022-s ov4022-c3 ov4022-e" x={160} y={172}>Goal: the k-th digit of the infinite string</text>
      </svg>
      <figcaption>Skip whole groups of numbers by digit count, then find the tens block, the number inside it (ascending or descending by block parity) and the digit.</figcaption>
    </figure>
  )
}
