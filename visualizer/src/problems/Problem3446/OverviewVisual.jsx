// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3446" role="img" aria-label={"Sort matrix diagonals. Sort each diagonal in order"}>
      <style>{".ov3446{color:var(--text);font-size:13px;max-width:360px}\n.ov3446 .ttl{font-weight:600;margin-bottom:4px}\n.ov3446 svg{width:100%;height:auto;display:block}\n.ov3446 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3446 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3446 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3446 .p{fill:var(--primary)}\n.ov3446 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3446 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3446 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3446 .pl{animation:ov3446-pl 2.4s ease-in-out infinite}\n@keyframes ov3446-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3446 *{animation:none!important}}\n@keyframes ov3446-dot{0.00%{transform:translate(132.0px,47.0px)}23.33%{transform:translate(132.0px,47.0px)}33.33%{transform:translate(160.0px,75.0px)}56.67%{transform:translate(160.0px,75.0px)}66.67%{transform:translate(188.0px,103.0px)}90.00%{transform:translate(188.0px,103.0px)}100%{transform:translate(132.0px,47.0px)}}\n"}</style>
      <div className="ttl">{"Sort matrix diagonals"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <rect className="b" x={118.0} y={33.0} width={28} height={28} />
        <rect className="b" x={146.0} y={33.0} width={28} height={28} />
        <rect className="b" x={174.0} y={33.0} width={28} height={28} />
        <rect className="b" x={118.0} y={61.0} width={28} height={28} />
        <rect className="b" x={146.0} y={61.0} width={28} height={28} />
        <rect className="b" x={174.0} y={61.0} width={28} height={28} />
        <rect className="b" x={118.0} y={89.0} width={28} height={28} />
        <rect className="b" x={146.0} y={89.0} width={28} height={28} />
        <rect className="b" x={174.0} y={89.0} width={28} height={28} />
        <circle className="s" fill="none" r={7} style={{animation:"ov3446-dot 2.7s linear infinite"}} cx={0} cy={0} />
      </svg>
      <p className="cap">{"Sort each diagonal in order"}</p>
    </div>
  )
}
