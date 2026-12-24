// Overview visual for 1661: pair each start with its end per machine and process, take the duration, then average per machine.
const CSS = `.p1661-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:13px}
.p1661-cap{display:grid;text-align:center;color:var(--text-dim);font-size:12px}
.p1661-cap>span{grid-area:1/1;animation:p1661-k1 12s infinite}
.p1661-cap>span:nth-child(2){animation-name:p1661-k2}
.p1661-cap>span:nth-child(3){animation-name:p1661-k3}
.p1661-pair{animation:p1661-k1 12s infinite;stroke:var(--primary);stroke-width:2;fill:none}
.p1661-dur{animation:p1661-k2 12s infinite}
.p1661-avg{animation:p1661-k3 12s infinite}
.p1661-cell{fill:var(--surface2);stroke:var(--border)}
.p1661-hi{fill:var(--primary);fill-opacity:0.25;stroke:var(--primary)}
@keyframes p1661-k1{0%,30%{opacity:1}33%,100%{opacity:0}}
@keyframes p1661-k2{0%,32%{opacity:0}36%,63%{opacity:1}66%,100%{opacity:0}}
@keyframes p1661-k3{0%,64%{opacity:0}68%,100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.p1661-wrap *{animation:none!important}.p1661-cap>span:nth-child(n+2){opacity:0}.p1661-cap>span:first-child{opacity:1}.p1661-dur,.p1661-avg{opacity:1}}`

const rows = [
  ['start', 0, 1, 0.5],
  ['end', 0, 1, 1.5],
  ['start', 0, 2, 0.8],
  ['end', 0, 2, 2.3],
]

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className="p1661-wrap">
        <svg viewBox="0 0 320 170" width="100%" style={{ maxWidth: 380 }} role="img" aria-label="Pair start and end timestamps per machine and process, then average the durations per machine">
          <text x="16" y="16" fontSize="10" fill="var(--text-dim)">machine  process  type   time</text>
          {rows.map(([type, m, p, t], i) => (
            <g key={i}>
              <rect className="p1661-cell" x="16" y={24 + i * 22} width="200" height="18" rx="3" />
              <text x="22" y={37 + i * 22} fontSize="10" fill="var(--text)">{`${m}        ${p}        ${type}   ${t}`}</text>
            </g>
          ))}
          <path className="p1661-pair" d="M 220 40 Q 250 60 220 82" />
          <g className="p1661-dur">
            <text x="240" y="80" fontSize="10" fill="var(--primary)">durations</text>
            <text x="240" y="94" fontSize="10" fill="var(--text)">p1: 1.0</text>
            <text x="240" y="108" fontSize="10" fill="var(--text)">p2: 1.5</text>
          </g>
          <g className="p1661-avg">
            <rect className="p1661-hi" x="16" y="120" width="288" height="26" rx="6" />
            <text x="160" y="137" textAnchor="middle" fontSize="11" fill="var(--text)">machine 0 average = (1.0 + 1.5) / 2 = 1.250</text>
          </g>
          <text x="160" y="164" textAnchor="middle" fontSize="10" fill="var(--text-dim)">round to three decimals, one row per machine</text>
        </svg>
        <div className="p1661-cap">
          <span>Each machine and process has one start row and one end row; match them by those keys</span>
          <span>The duration of a matched pair is end time minus start time</span>
          <span>Average the durations per machine and round to three decimals</span>
        </div>
        <div style={{ color: 'var(--text-dim)', fontSize: 12 }}>Goal: one averaged processing time per machine.</div>
      </div>
    </>
  )
}
