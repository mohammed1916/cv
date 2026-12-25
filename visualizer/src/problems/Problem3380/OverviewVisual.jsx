// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3380" role="img" aria-label={"Rectangle with no point inside. Choose four corner points"}>
      <style>{".ov3380{color:var(--text);font-size:13px;max-width:360px}\n.ov3380 .ttl{font-weight:600;margin-bottom:4px}\n.ov3380 svg{width:100%;height:auto;display:block}\n.ov3380 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3380 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3380 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3380 .p{fill:var(--primary)}\n.ov3380 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3380 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3380 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3380 .pl{animation:ov3380-pl 2.4s ease-in-out infinite}\n@keyframes ov3380-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3380 *{animation:none!important}}\n"}</style>
      <div className="ttl">{"Rectangle with no point inside"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <rect className="b" x={104.0} y={19.0} width={28} height={28} />
        <rect className="b" x={132.0} y={19.0} width={28} height={28} />
        <rect className="b" x={160.0} y={19.0} width={28} height={28} />
        <rect className="b" x={188.0} y={19.0} width={28} height={28} />
        <rect className="b" x={104.0} y={47.0} width={28} height={28} />
        <rect className="b" x={132.0} y={47.0} width={28} height={28} />
        <rect className="b" x={160.0} y={47.0} width={28} height={28} />
        <rect className="b" x={188.0} y={47.0} width={28} height={28} />
        <rect className="b" x={104.0} y={75.0} width={28} height={28} />
        <rect className="b" x={132.0} y={75.0} width={28} height={28} />
        <rect className="b" x={160.0} y={75.0} width={28} height={28} />
        <rect className="b" x={188.0} y={75.0} width={28} height={28} />
        <rect className="b" x={104.0} y={103.0} width={28} height={28} />
        <rect className="b" x={132.0} y={103.0} width={28} height={28} />
        <rect className="b" x={160.0} y={103.0} width={28} height={28} />
        <rect className="b" x={188.0} y={103.0} width={28} height={28} />
        <circle className="p pl" cx={118.0} cy={33.0} r={8} />
        <circle className="p pl" cx={202.0} cy={33.0} r={8} />
        <circle className="p pl" cx={118.0} cy={117.0} r={8} />
        <circle className="p pl" cx={202.0} cy={117.0} r={8} />
        <circle className="p pl" cx={174.0} cy={61.0} r={8} />
      </svg>
      <p className="cap">{"Choose four corner points"}</p>
    </div>
  )
}
