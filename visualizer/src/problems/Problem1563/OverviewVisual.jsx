// Overview visual: stones in a row, split points, the discarded side and the score kept. Own stones [2, 3, 4].
const P = 'p1563'
const CSS = `.${P}-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.${P}-svg{width:100%;max-width:400px;height:auto}
.${P}-stack{display:grid;width:100%;max-width:420px;text-align:center}
.${P}-cap{grid-area:1/1;opacity:0;animation:${P}-cap 12s infinite}
.${P}-hl{animation:${P}-hl 12s infinite;opacity:.25}
.${P}-goal{color:var(--primary);font-weight:600;text-align:center}
@keyframes ${P}-hl{0%{opacity:.25}2%,22%{opacity:1}25%,100%{opacity:.25}}
@keyframes ${P}-cap{0%{opacity:0}2%,22%{opacity:1}25%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.${P}-wrap *{animation:none!important}.${P}-hl{opacity:1!important}.${P}-cap{opacity:0}.${P}-cap.${P}-first{opacity:1}}`
const STONES = [2, 3, 4]
const X = i => 60 + i * 80
const STEPS = [
  'Stones 2, 3, 4 in a row. Alice picks a split; Bob throws away the side with the larger sum.',
  'Split after the 2: sides are 2 and 7. Bob throws away 7, Alice scores 2 and can only keep playing the 2 side.',
  'Split after the 3: sides are 5 and 4. Bob throws away 5, Alice scores 4 and keeps the 4 side.',
  'The best score over all splits is 4. Results for each segment are stored so each is computed once.',
]
const at = k => ({ animationDelay: `${3 * k}s` })
export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className={`${P}-wrap`}>
        <svg className={`${P}-svg`} viewBox="0 0 320 130" role="img" aria-label="Stones 2, 3, 4 with split markers and discarded sides">
          {STONES.map((v, i) => (
            <g key={i}>
              <rect x={X(i) - 26} y="30" width="52" height="46" rx="6" fill="var(--surface2)" stroke="var(--border)" />
              <text x={X(i)} y="60" textAnchor="middle" fontSize="16" fill="var(--text)">{v}</text>
            </g>
          ))}
          <line className={`${P}-hl`} style={at(1)} x1="100" y1="18" x2="100" y2="92" stroke="var(--primary)" strokeWidth="3" />
          <line className={`${P}-hl`} style={at(2)} x1="180" y1="18" x2="180" y2="92" stroke="var(--primary)" strokeWidth="3" />
          <text className={`${P}-hl`} style={at(1)} x="60" y="118" textAnchor="middle" fontSize="11" fill="var(--text-dim)">Alice scores 2</text>
          <text className={`${P}-hl`} style={at(2)} x="240" y="118" textAnchor="middle" fontSize="11" fill="var(--text-dim)">Alice scores 4</text>
        </svg>
        <div className={`${P}-stack`}>
          {STEPS.map((s, k) => (
            <div key={k} className={`${P}-cap${k === 0 ? ` ${P}-first` : ''}`} style={at(k)}>{s}</div>
          ))}
        </div>
        <div className={`${P}-goal`}>Goal: the largest score Alice can secure over all split choices.</div>
      </div>
    </>
  )
}
