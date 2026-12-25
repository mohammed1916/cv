// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3449" role="img" aria-label={"Maximise minimum game score. Walk and keep the smallest score high"}>
      <style>{".ov3449{color:var(--text);font-size:13px;max-width:360px}\n.ov3449 .ttl{font-weight:600;margin-bottom:4px}\n.ov3449 svg{width:100%;height:auto;display:block}\n.ov3449 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3449 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3449 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3449 .p{fill:var(--primary)}\n.ov3449 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3449 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3449 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3449 .pl{animation:ov3449-pl 2.4s ease-in-out infinite}\n@keyframes ov3449-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3449 *{animation:none!important}}\n@keyframes ov3449-dot{0.00%{transform:translate(132.0px,47.0px)}17.50%{transform:translate(132.0px,47.0px)}25.00%{transform:translate(132.0px,75.0px)}42.50%{transform:translate(132.0px,75.0px)}50.00%{transform:translate(160.0px,75.0px)}67.50%{transform:translate(160.0px,75.0px)}75.00%{transform:translate(160.0px,103.0px)}92.50%{transform:translate(160.0px,103.0px)}100%{transform:translate(132.0px,47.0px)}}\n"}</style>
      <div className="ttl">{"Maximise minimum game score"}</div>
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
        <circle className="s" fill="none" r={7} style={{animation:"ov3449-dot 3.6s linear infinite"}} cx={0} cy={0} />
      </svg>
      <p className="cap">{"Walk and keep the smallest score high"}</p>
    </div>
  )
}
