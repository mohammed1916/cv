// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3426" role="img" aria-label={"Manhattan sums over arrangements. Pieces placed on a small board"}>
      <style>{".ov3426{color:var(--text);font-size:13px;max-width:360px}\n.ov3426 .ttl{font-weight:600;margin-bottom:4px}\n.ov3426 svg{width:100%;height:auto;display:block}\n.ov3426 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3426 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3426 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3426 .p{fill:var(--primary)}\n.ov3426 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3426 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3426 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3426 .pl{animation:ov3426-pl 2.4s ease-in-out infinite}\n@keyframes ov3426-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3426 *{animation:none!important}}\n"}</style>
      <div className="ttl">{"Manhattan sums over arrangements"}</div>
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
        <circle className="p pl" cx={132.0} cy={47.0} r={8} />
        <circle className="p pl" cx={188.0} cy={103.0} r={8} />
      </svg>
      <p className="cap">{"Pieces placed on a small board"}</p>
    </div>
  )
}
