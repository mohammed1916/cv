const CSS = `
.ov3941{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3941 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3941-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3941-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3941-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3941-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3941-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3941-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3941-s{opacity:0;animation:ov3941-w 16s infinite}
.ov3941-c0{animation-delay:0s}
.ov3941-c1{animation-delay:4s}
.ov3941-c2{animation-delay:8s}
.ov3941-c3{animation-delay:12s}
@keyframes ov3941-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3941 *{animation:none!important}.ov3941-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const chars = [['a', 1], ['B', 2], ['7', 3], ['!', 5], ['a', 0]]
  return (
    <figure className="ov3941" aria-label="Each distinct character scores once by its class: lowercase 1, uppercase 2, digit 3, listed symbol 5">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {chars.map(([ch, pts], i) => (
          <g key={i}>
            <rect className={i === 4 ? 'ov3941-b' : 'ov3941-hi'} x={24 + i * 58} y={36} width={46} height={36} rx={6} />
            <text className="ov3941-t" x={47 + i * 58} y={54}>{ch}</text>
            <text className="ov3941-d" x={47 + i * 58} y={86}>{i === 4 ? 'repeat: 0' : '+' + pts}</text>
          </g>
        ))}
        <text className="ov3941-t ov3941-s ov3941-c2" x={160} y={116}>total 1 + 2 + 3 + 5 = 11</text>
        <text className="ov3941-cap ov3941-s ov3941-c0" x={160} y={150}>Classify each distinct character</text>
        <text className="ov3941-cap ov3941-s ov3941-c1" x={160} y={150}>Repeats of a character add nothing</text>
        <text className="ov3941-cap ov3941-s ov3941-c2" x={160} y={150}>Add the class points of each distinct character</text>
        <text className="ov3941-cap ov3941-s ov3941-c3 ov3941-e" x={160} y={150}>Goal: the total password strength score</text>
      </svg>
      <figcaption>Each distinct character scores once by its class: lowercase 1, uppercase 2, digit 3, and a listed symbol 5. Repeats add nothing.</figcaption>
    </figure>
  )
}
