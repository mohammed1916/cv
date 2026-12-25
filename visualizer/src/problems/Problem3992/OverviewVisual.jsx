const CSS = `
.ov3992{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3992 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3992-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3992-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3992-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3992-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3992-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3992-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3992-s{opacity:0;animation:ov3992-w 16s infinite}
.ov3992-c0{animation-delay:0s}
.ov3992-c1{animation-delay:4s}
.ov3992-c2{animation-delay:8s}
.ov3992-c3{animation-delay:12s}
@keyframes ov3992-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3992 *{animation:none!important}.ov3992-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  const s = ['x', 'y', 'x', 'y']
  return (
    <figure className="ov3992" aria-label="Every y is moved ahead of the other letters so each y sits before every x">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {s.map((ch, i) => (
          <g key={i}>
            <rect className={ch === 'y' ? 'ov3992-hi' : 'ov3992-b'} x={40 + i * 62} y={40} width={44} height={36} rx={6} />
            <text className="ov3992-t" x={62 + i * 62} y={58}>{ch}</text>
          </g>
        ))}
        <path className="ov3992-hi ov3992-s ov3992-c1" d="M84 80 Q 160 120 236 80" fill="none" strokeWidth={2} />
        <text className="ov3992-d ov3992-s ov3992-c1" x={160} y={112}>y letters jump to the front</text>
        <g className="ov3992-s ov3992-c2">
          {['y', 'y', 'x', 'x'].map((ch, i) => (
            <text key={i} className="ov3992-t" x={62 + i * 62} y={150}>{ch}</text>
          ))}
        </g>
        <text className="ov3992-cap ov3992-s ov3992-c0" x={160} y={172}>Start: letters x and y interleaved</text>
        <text className="ov3992-cap ov3992-s ov3992-c3 ov3992-e" x={160} y={172}>Goal: every y ahead of every x</text>
      </svg>
      <figcaption>Move every y ahead of the other letters, which places every y before every x.</figcaption>
    </figure>
  )
}
