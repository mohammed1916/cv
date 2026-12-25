const CSS = `
.ov3880{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3880 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3880-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3880-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3880-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3880-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3880-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3880-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3880-s{opacity:0;animation:ov3880-w 16s infinite}
.ov3880-c0{animation-delay:0s}
.ov3880-c1{animation-delay:4s}
.ov3880-c2{animation-delay:8s}
.ov3880-c3{animation-delay:12s}
@keyframes ov3880-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3880 *{animation:none!important}.ov3880-e{opacity:1}}
`

const EXTRA = '.ov3880-mv{}'
export default function OverviewVisual() {
  return (
    <figure className="ov3880" aria-label="A pointer scans 2 2 1 2 and records the gap between each 1 and the last 2">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 170" role="img" aria-hidden="true">
        {[2, 2, 1, 2].map((v, i) => (
          <g key={i}>
            <rect className="ov3880-b" x={58 + i * 60} y={50} width={44} height={36} rx={7} />
            <text className="ov3880-t" x={80 + i * 60} y={68}>{v}</text>
            <text className="ov3880-d" x={80 + i * 60} y={100}>{'idx ' + i}</text>
          </g>
        ))}
        <path className="ov3880-s ov3880-c0" d="M80 36 L80 44" stroke="var(--primary)" strokeWidth={2.5} />
        <path className="ov3880-s ov3880-c1" d="M140 36 L140 44" stroke="var(--primary)" strokeWidth={2.5} />
        <path className="ov3880-s ov3880-c2" d="M200 36 L200 44" stroke="var(--primary)" strokeWidth={2.5} />
        <path className="ov3880-s ov3880-c3" d="M260 36 L260 44" stroke="var(--primary)" strokeWidth={2.5} />
        <path className="ov3880-ln ov3880-s ov3880-c2" d="M140 120 Q 170 136 200 120" />
        <text className="ov3880-d ov3880-s ov3880-c2" x={170} y={142}>gap 1</text>
        <text className="ov3880-cap ov3880-s ov3880-c0" x={160} y={124}>Index 0 holds 2; no 1 seen yet</text>
        <text className="ov3880-cap ov3880-s ov3880-c1" x={160} y={124}>Index 1 holds 2; still no 1</text>
        <text className="ov3880-cap ov3880-s ov3880-c2" x={160} y={124}>1 at index 2 meets the 2 at index 1: gap 1</text>
        <text className="ov3880-cap ov3880-s ov3880-c3 ov3880-e" x={160} y={124}>Goal: smallest index gap between a 1 and a 2</text>
        <text className="ov3880-d" x={160} y={160}>Gap = current index minus the last index of the other value</text>
      </svg>
      <figcaption>Goal: the smallest index distance between a 1 and a 2, or -1 if one is missing.</figcaption>
    </figure>
  )
}
