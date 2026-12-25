// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3366" role="img" aria-label={"Two limited operations per value. Minimise the total sum"}>
      <style>{".ov3366{color:var(--text);font-size:13px;max-width:360px}\n.ov3366 .ttl{font-weight:600;margin-bottom:4px}\n.ov3366 svg{width:100%;height:auto;display:block}\n.ov3366 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3366 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3366 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3366 .p{fill:var(--primary)}\n.ov3366 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3366 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3366 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3366 .pl{animation:ov3366-pl 2.4s ease-in-out infinite}\n@keyframes ov3366-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3366 *{animation:none!important}}\n@keyframes ov3366-mv{0.00%{transform:translate(61.3px,0.0px)}23.33%{transform:translate(61.3px,0.0px)}33.33%{transform:translate(160.0px,0.0px)}56.67%{transform:translate(160.0px,0.0px)}66.67%{transform:translate(258.7px,0.0px)}90.00%{transform:translate(258.7px,0.0px)}100%{transform:translate(61.3px,0.0px)}}\n"}</style>
      <div className="ttl">{"Two limited operations per value"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <rect className="b pl" x={30.7} y={79.3} width={61.2} height={36.7} rx={3} style={{animationDelay:"0.0s"}} />
        <text className="t" x={61.3} y={128}>{"5"}</text>
        <rect className="b pl" x={129.4} y={50.0} width={61.2} height={66.0} rx={3} style={{animationDelay:"0.3s"}} />
        <text className="t" x={160.0} y={128}>{"9"}</text>
        <rect className="b pl" x={228.1} y={101.3} width={61.2} height={14.7} rx={3} style={{animationDelay:"0.6s"}} />
        <text className="t" x={258.7} y={128}>{"2"}</text>
        <g style={{animation:"ov3366-mv 3.3s linear infinite"}}><polygon className="p" points="-5,0 5,0 0,7" transform={"translate(61.3,4)"} /></g>
      </svg>
      <p className="cap">{"Minimise the total sum"}</p>
    </div>
  )
}
