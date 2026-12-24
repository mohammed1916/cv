// Overview visual for 1656: values arrive out of order; release the run that starts at the next expected id.
const CSS = `.p1656-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1656-cap{display:grid;text-align:center;color:var(--text-dim);font-size:12px}
.p1656-cap>span{grid-area:1/1;animation:p1656-k1 12s infinite}
.p1656-cap>span:nth-child(2){animation-name:p1656-k2}
.p1656-cap>span:nth-child(3){animation-name:p1656-k3}
.p1656-ptr{animation:p1656-ptr 12s infinite}
.p1656-s3{animation:p1656-k1 12s infinite}
.p1656-s1{animation:p1656-k2 12s infinite}
.p1656-s2{animation:p1656-k3 12s infinite}
.p1656-slot{fill:var(--surface2);stroke:var(--border)}
.p1656-held{fill:var(--primary);fill-opacity:0.25;stroke:var(--primary)}
.p1656-out{fill:var(--primary);fill-opacity:0.6;stroke:var(--primary)}
@keyframes p1656-k1{0%,30%{opacity:1}33%,100%{opacity:0}}
@keyframes p1656-k2{0%,32%{opacity:0}36%,63%{opacity:1}66%,100%{opacity:0}}
@keyframes p1656-k3{0%,64%{opacity:0}68%,100%{opacity:1}}
@keyframes p1656-ptr{0%,32%{transform:translateX(0)}36%,64%{transform:translateX(0)}68%,100%{transform:translateX(168px)}}
@media (prefers-reduced-motion: reduce){.p1656-wrap *{animation:none!important}.p1656-cap>span:nth-child(n+2){opacity:0}.p1656-cap>span:first-child{opacity:1}.p1656-s3{opacity:0}.p1656-s1,.p1656-s2{opacity:1}}`

const sx = i => 16 + i * 56

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1656-wrap">
        <svg viewBox="0 0 310 130" width="100%" style={{ maxWidth: 380 }} role="img" aria-label="An ordered stream holds out-of-order values and releases consecutive runs">
          {[1, 2, 3, 4, 5].map(id => (
            <g key={id}>
              <rect className="p1656-slot" x={sx(id - 1)} y="30" width="46" height="36" rx="6" />
              <text x={sx(id - 1) + 23} y="54" textAnchor="middle" fontSize="11" fill="var(--text-dim)">{id}</text>
            </g>
          ))}
          <g className="p1656-s3">
            <rect className="p1656-held" x={sx(2)} y="30" width="46" height="36" rx="6" />
            <text x={sx(2) + 23} y="80" textAnchor="middle" fontSize="10" fill="var(--text)">3 arrives: held</text>
          </g>
          <g className="p1656-s1">
            <rect className="p1656-out" x={sx(0)} y="30" width="46" height="36" rx="6" />
            <text x={sx(0) + 23} y="80" textAnchor="middle" fontSize="10" fill="var(--text)">1 arrives: release 1</text>
          </g>
          <g className="p1656-s2">
            <rect className="p1656-out" x={sx(1)} y="30" width="46" height="36" rx="6" />
            <rect className="p1656-out" x={sx(2)} y="30" width="46" height="36" rx="6" />
            <text x={sx(1) + 46} y="80" textAnchor="middle" fontSize="10" fill="var(--text)">2 arrives: release 2 and 3</text>
          </g>
          <path className="p1656-ptr" d="M 39 16 L 39 24" stroke="var(--primary)" strokeWidth="2" />
          <text x="155" y="120" textAnchor="middle" fontSize="11" fill="var(--primary)">pointer = next expected id</text>
        </svg>
        <div className="p1656-cap">
          <span>Value 3 arrives early, so it waits in its slot until 1 and 2 show up</span>
          <span>Value 1 arrives and is the next expected id, so it is released right away</span>
          <span>Value 2 arrives; 2 and the waiting 3 form a run and are released together</span>
        </div>
        <div style={{ color: 'var(--text-dim)', fontSize: 12 }}>Goal: each insert returns the longest run starting at the expected id.</div>
      </div>
    </>
  )
}
