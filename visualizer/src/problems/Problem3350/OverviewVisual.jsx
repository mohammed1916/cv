// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3350" role="img" aria-label={"Largest k with two runs. Track run length while scanning"}>
      <style>{".ov3350{color:var(--text);font-size:13px;max-width:360px}\n.ov3350 .ttl{font-weight:600;margin-bottom:4px}\n.ov3350 svg{width:100%;height:auto;display:block}\n.ov3350 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3350 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3350 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3350 .p{fill:var(--primary)}\n.ov3350 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3350 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3350 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3350 .pl{animation:ov3350-pl 2.4s ease-in-out infinite}\n@keyframes ov3350-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3350 *{animation:none!important}}\n@keyframes ov3350-mv{0.00%{transform:translate(36.7px,0.0px)}11.67%{transform:translate(36.7px,0.0px)}16.67%{transform:translate(86.0px,0.0px)}28.33%{transform:translate(86.0px,0.0px)}33.33%{transform:translate(135.3px,0.0px)}45.00%{transform:translate(135.3px,0.0px)}50.00%{transform:translate(184.7px,0.0px)}61.67%{transform:translate(184.7px,0.0px)}66.67%{transform:translate(234.0px,0.0px)}78.33%{transform:translate(234.0px,0.0px)}83.33%{transform:translate(283.3px,0.0px)}95.00%{transform:translate(283.3px,0.0px)}100%{transform:translate(36.7px,0.0px)}}\n"}</style>
      <div className="ttl">{"Largest k with two runs"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <rect className="b pl" x={21.4} y={99.5} width={30.6} height={16.5} rx={3} style={{animationDelay:"0.0s"}} />
        <text className="t" x={36.7} y={128}>{"1"}</text>
        <rect className="b pl" x={70.7} y={83.0} width={30.6} height={33.0} rx={3} style={{animationDelay:"0.3s"}} />
        <text className="t" x={86.0} y={128}>{"2"}</text>
        <rect className="b pl" x={120.0} y={66.5} width={30.6} height={49.5} rx={3} style={{animationDelay:"0.6s"}} />
        <text className="t" x={135.3} y={128}>{"3"}</text>
        <rect className="b pl" x={169.4} y={50.0} width={30.6} height={66.0} rx={3} style={{animationDelay:"0.9s"}} />
        <text className="t" x={184.7} y={128}>{"4"}</text>
        <rect className="b pl" x={218.7} y={99.5} width={30.6} height={16.5} rx={3} style={{animationDelay:"1.2s"}} />
        <text className="t" x={234.0} y={128}>{"1"}</text>
        <rect className="b pl" x={268.0} y={83.0} width={30.6} height={33.0} rx={3} style={{animationDelay:"1.5s"}} />
        <text className="t" x={283.3} y={128}>{"2"}</text>
        <g style={{animation:"ov3350-mv 6.6s linear infinite"}}><polygon className="p" points="-5,0 5,0 0,7" transform={"translate(36.7,4)"} /></g>
      </svg>
      <p className="cap">{"Track run length while scanning"}</p>
    </div>
  )
}
