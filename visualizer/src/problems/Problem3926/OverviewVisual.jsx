const CSS = `
.ov3926{display:block;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface2);color:var(--text)}
.ov3926 svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto}
.ov3926-t{fill:var(--text);font-size:12px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3926-d{fill:var(--text-dim);font-size:11px;text-anchor:middle;dominant-baseline:middle;font-family:inherit}
.ov3926-cap{fill:var(--text);font-size:12.5px;font-weight:600;text-anchor:middle;font-family:inherit}
.ov3926-b{fill:var(--surface);stroke:var(--border);stroke-width:1.4}
.ov3926-hi{fill:color-mix(in srgb,var(--primary) 28%,transparent);stroke:var(--primary);stroke-width:2}
.ov3926-ln{fill:none;stroke:var(--text-dim);stroke-width:1.4}
.ov3926-s{opacity:0;animation:ov3926-w 16s infinite}
.ov3926-c0{animation-delay:0s}
.ov3926-c1{animation-delay:4s}
.ov3926-c2{animation-delay:8s}
.ov3926-c3{animation-delay:12s}
@keyframes ov3926-w{0%{opacity:0}1%{opacity:1}23%{opacity:1}25%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ov3926 *{animation:none!important}.ov3926-e{opacity:1}}
`

const EXTRA = ''
export default function OverviewVisual() {
  return (
    <figure className="ov3926" aria-label="Joined text split at separators into words, with each query counted only when it matches a whole word">
      <style>{CSS + EXTRA}</style>
      <svg viewBox="0 0 320 180" role="img" aria-hidden="true">
        <text className="ov3926-t" x={160} y={36}>{'cat dog, cat cats'}</text>
        <rect className="ov3926-hi ov3926-s ov3926-c0" x={40} y={22} width={44} height={28} rx={6} />
        <rect className="ov3926-hi ov3926-s ov3926-c1" x={206} y={22} width={44} height={28} rx={6} />
        <rect className="ov3926-hi ov3926-s ov3926-c2" x={150} y={22} width={44} height={28} rx={6} />
        <text className="ov3926-d ov3926-s ov3926-c1" x={160} y={74}>the word cats is not the word cat</text>
        <text className="ov3926-cap ov3926-s ov3926-c0" x={160} y={116}>Join the chunks into one text</text>
        <text className="ov3926-cap ov3926-s ov3926-c1" x={160} y={116}>Split at separators into whole words</text>
        <text className="ov3926-cap ov3926-s ov3926-c2" x={160} y={116}>Count a query when it equals a whole word</text>
        <text className="ov3926-cap ov3926-s ov3926-c3 ov3926-e" x={160} y={116}>Goal: occurrences of each query as a whole word</text>
        <text className="ov3926-d" x={160} y={150}>Separators are spaces and punctuation</text>
      </svg>
      <figcaption>Join the chunks, split the text into words at separators, and count each query as a whole word.</figcaption>
    </figure>
  )
}
