// Problem-specific overview visual for the 'The question' stage. Loops gently; reduced motion stops it.
export default function OverviewVisual() {
  return (
    <div className="ov3295" role="img" aria-label={"Scan for banned words. Any banned word marks the message as spam"}>
      <style>{".ov3295{color:var(--text);font-size:13px;max-width:360px}\n.ov3295 .ttl{font-weight:600;margin-bottom:4px}\n.ov3295 svg{width:100%;height:auto;display:block}\n.ov3295 .t{fill:var(--text-dim);font-size:11px;text-anchor:middle}\n.ov3295 .bt{fill:var(--text);font-size:12px;text-anchor:middle}\n.ov3295 .b{fill:var(--surface2);stroke:var(--border)}\n.ov3295 .p{fill:var(--primary)}\n.ov3295 .s{fill:none;stroke:var(--primary);stroke-width:2}\n.ov3295 .ln{stroke:var(--text-dim);stroke-width:1.5;fill:none}\n.ov3295 .cap{margin:6px 0 0;color:var(--text-dim)}\n.ov3295 .pl{animation:ov3295-pl 2.4s ease-in-out infinite}\n@keyframes ov3295-pl{0%,100%{opacity:.35}45%,60%{opacity:1}}\n@media (prefers-reduced-motion:reduce){.ov3295 *{animation:none!important}}\n"}</style>
      <div className="ttl">{"Scan for banned words"}</div>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <rect className="b pl" x={60} y={12} width={200} height={24} rx={12} style={{animationDelay:"0.0s"}} />
        <text className="bt" x={160} y={28} style={{fontSize:"11px"}}>{"hello"}</text>
        <rect className="b pl" x={60} y={44} width={200} height={24} rx={12} style={{animationDelay:"0.5s"}} />
        <text className="bt" x={160} y={60} style={{fontSize:"11px"}}>{"buy now"}</text>
        <rect className="b pl" x={60} y={76} width={200} height={24} rx={12} style={{animationDelay:"1.0s"}} />
        <text className="bt" x={160} y={92} style={{fontSize:"11px"}}>{"meet"}</text>
        <rect className="b pl" x={60} y={108} width={200} height={24} rx={12} style={{animationDelay:"1.5s"}} />
        <text className="bt" x={160} y={124} style={{fontSize:"11px"}}>{"free gift"}</text>
      </svg>
      <p className="cap">{"Any banned word marks the message as spam"}</p>
    </div>
  )
}
