const CSS = `
.ov3996{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3996 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3996-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3996-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3996-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3996-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3996-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3996-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3996-s{opacity:0;animation:ov3996-w 16s infinite}
.ov3996-c0{animation-delay:0s}
.ov3996-c1{animation-delay:4s}
.ov3996-c2{animation-delay:8s}
.ov3996-c3{animation-delay:12s}
@keyframes ov3996-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3996 *{animation:none!important}.ov3996-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3996" aria-label="Board colours alternate, so every knight move flips colour and the move count's parity is fixed">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        {[0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((c) => (
          <rect key={r + '-' + c} className={(r + c) % 2 ? 'ov3996-b' : 'ov3996-hi'} x={80 + c * 40} y={8 + r * 34} width={36} height={30} rx={3} />
        )))}
        <path className="ov3996-ln ov3996-s ov3996-c1" d="M98 23 L 178 57" strokeWidth={2} fill="none" />
        <text className="ov3996-d ov3996-s ov3996-c1" x={160} y={150}>one knight move changes square colour</text>
        <text className="ov3996-d ov3996-s ov3996-c2" x={160} y={166}>so the move count parity is fixed by the two colours</text>
        <text className="ov3996-cap ov3996-s ov3996-c0" x={160} y={178}>Colour the board like a chessboard</text>
        <text className="ov3996-cap ov3996-s ov3996-c3 ov3996-e" x={160} y={178}>Goal: is an even number of moves possible</text>
      </svg>
      <figcaption>Colour the board like a chessboard. Every knight move switches colour, so the number of moves has a fixed parity fixed by the two squares.</figcaption>
    </figure>
  )
}
