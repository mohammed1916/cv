// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3296" role="img" aria-label={"Workers shrink the mountain. Find the least time for all workers together"}>
      <style>{".ov3296{color:var(--text);font-size:13px;max-width:360px}\n.ov3296 .ttl{font-weight:600;margin-bottom:4px}\n.ov3296 svg{width:100%;height:auto;display:block}\n.ov3296 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3296 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3296 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3296 .p{fill:var(--primary)}\n.ov3296 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3296 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3296 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3296 .pl{animation:ov3296-pl 2.4s ease-in-out infinite}\n@keyframes ov3296-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3296 *{animation:none!important}}\n@keyframes ov3296-mv{0.00%{transform:translate(61.3px,0.0px)}23.33%{transform:translate(61.3px,0.0px)}33.33%{transform:translate(160.0px,0.0px)}56.67%{transform:translate(160.0px,0.0px)}66.67%{transform:translate(258.7px,0.0px)}90.00%{transform:translate(258.7px,0.0px)}100%{transform:translate(61.3px,0.0px)}}\n"}</style>
      <div className="ttl">{"Workers shrink the mountain"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <rect className="b pl" x={30.7} y={72.0} width={61.2} height={44.0} rx={3} style={{animationDelay:"0.0s"}} />
        <text className="t" x={61.3} y={128}>{"4"}</text>
        <rect className="b pl" x={129.4} y={94.0} width={61.2} height={22.0} rx={3} style={{animationDelay:"0.3s"}} />
        <text className="t" x={160.0} y={128}>{"2"}</text>
        <rect className="b pl" x={228.1} y={50.0} width={61.2} height={66.0} rx={3} style={{animationDelay:"0.6s"}} />
        <text className="t" x={258.7} y={128}>{"6"}</text>
        <g style={{animation:"ov3296-mv 3.3s linear infinite"}}><polygon className="p" points="-5,0 5,0 0,7" transform={"translate(61.3,4)"} /></g>
      </svg>
      <p className="cap">{"Find the least time for all workers together"}</p>
    </div>
  )
}
