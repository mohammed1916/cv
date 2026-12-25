// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3402" role="img" aria-label={"Make columns strictly increase. Raise values with fewest steps"}>
      <style>{".ov3402{color:var(--text);font-size:13px;max-width:360px}\n.ov3402 .ttl{font-weight:600;margin-bottom:4px}\n.ov3402 svg{width:100%;height:auto;display:block}\n.ov3402 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3402 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3402 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3402 .p{fill:var(--primary)}\n.ov3402 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3402 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3402 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3402 .pl{animation:ov3402-pl 2.4s ease-in-out infinite}\n@keyframes ov3402-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3402 *{animation:none!important}}\n"}</style>
      <div className="ttl">{"Make columns strictly increase"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <rect className="b" x={104.0} y={33.0} width={28} height={28} />
        <rect className="b" x={132.0} y={33.0} width={28} height={28} />
        <rect className="b" x={160.0} y={33.0} width={28} height={28} />
        <rect className="b" x={188.0} y={33.0} width={28} height={28} />
        <rect className="b" x={104.0} y={61.0} width={28} height={28} />
        <rect className="b" x={132.0} y={61.0} width={28} height={28} />
        <rect className="b" x={160.0} y={61.0} width={28} height={28} />
        <rect className="b" x={188.0} y={61.0} width={28} height={28} />
        <rect className="b" x={104.0} y={89.0} width={28} height={28} />
        <rect className="b" x={132.0} y={89.0} width={28} height={28} />
        <rect className="b" x={160.0} y={89.0} width={28} height={28} />
        <rect className="b" x={188.0} y={89.0} width={28} height={28} />
        <circle className="p pl" cx={118.0} cy={47.0} r={8} />
        <circle className="p pl" cx={202.0} cy={103.0} r={8} />
      </svg>
      <p className="cap">{"Raise values with fewest steps"}</p>
    </div>
  )
}
