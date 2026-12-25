// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3283" role="img" aria-label={"Knight hops to take pawns. Fewest knight moves to capture every pawn"}>
      <style>{".ov3283{color:var(--text);font-size:13px;max-width:360px}\n.ov3283 .ttl{font-weight:600;margin-bottom:4px}\n.ov3283 svg{width:100%;height:auto;display:block}\n.ov3283 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3283 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3283 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3283 .p{fill:var(--primary)}\n.ov3283 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3283 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3283 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3283 .pl{animation:ov3283-pl 2.4s ease-in-out infinite}\n@keyframes ov3283-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3283 *{animation:none!important}}\n@keyframes ov3283-dot{0.00%{transform:translate(118.0px,33.0px)}17.50%{transform:translate(118.0px,33.0px)}25.00%{transform:translate(174.0px,61.0px)}42.50%{transform:translate(174.0px,61.0px)}50.00%{transform:translate(118.0px,89.0px)}67.50%{transform:translate(118.0px,89.0px)}75.00%{transform:translate(174.0px,117.0px)}92.50%{transform:translate(174.0px,117.0px)}100%{transform:translate(118.0px,33.0px)}}\n"}</style>
      <div className="ttl">{"Knight hops to take pawns"}</div>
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
        <circle className="p pl" cx={202.0} cy={33.0} r={8} />
        <circle className="p pl" cx={146.0} cy={89.0} r={8} />
        <circle className="p pl" cx={202.0} cy={117.0} r={8} />
        <circle className="s" fill="none" r={7} style={{animation:"ov3283-dot 3.6s linear infinite"}} cx={0} cy={0} />
      </svg>
      <p className="cap">{"Fewest knight moves to capture every pawn"}</p>
    </div>
  )
}
