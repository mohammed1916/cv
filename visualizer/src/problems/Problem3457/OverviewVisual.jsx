// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3457" role="img" aria-label={"Eat pizzas in groups of four. Greedy choice per day"}>
      <style>{".ov3457{color:var(--text);font-size:13px;max-width:360px}\n.ov3457 .ttl{font-weight:600;margin-bottom:4px}\n.ov3457 svg{width:100%;height:auto;display:block}\n.ov3457 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3457 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3457 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3457 .p{fill:var(--primary)}\n.ov3457 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3457 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3457 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3457 .pl{animation:ov3457-pl 2.4s ease-in-out infinite}\n@keyframes ov3457-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3457 *{animation:none!important}}\n@keyframes ov3457-mv{0.00%{transform:translate(41.6px,0.0px)}17.50%{transform:translate(41.6px,0.0px)}25.00%{transform:translate(100.8px,0.0px)}42.50%{transform:translate(100.8px,0.0px)}50.00%{transform:translate(160.0px,0.0px)}67.50%{transform:translate(160.0px,0.0px)}75.00%{transform:translate(219.2px,0.0px)}92.50%{transform:translate(219.2px,0.0px)}100%{transform:translate(41.6px,0.0px)}}\n"}</style>
      <div className="ttl">{"Eat pizzas in groups of four"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <rect className="b pl" x={23.2} y={50.0} width={36.7} height={66.0} rx={3} style={{animationDelay:"0.0s"}} />
        <text className="t" x={41.6} y={128}>{"9"}</text>
        <rect className="b pl" x={82.4} y={86.7} width={36.7} height={29.3} rx={3} style={{animationDelay:"0.3s"}} />
        <text className="t" x={100.8} y={128}>{"4"}</text>
        <rect className="b pl" x={141.6} y={64.7} width={36.7} height={51.3} rx={3} style={{animationDelay:"0.6s"}} />
        <text className="t" x={160.0} y={128}>{"7"}</text>
        <rect className="b pl" x={200.8} y={72.0} width={36.7} height={44.0} rx={3} style={{animationDelay:"0.9s"}} />
        <text className="t" x={219.2} y={128}>{"6"}</text>
        <rect className="b pl" x={260.0} y={57.3} width={36.7} height={58.7} rx={3} style={{animationDelay:"1.2s"}} />
        <text className="t" x={278.4} y={128}>{"8"}</text>
        <g style={{animation:"ov3457-mv 4.4s linear infinite"}}><polygon className="p" points="-5,0 5,0 0,7" transform={"translate(41.6,4)"} /></g>
      </svg>
      <p className="cap">{"Greedy choice per day"}</p>
    </div>
  )
}
