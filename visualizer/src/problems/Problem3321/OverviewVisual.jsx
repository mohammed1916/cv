// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3321" role="img" aria-label={"Top-x frequent, larger arrays. Sliding frequency counts"}>
      <style>{".ov3321{color:var(--text);font-size:13px;max-width:360px}\n.ov3321 .ttl{font-weight:600;margin-bottom:4px}\n.ov3321 svg{width:100%;height:auto;display:block}\n.ov3321 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3321 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3321 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3321 .p{fill:var(--primary)}\n.ov3321 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3321 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3321 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3321 .pl{animation:ov3321-pl 2.4s ease-in-out infinite}\n@keyframes ov3321-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3321 *{animation:none!important}}\n@keyframes ov3321-mv{0.00%{transform:translate(36.7px,0.0px)}17.50%{transform:translate(36.7px,0.0px)}25.00%{transform:translate(86.0px,0.0px)}42.50%{transform:translate(86.0px,0.0px)}50.00%{transform:translate(135.3px,0.0px)}67.50%{transform:translate(135.3px,0.0px)}75.00%{transform:translate(184.7px,0.0px)}92.50%{transform:translate(184.7px,0.0px)}100%{transform:translate(36.7px,0.0px)}}\n"}</style>
      <div className="ttl">{"Top-x frequent, larger arrays"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <rect className="b pl" x={21.4} y={89.6} width={30.6} height={26.4} rx={3} style={{animationDelay:"0.0s"}} />
        <text className="t" x={36.7} y={128}>{"2"}</text>
        <rect className="b pl" x={70.7} y={89.6} width={30.6} height={26.4} rx={3} style={{animationDelay:"0.3s"}} />
        <text className="t" x={86.0} y={128}>{"2"}</text>
        <rect className="b pl" x={120.0} y={50.0} width={30.6} height={66.0} rx={3} style={{animationDelay:"0.6s"}} />
        <text className="t" x={135.3} y={128}>{"5"}</text>
        <rect className="b pl" x={169.4} y={102.8} width={30.6} height={13.2} rx={3} style={{animationDelay:"0.9s"}} />
        <text className="t" x={184.7} y={128}>{"1"}</text>
        <rect className="b pl" x={218.7} y={50.0} width={30.6} height={66.0} rx={3} style={{animationDelay:"1.2s"}} />
        <text className="t" x={234.0} y={128}>{"5"}</text>
        <rect className="b pl" x={268.0} y={50.0} width={30.6} height={66.0} rx={3} style={{animationDelay:"1.5s"}} />
        <text className="t" x={283.3} y={128}>{"5"}</text>
        <g style={{animation:"ov3321-mv 4.4s linear infinite"}}><polygon className="p" points="-5,0 5,0 0,7" transform={"translate(36.7,4)"} /></g>
      </svg>
      <p className="cap">{"Sliding frequency counts"}</p>
    </div>
  )
}
