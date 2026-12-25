// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3382" role="img" aria-label={"Large rectangle search. Sweep rows to find corners"}>
      <style>{".ov3382{color:var(--text);font-size:13px;max-width:360px}\n.ov3382 .ttl{font-weight:600;margin-bottom:4px}\n.ov3382 svg{width:100%;height:auto;display:block}\n.ov3382 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3382 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3382 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3382 .p{fill:var(--primary)}\n.ov3382 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3382 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3382 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3382 .pl{animation:ov3382-pl 2.4s ease-in-out infinite}\n@keyframes ov3382-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3382 *{animation:none!important}}\n"}</style>
      <div className="ttl">{"Large rectangle search"}</div>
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
        <circle className="p pl" cx={146.0} cy={33.0} r={8} />
        <circle className="p pl" cx={146.0} cy={117.0} r={8} />
        <circle className="p pl" cx={202.0} cy={33.0} r={8} />
        <circle className="p pl" cx={202.0} cy={117.0} r={8} />
      </svg>
      <p className="cap">{"Sweep rows to find corners"}</p>
    </div>
  )
}
