// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3302" role="img" aria-label={"Match with one mismatch. Keep the smallest index sequence"}>
      <style>{".ov3302{color:var(--text);font-size:13px;max-width:360px}\n.ov3302 .ttl{font-weight:600;margin-bottom:4px}\n.ov3302 svg{width:100%;height:auto;display:block}\n.ov3302 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3302 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3302 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3302 .p{fill:var(--primary)}\n.ov3302 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3302 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3302 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3302 .pl{animation:ov3302-pl 2.4s ease-in-out infinite}\n@keyframes ov3302-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3302 *{animation:none!important}}\n"}</style>
      <div className="ttl">{"Match with one mismatch"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <rect className="b" x={76.0} y={52} width={28.0} height={32} />
        <text className="bt" x={90.0} y={73}>{"a"}</text>
        <rect className="b" x={104.0} y={52} width={28.0} height={32} />
        <text className="bt" x={118.0} y={73}>{"b"}</text>
        <rect className="b" x={132.0} y={52} width={28.0} height={32} />
        <text className="bt" x={146.0} y={73}>{"c"}</text>
        <rect className="b" x={160.0} y={52} width={28.0} height={32} />
        <text className="bt" x={174.0} y={73}>{"a"}</text>
        <rect className="b" x={188.0} y={52} width={28.0} height={32} />
        <text className="bt" x={202.0} y={73}>{"b"}</text>
        <rect className="b" x={216.0} y={52} width={28.0} height={32} />
        <text className="bt" x={230.0} y={73}>{"d"}</text>
        <rect className="s pl" x={73.0} y={46} width={90.0} height={44} rx={5} style={{animationDelay:"0.0s"}} />
        <rect className="s pl" x={157.0} y={46} width={90.0} height={44} rx={5} style={{animationDelay:"0.8s"}} />
      </svg>
      <p className="cap">{"Keep the smallest index sequence"}</p>
    </div>
  )
}
