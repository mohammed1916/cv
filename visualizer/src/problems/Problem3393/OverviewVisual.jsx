// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3393" role="img" aria-label={"Paths with a given XOR. Only right or down moves"}>
      <style>{".ov3393{color:var(--text);font-size:13px;max-width:360px}\n.ov3393 .ttl{font-weight:600;margin-bottom:4px}\n.ov3393 svg{width:100%;height:auto;display:block}\n.ov3393 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3393 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3393 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3393 .p{fill:var(--primary)}\n.ov3393 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3393 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3393 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3393 .pl{animation:ov3393-pl 2.4s ease-in-out infinite}\n@keyframes ov3393-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3393 *{animation:none!important}}\n@keyframes ov3393-dot{0.00%{transform:translate(132.0px,47.0px)}14.00%{transform:translate(132.0px,47.0px)}20.00%{transform:translate(160.0px,47.0px)}34.00%{transform:translate(160.0px,47.0px)}40.00%{transform:translate(160.0px,75.0px)}54.00%{transform:translate(160.0px,75.0px)}60.00%{transform:translate(160.0px,103.0px)}74.00%{transform:translate(160.0px,103.0px)}80.00%{transform:translate(188.0px,103.0px)}94.00%{transform:translate(188.0px,103.0px)}100%{transform:translate(132.0px,47.0px)}}\n"}</style>
      <div className="ttl">{"Paths with a given XOR"}</div>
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
        <circle className="s" fill="none" r={7} style={{animation:"ov3393-dot 4.5s linear infinite"}} cx={0} cy={0} />
      </svg>
      <p className="cap">{"Only right or down moves"}</p>
    </div>
  )
}
