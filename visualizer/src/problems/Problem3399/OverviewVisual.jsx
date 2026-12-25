// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3399" role="img" aria-label={"Identical neighbours, long string. Shorter windows after flips"}>
      <style>{".ov3399{color:var(--text);font-size:13px;max-width:360px}\n.ov3399 .ttl{font-weight:600;margin-bottom:4px}\n.ov3399 svg{width:100%;height:auto;display:block}\n.ov3399 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3399 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3399 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3399 .p{fill:var(--primary)}\n.ov3399 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3399 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3399 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3399 .pl{animation:ov3399-pl 2.4s ease-in-out infinite}\n@keyframes ov3399-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3399 *{animation:none!important}}\n"}</style>
      <div className="ttl">{"Identical neighbours, long string"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <rect className="b" x={90.0} y={52} width={28.0} height={32} />
        <text className="bt" x={104.0} y={73}>{"1"}</text>
        <rect className="b" x={118.0} y={52} width={28.0} height={32} />
        <text className="bt" x={132.0} y={73}>{"0"}</text>
        <rect className="b" x={146.0} y={52} width={28.0} height={32} />
        <text className="bt" x={160.0} y={73}>{"1"}</text>
        <rect className="b" x={174.0} y={52} width={28.0} height={32} />
        <text className="bt" x={188.0} y={73}>{"0"}</text>
        <rect className="b" x={202.0} y={52} width={28.0} height={32} />
        <text className="bt" x={216.0} y={73}>{"1"}</text>
        <rect className="s pl" x={87.0} y={46} width={90.0} height={44} rx={5} style={{animationDelay:"0.0s"}} />
        <rect className="s pl" x={143.0} y={46} width={90.0} height={44} rx={5} style={{animationDelay:"0.8s"}} />
      </svg>
      <p className="cap">{"Shorter windows after flips"}</p>
    </div>
  )
}
