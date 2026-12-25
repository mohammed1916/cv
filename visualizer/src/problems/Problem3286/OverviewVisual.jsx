// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3286" role="img" aria-label={"Walk a grid with health. Costly cells drain health; keep it above zero"}>
      <style>{".ov3286{color:var(--text);font-size:13px;max-width:360px}\n.ov3286 .ttl{font-weight:600;margin-bottom:4px}\n.ov3286 svg{width:100%;height:auto;display:block}\n.ov3286 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3286 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3286 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3286 .p{fill:var(--primary)}\n.ov3286 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3286 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3286 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3286 .pl{animation:ov3286-pl 2.4s ease-in-out infinite}\n@keyframes ov3286-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3286 *{animation:none!important}}\n@keyframes ov3286-dot{0.00%{transform:translate(104.0px,33.0px)}8.75%{transform:translate(104.0px,33.0px)}12.50%{transform:translate(104.0px,61.0px)}21.25%{transform:translate(104.0px,61.0px)}25.00%{transform:translate(104.0px,89.0px)}33.75%{transform:translate(104.0px,89.0px)}37.50%{transform:translate(132.0px,89.0px)}46.25%{transform:translate(132.0px,89.0px)}50.00%{transform:translate(160.0px,89.0px)}58.75%{transform:translate(160.0px,89.0px)}62.50%{transform:translate(160.0px,117.0px)}71.25%{transform:translate(160.0px,117.0px)}75.00%{transform:translate(188.0px,117.0px)}83.75%{transform:translate(188.0px,117.0px)}87.50%{transform:translate(216.0px,117.0px)}96.25%{transform:translate(216.0px,117.0px)}100%{transform:translate(104.0px,33.0px)}}\n"}</style>
      <div className="ttl">{"Walk a grid with health"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <rect className="b" x={90.0} y={19.0} width={28} height={28} />
        <rect className="b" x={118.0} y={19.0} width={28} height={28} />
        <rect className="b" x={146.0} y={19.0} width={28} height={28} />
        <rect className="b" x={174.0} y={19.0} width={28} height={28} />
        <rect className="b" x={202.0} y={19.0} width={28} height={28} />
        <rect className="b" x={90.0} y={47.0} width={28} height={28} />
        <rect className="b" x={118.0} y={47.0} width={28} height={28} />
        <rect className="b" x={146.0} y={47.0} width={28} height={28} />
        <rect className="b" x={174.0} y={47.0} width={28} height={28} />
        <rect className="b" x={202.0} y={47.0} width={28} height={28} />
        <rect className="b" x={90.0} y={75.0} width={28} height={28} />
        <rect className="b" x={118.0} y={75.0} width={28} height={28} />
        <rect className="b" x={146.0} y={75.0} width={28} height={28} />
        <rect className="b" x={174.0} y={75.0} width={28} height={28} />
        <rect className="b" x={202.0} y={75.0} width={28} height={28} />
        <rect className="b" x={90.0} y={103.0} width={28} height={28} />
        <rect className="b" x={118.0} y={103.0} width={28} height={28} />
        <rect className="b" x={146.0} y={103.0} width={28} height={28} />
        <rect className="b" x={174.0} y={103.0} width={28} height={28} />
        <rect className="b" x={202.0} y={103.0} width={28} height={28} />
        <circle className="p pl" cx={160.0} cy={33.0} r={8} />
        <circle className="p pl" cx={132.0} cy={117.0} r={8} />
        <circle className="s" fill="none" r={7} style={{animation:"ov3286-dot 7.2s linear infinite"}} cx={0} cy={0} />
      </svg>
      <p className="cap">{"Costly cells drain health; keep it above zero"}</p>
    </div>
  )
}
