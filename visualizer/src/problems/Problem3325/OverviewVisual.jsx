// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3325" role="img" aria-label={"Letter repeated k times. Count windows meeting the rule"}>
      <style>{".ov3325{color:var(--text);font-size:13px;max-width:360px}\n.ov3325 .ttl{font-weight:600;margin-bottom:4px}\n.ov3325 svg{width:100%;height:auto;display:block}\n.ov3325 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3325 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3325 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3325 .p{fill:var(--primary)}\n.ov3325 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3325 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3325 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3325 .pl{animation:ov3325-pl 2.4s ease-in-out infinite}\n@keyframes ov3325-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3325 *{animation:none!important}}\n"}</style>
      <div className="ttl">{"Letter repeated k times"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <rect className="b" x={76.0} y={52} width={28.0} height={32} />
        <text className="bt" x={90.0} y={73}>{"a"}</text>
        <rect className="b" x={104.0} y={52} width={28.0} height={32} />
        <text className="bt" x={118.0} y={73}>{"a"}</text>
        <rect className="b" x={132.0} y={52} width={28.0} height={32} />
        <text className="bt" x={146.0} y={73}>{"b"}</text>
        <rect className="b" x={160.0} y={52} width={28.0} height={32} />
        <text className="bt" x={174.0} y={73}>{"b"}</text>
        <rect className="b" x={188.0} y={52} width={28.0} height={32} />
        <text className="bt" x={202.0} y={73}>{"a"}</text>
        <rect className="b" x={216.0} y={52} width={28.0} height={32} />
        <text className="bt" x={230.0} y={73}>{"a"}</text>
        <rect className="s pl" x={73.0} y={46} width={90.0} height={44} rx={5} style={{animationDelay:"0.0s"}} />
        <rect className="s pl" x={101.0} y={46} width={118.0} height={44} rx={5} style={{animationDelay:"0.8s"}} />
      </svg>
      <p className="cap">{"Count windows meeting the rule"}</p>
    </div>
  )
}
