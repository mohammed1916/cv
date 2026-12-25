// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3424" role="img" aria-label={"Make arrays identical. Pay per change or a fixed reorder"}>
      <style>{".ov3424{color:var(--text);font-size:13px;max-width:360px}\n.ov3424 .ttl{font-weight:600;margin-bottom:4px}\n.ov3424 svg{width:100%;height:auto;display:block}\n.ov3424 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3424 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3424 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3424 .p{fill:var(--primary)}\n.ov3424 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3424 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3424 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3424 .pl{animation:ov3424-pl 2.4s ease-in-out infinite}\n@keyframes ov3424-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3424 *{animation:none!important}}\n@keyframes ov3424-mv{0.00%{transform:translate(61.3px,0.0px)}23.33%{transform:translate(61.3px,0.0px)}33.33%{transform:translate(160.0px,0.0px)}56.67%{transform:translate(160.0px,0.0px)}66.67%{transform:translate(258.7px,0.0px)}90.00%{transform:translate(258.7px,0.0px)}100%{transform:translate(61.3px,0.0px)}}\n"}</style>
      <div className="ttl">{"Make arrays identical"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <rect className="b pl" x={30.7} y={102.8} width={61.2} height={13.2} rx={3} style={{animationDelay:"0.0s"}} />
        <text className="t" x={61.3} y={128}>{"1"}</text>
        <rect className="b pl" x={129.4} y={50.0} width={61.2} height={66.0} rx={3} style={{animationDelay:"0.3s"}} />
        <text className="t" x={160.0} y={128}>{"5"}</text>
        <rect className="b pl" x={228.1} y={89.6} width={61.2} height={26.4} rx={3} style={{animationDelay:"0.6s"}} />
        <text className="t" x={258.7} y={128}>{"2"}</text>
        <g style={{animation:"ov3424-mv 3.3s linear infinite"}}><polygon className="p" points="-5,0 5,0 0,7" transform={"translate(61.3,4)"} /></g>
      </svg>
      <p className="cap">{"Pay per change or a fixed reorder"}</p>
    </div>
  )
}
