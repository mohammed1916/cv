const CSS = `
.ov3895{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3895 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3895-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3895-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3895-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3895-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3895-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3895-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3895-s{opacity:0;animation:ov3895-w 16s infinite}
.ov3895-c0{animation-delay:0s}
.ov3895-c1{animation-delay:4s}
.ov3895-c2{animation-delay:8s}
.ov3895-c3{animation-delay:12s}
@keyframes ov3895-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3895 *{animation:none!important}.ov3895-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3895" aria-label="A number is peeled one digit at a time with remainder and division, counting a chosen digit">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <rect className="ov3895-b" x={40} y={28} width={240} height={36} rx={8} />
        <text className="ov3895-t" x={160} y={46}>1 2 0 5</text>
        <text className="ov3895-d ov3895-s ov3895-c0" x={160} y={80}>1205 % 10 = 5, then 1205 / 10 = 120</text>
        <text className="ov3895-d ov3895-s ov3895-c1" x={160} y={96}>120 % 10 = 0, then 120 / 10 = 12</text>
        <text className="ov3895-d ov3895-s ov3895-c2" x={160} y={112}>12 % 10 = 2, then 12 / 10 = 1</text>
        <rect className="ov3895-hi ov3895-s ov3895-c2" x={236} y={34} width={30} height={24} rx={6} />
        <text className="ov3895-cap ov3895-s ov3895-c0" x={160} y={140}>Extract the last digit with remainder</text>
        <text className="ov3895-cap ov3895-s ov3895-c2" x={160} y={140}>Count each digit that equals the target digit 2</text>
        <text className="ov3895-cap ov3895-s ov3895-c3 ov3895-e" x={160} y={140}>Goal: total occurrences across all numbers</text>
        <text className="ov3895-d" x={160} y={162}>Division by 10 drops the last digit; the loop stops at zero</text>
      </svg>
      <figcaption>Extract decimal digits with remainder and division, tracking per-number contributions and the total.</figcaption>
    </figure>
  )
}
