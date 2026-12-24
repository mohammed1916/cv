// Overview visual for 1667: capitalise the first letter of each name, lowercase the rest, then order the rows by user id.
const CSS = `.p1667-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1667-cap{display:grid;text-align:center;color:var(--text-dim);font-size:12px}
.p1667-cap>span{grid-area:1/1;animation:p1667-k1 12s infinite}
.p1667-cap>span:nth-child(2){animation-name:p1667-k2}
.p1667-cap>span:nth-child(3){animation-name:p1667-k3}
.p1667-r0{animation:p1667-r0 12s infinite}
.p1667-r1{animation:p1667-r1 12s infinite}
.p1667-r2{animation:p1667-r2 12s infinite}
.p1667-head{animation:p1667-k1 12s infinite}
.p1667-fix{animation:p1667-k2 12s infinite}
.p1667-row{fill:var(--surface2);stroke:var(--border)}
.p1667-hi{fill:var(--primary);fill-opacity:0.25;stroke:var(--primary)}
@keyframes p1667-k1{0%,30%{opacity:1}33%,100%{opacity:0}}
@keyframes p1667-k2{0%,32%{opacity:0}36%,63%{opacity:1}66%,100%{opacity:0}}
@keyframes p1667-k3{0%,64%{opacity:0}68%,100%{opacity:1}}
@keyframes p1667-r0{0%,62%{transform:translateY(0)}68%,100%{transform:translateY(68px)}}
@keyframes p1667-r1{0%,62%{transform:translateY(0)}68%,100%{transform:translateY(-34px)}}
@keyframes p1667-r2{0%,62%{transform:translateY(0)}68%,100%{transform:translateY(-34px)}}
@media (prefers-reduced-motion: reduce){.p1667-wrap *{animation:none!important}.p1667-cap>span:nth-child(n+2){opacity:0}.p1667-cap>span:first-child{opacity:1}.p1667-fix{opacity:1}}`

// [id, raw name before fix]
const rows = [[31, 'mARY'], [7, 'jOHN'], [18, 'aNNA']]
const fixed = { 31: 'Mary', 7: 'John', 18: 'Anna' }

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1667-wrap">
        <svg viewBox="0 0 320 170" width="100%" style={{ maxWidth: 380 }} role="img" aria-label="Names are capitalised letter by letter and the rows are sorted by user id">
          <text x="20" y="18" fontSize="10" fill="var(--text-dim)">id</text>
          <text x="70" y="18" fontSize="10" fill="var(--text-dim)">name</text>
          <text x="200" y="18" fontSize="10" fill="var(--text-dim)">fixed</text>
          {rows.map(([id, raw], i) => (
            <g key={id} className={['p1667-r0', 'p1667-r1', 'p1667-r2'][i]}>
              <rect className="p1667-row" x="12" y={26 + i * 34} width="296" height="28" rx="6" />
              <text x="24" y={45 + i * 34} fontSize="12" fill="var(--text)">{id}</text>
              <text x="70" y={45 + i * 34} fontSize="12" fill="var(--text)">{raw}</text>
              <text className="p1667-fix" x="200" y={45 + i * 34} fontSize="12" fill="var(--primary)">{fixed[id]}</text>
            </g>
          ))}
          <text className="p1667-head" x="160" y="142" textAnchor="middle" fontSize="11" fill="var(--primary)">first letter up, the rest down; then sort rows by id ascending</text>
          <text x="160" y="162" textAnchor="middle" fontSize="10" fill="var(--text-dim)">ids 7, 18, 31 appear in that order in the result</text>
        </svg>
        <div className="p1667-cap">
          <span>Keep the first letter as a capital and lowercase every letter after it</span>
          <span>Apply the same rule to every name in the table, one letter at a time</span>
          <span>Sort the finished rows by user id so the smallest id comes first</span>
        </div>
        <div style={{ color: 'var(--text-dim)', fontSize: 12 }}>Goal: fixed names in ascending id order.</div>
      </div>
    </>
  )
}
