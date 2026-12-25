// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3448" role="img" aria-label={"Substrings divisible by last digit. Test each substring"}>
      <style>{".ov3448{color:var(--text);font-size:13px;max-width:360px}\n.ov3448 .ttl{font-weight:600;margin-bottom:4px}\n.ov3448 svg{width:100%;height:auto;display:block}\n.ov3448 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3448 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3448 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3448 .p{fill:var(--primary)}\n.ov3448 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3448 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3448 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3448 .pl{animation:ov3448-pl 2.4s ease-in-out infinite}\n@keyframes ov3448-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3448 *{animation:none!important}}\n"}</style>
      <div className="ttl">{"Substrings divisible by last digit"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <rect className="b" x={104.0} y={52} width={28.0} height={32} />
        <text className="bt" x={118.0} y={73}>{"1"}</text>
        <rect className="b" x={132.0} y={52} width={28.0} height={32} />
        <text className="bt" x={146.0} y={73}>{"2"}</text>
        <rect className="b" x={160.0} y={52} width={28.0} height={32} />
        <text className="bt" x={174.0} y={73}>{"3"}</text>
        <rect className="b" x={188.0} y={52} width={28.0} height={32} />
        <text className="bt" x={202.0} y={73}>{"6"}</text>
        <rect className="s pl" x={101.0} y={46} width={62.0} height={44} rx={5} style={{animationDelay:"0.0s"}} />
        <rect className="s pl" x={129.0} y={46} width={62.0} height={44} rx={5} style={{animationDelay:"0.8s"}} />
      </svg>
      <p className="cap">{"Test each substring"}</p>
    </div>
  )
}
