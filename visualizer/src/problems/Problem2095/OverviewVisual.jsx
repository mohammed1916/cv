import React from 'react';

const CHIPS = [{"t": "1", "hot": false}, {"t": "3", "hot": false}, {"t": "4", "hot": false}, {"t": "7", "hot": true}, {"t": "1", "hot": false}, {"t": "2", "hot": false}, {"t": "6", "hot": false}];
const OP = "Unlink the node at index floor(n/2)";
const OUT = "List without middle";
const CSS = `.ovq{font-family:inherit;color:var(--text);padding:16px;display:flex;flex-direction:column;gap:12px;align-items:stretch}
.ovq-label{font-size:12px;color:var(--text-dim);text-transform:uppercase;letter-spacing:.06em}
.ovq-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.ovq-chip{display:inline-block;min-width:36px;padding:6px 10px;border:1px solid var(--border);border-radius:8px;background:var(--surface2);font-variant-numeric:tabular-nums;text-align:center}
.ovq-chip.hot{border-color:var(--primary);color:var(--primary)}
.ovq-arrow{color:var(--text-dim);animation:ovq-flow 2.4s ease-in-out infinite}
.ovq-scan .ovq-chip{animation:ovq-scan 3.2s ease-in-out infinite;animation-delay:calc(var(--i) * .45s)}
.ovq-pick .ovq-chip:not(.hot){opacity:.45}
.ovq-pick .ovq-chip.hot{animation:ovq-pop 2s ease-in-out infinite}
.ovq-graph .ovq-chip{animation:ovq-pop 3s ease-in-out infinite;animation-delay:calc(var(--i) * .5s)}
.ovq-op{font-size:14px;color:var(--text)}
.ovq-bar{height:4px;border-radius:2px;background:var(--primary);width:0;animation:ovq-grow 3s ease-in-out infinite}
.ovq-out{font-weight:600;color:var(--primary)}
@keyframes ovq-scan{0%,100%{background:var(--surface2)}40%{background:color-mix(in srgb,var(--primary) 30%,transparent)}}
@keyframes ovq-pop{0%,100%{transform:scale(1)}50%{transform:scale(1.12)}}
@keyframes ovq-flow{0%,100%{opacity:.35}50%{opacity:1}}
@keyframes ovq-grow{0%{width:0}100%{width:100%}}
@media (prefers-reduced-motion: reduce){.ovq *{animation:none!important}}`;

// Overview picture for Problem2095: the input shape, the repeated operation and the target form.
export default function OverviewVisual() {
  const graph = false;
  return (
    <div className="ovq ovq-pick">
      <style>{CSS}</style>
      <div className="ovq-label">Input</div>
      <div className="ovq-row">
        {CHIPS.map((c, i) => (
          <React.Fragment key={i}>
            {graph && i > 0 ? <span className="ovq-arrow">{'\u2192'}</span> : null}
            <span className={`ovq-chip${c.hot ? ' hot' : ''}`} style={{ '--i': i }}>{c.t}</span>
          </React.Fragment>
        ))}
      </div>
      <div className="ovq-bar" />
      <div className="ovq-op">{OP}</div>
      <div className="ovq-out">{'\u2192 ' + OUT}</div>
    </div>
  );
}
