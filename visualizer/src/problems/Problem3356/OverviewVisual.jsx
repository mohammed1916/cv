// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3356" role="img" aria-label={"Apply queries in order. Find the fewest queries that zero the array"}>
      <style>{".ov3356{color:var(--text);font-size:13px;max-width:360px}\n.ov3356 .ttl{font-weight:600;margin-bottom:4px}\n.ov3356 svg{width:100%;height:auto;display:block}\n.ov3356 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3356 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3356 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3356 .p{fill:var(--primary)}\n.ov3356 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3356 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3356 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3356 .pl{animation:ov3356-pl 2.4s ease-in-out infinite}\n@keyframes ov3356-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3356 *{animation:none!important}}\n@keyframes ov3356-cur{0%{transform:translate(0px,0px)}100%{transform:translate(292px,0px)}}\n"}</style>
      <div className="ttl">{"Apply queries in order"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <rect className="p pl" x={12.0} y={34} width={116.8} height={14} rx={4} style={{animationDelay:"0.0s"}} />
        <rect className="p pl" x={70.4} y={62} width={175.2} height={14} rx={4} style={{animationDelay:"0.4s"}} />
        <rect className="p pl" x={187.2} y={90} width={116.8} height={14} rx={4} style={{animationDelay:"0.8s"}} />
        <line className="ln" x1={12} y1={22} x2={304} y2={22} />
        <line className="p" x1={12} y1={24} x2={12} y2={138} strokeWidth={2} style={{animation:"ov3356-cur 5s linear infinite"}} />
      </svg>
      <p className="cap">{"Find the fewest queries that zero the array"}</p>
    </div>
  )
}
