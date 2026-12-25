// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3362" role="img" aria-label={"Remove as many queries as possible. Keep the array reducible to zero"}>
      <style>{".ov3362{color:var(--text);font-size:13px;max-width:360px}\n.ov3362 .ttl{font-weight:600;margin-bottom:4px}\n.ov3362 svg{width:100%;height:auto;display:block}\n.ov3362 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3362 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3362 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3362 .p{fill:var(--primary)}\n.ov3362 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3362 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3362 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3362 .pl{animation:ov3362-pl 2.4s ease-in-out infinite}\n@keyframes ov3362-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3362 *{animation:none!important}}\n@keyframes ov3362-cur{0%{transform:translate(0px,0px)}100%{transform:translate(292px,0px)}}\n"}</style>
      <div className="ttl">{"Remove as many queries as possible"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <rect className="p pl" x={12.0} y={34} width={146.0} height={14} rx={4} style={{animationDelay:"0.0s"}} />
        <rect className="p pl" x={85.0} y={62} width={146.0} height={14} rx={4} style={{animationDelay:"0.4s"}} />
        <rect className="p pl" x={158.0} y={90} width={146.0} height={14} rx={4} style={{animationDelay:"0.8s"}} />
        <line className="ln" x1={12} y1={22} x2={304} y2={22} />
        <line className="p" x1={12} y1={24} x2={12} y2={138} strokeWidth={2} style={{animation:"ov3362-cur 5s linear infinite"}} />
      </svg>
      <p className="cap">{"Keep the array reducible to zero"}</p>
    </div>
  )
}
