// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3438" role="img" aria-label={"First valid adjacent digit pair. Check each pair's frequency rule"}>
      <style>{".ov3438{color:var(--text);font-size:13px;max-width:360px}\n.ov3438 .ttl{font-weight:600;margin-bottom:4px}\n.ov3438 svg{width:100%;height:auto;display:block}\n.ov3438 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3438 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3438 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3438 .p{fill:var(--primary)}\n.ov3438 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3438 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3438 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3438 .pl{animation:ov3438-pl 2.4s ease-in-out infinite}\n@keyframes ov3438-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3438 *{animation:none!important}}\n"}</style>
      <div className="ttl">{"First valid adjacent digit pair"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <rect className="b" x={104.0} y={52} width={28.0} height={32} />
        <text className="bt" x={118.0} y={73}>{"2"}</text>
        <rect className="b" x={132.0} y={52} width={28.0} height={32} />
        <text className="bt" x={146.0} y={73}>{"2"}</text>
        <rect className="b" x={160.0} y={52} width={28.0} height={32} />
        <text className="bt" x={174.0} y={73}>{"3"}</text>
        <rect className="b" x={188.0} y={52} width={28.0} height={32} />
        <text className="bt" x={202.0} y={73}>{"1"}</text>
        <rect className="s pl" x={101.0} y={46} width={62.0} height={44} rx={5} style={{animationDelay:"0.0s"}} />
        <rect className="s pl" x={129.0} y={46} width={62.0} height={44} rx={5} style={{animationDelay:"0.8s"}} />
      </svg>
      <p className="cap">{"Check each pair's frequency rule"}</p>
    </div>
  )
}
