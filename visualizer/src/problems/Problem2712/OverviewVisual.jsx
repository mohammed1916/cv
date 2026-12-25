const css = `
.ov2712{display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--text);font-size:13px;padding:8px}
.ov2712 .goal{color:var(--text-dim);font-size:12px}
.ov2712 .stack{display:grid;justify-items:center}
.ov2712 .stack>div{grid-area:1/1;text-align:center;color:var(--text-dim);font-size:12px}
.ov2712 .str{display:flex;gap:4px;font-family:monospace;font-size:15px}
.ov2712 .c{width:24px;height:26px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
.ov2712 .bd{width:2px;background:var(--primary);align-self:stretch;margin:0 1px;animation:ov2712-bd 9s infinite;opacity:.3}
.ov2712 .cost{font-size:12px;color:var(--primary);font-weight:600;opacity:0;animation:ov2712-cost 9s infinite}
.ov2712 .s1{animation:ov2712-s1 9s infinite}
.ov2712 .s2{animation:ov2712-s2 9s infinite}
.ov2712 .s3{animation:ov2712-s3 9s infinite}
@keyframes ov2712-s1{0%,28%{opacity:1}33%,100%{opacity:0}}
@keyframes ov2712-s2{0%,30%{opacity:0}34%,61%{opacity:1}66%,100%{opacity:0}}
@keyframes ov2712-s3{0%,64%{opacity:0}68%,96%{opacity:1}100%{opacity:0}}
@keyframes ov2712-bd{0%,30%{opacity:.3}40%,100%{opacity:1}}
@keyframes ov2712-cost{0%,60%{opacity:0}70%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.ov2712 *{animation:none!important}.ov2712 .s2,.ov2712 .s3{display:none}.ov2712 .cost{opacity:1}.ov2712 .bd{opacity:1}}
`

export default function OverviewVisual() {
  return (
    <div className="ov2712" role="img" aria-label="Each boundary between unequal neighbours is crossed by a prefix or suffix flip">
      <style>{css}</style>
      <div className="stack">
        <div className="s1">Find every boundary where two neighbours differ</div>
        <div className="s2">Each such boundary needs one flip, priced by the cheaper side</div>
        <div className="s3">Flipping the prefix costs the left side's price; the suffix costs the right's</div>
      </div>
      <div className="str"><span className="c">0</span><span className="c">0</span><span className="bd" /><span className="c">1</span><span className="c">1</span><span className="bd" /><span className="c">0</span></div>
      <div className="cost">two boundaries, each paid once</div>
      <div className="goal">Goal: the minimum cost to make all characters equal</div>
    </div>
  )
}
