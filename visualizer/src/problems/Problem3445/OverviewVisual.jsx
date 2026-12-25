// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3445" role="img" aria-label={"Substring count difference. Parity and length rule"}>
      <style>{".ov3445{color:var(--text);font-size:13px;max-width:360px}\n.ov3445 .ttl{font-weight:600;margin-bottom:4px}\n.ov3445 svg{width:100%;height:auto;display:block}\n.ov3445 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3445 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3445 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3445 .p{fill:var(--primary)}\n.ov3445 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3445 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3445 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3445 .pl{animation:ov3445-pl 2.4s ease-in-out infinite}\n@keyframes ov3445-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3445 *{animation:none!important}}\n"}</style>
      <div className="ttl">{"Substring count difference"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <rect className="b" x={90.0} y={52} width={28.0} height={32} />
        <text className="bt" x={104.0} y={73}>{"a"}</text>
        <rect className="b" x={118.0} y={52} width={28.0} height={32} />
        <text className="bt" x={132.0} y={73}>{"b"}</text>
        <rect className="b" x={146.0} y={52} width={28.0} height={32} />
        <text className="bt" x={160.0} y={73}>{"c"}</text>
        <rect className="b" x={174.0} y={52} width={28.0} height={32} />
        <text className="bt" x={188.0} y={73}>{"a"}</text>
        <rect className="b" x={202.0} y={52} width={28.0} height={32} />
        <text className="bt" x={216.0} y={73}>{"b"}</text>
        <rect className="s pl" x={87.0} y={46} width={118.0} height={44} rx={5} style={{animationDelay:"0.0s"}} />
        <rect className="s pl" x={115.0} y={46} width={118.0} height={44} rx={5} style={{animationDelay:"0.8s"}} />
      </svg>
      <p className="cap">{"Parity and length rule"}</p>
    </div>
  )
}
