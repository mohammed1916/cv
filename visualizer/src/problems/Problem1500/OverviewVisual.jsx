// Overview visual for 1500: smallest free id on join, freed on leave, reused by the next join.
const CSS = `.p1500-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1500-cap{position:relative;width:100%;min-height:22px;text-align:center}
.p1500-cap span{position:absolute;left:0;right:0;top:0;opacity:0}
.p1500-goal{color:var(--text-dim);font-size:12px;text-align:center}
.p1500-a{opacity:1;animation:p1500-ka 9s infinite}
.p1500-b{opacity:0;animation:p1500-kb 9s infinite}
.p1500-c{opacity:0;animation:p1500-kc 9s infinite}
.p1500-u1{animation:p1500-u1 9s infinite}
.p1500-u2{opacity:0;animation:p1500-u2 9s infinite}
.p1500-u3{opacity:0;animation:p1500-kc 9s infinite}
@keyframes p1500-u1{0%,30%{opacity:1}34%,64%{opacity:0}68%,100%{opacity:0}}
@keyframes p1500-u2{0%,32%{opacity:0}36%,100%{opacity:1}}
@keyframes p1500-ka{0%,30%{opacity:1}34%,100%{opacity:0}}
@keyframes p1500-kb{0%,32%{opacity:0}36%,64%{opacity:1}68%,100%{opacity:0}}
@keyframes p1500-kc{0%,66%{opacity:0}70%,98%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.p1500-wrap *{animation:none!important}.p1500-b,.p1500-c,.p1500-u2,.p1500-u3{opacity:0!important}}`

export default function OverviewVisual() {
  const slot = i => 20 + i * 76
  return (
    <>
      <style>{CSS}</style>
      <div className="p1500-wrap">
        <svg viewBox="0 0 330 110" width="100%" style={{ maxWidth: 340 }} role="img" aria-label="Chunk id slots 1 to 4 with users joining and leaving">
          {[1, 2, 3, 4].map(id => (
            <g key={id}>
              <rect x={slot(id - 1)} y="20" width="60" height="44" rx="8" fill="var(--surface2)" stroke="var(--border)" />
              <text x={slot(id - 1) + 30} y="14" textAnchor="middle" fill="var(--text-dim)" fontSize="11">id {id}</text>
            </g>
          ))}
          <g className="p1500-u1"><rect x={slot(0)} y="20" width="60" height="44" rx="8" fill="var(--primary)" /><text x={slot(0) + 30} y="46" textAnchor="middle" fill="#fff" fontSize="12">user A</text></g>
          <g className="p1500-u2"><rect x={slot(1)} y="20" width="60" height="44" rx="8" fill="var(--primary)" /><text x={slot(1) + 30} y="46" textAnchor="middle" fill="#fff" fontSize="12">user B</text></g>
          <g className="p1500-u3"><rect x={slot(0)} y="20" width="60" height="44" rx="8" fill="var(--primary)" /><text x={slot(0) + 30} y="46" textAnchor="middle" fill="#fff" fontSize="12">user C</text></g>
          <text x="20" y="92" fill="var(--text-dim)" fontSize="11">Join takes the smallest free id. Leave frees the id for later joins.</text>
        </svg>
        <div className="p1500-cap">
          <span className="p1500-a">Join: user A gets the smallest free id, 1</span>
          <span className="p1500-b">Join: user B gets id 2. Then user A leaves, which frees id 1</span>
          <span className="p1500-c">A new join takes the freed id 1 again, the smallest free id</span>
        </div>
        <div className="p1500-goal">Goal: answer chunk requests by listing every user who currently holds that chunk.</div>
      </div>
    </>
  )
}
