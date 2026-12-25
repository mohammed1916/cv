import React from 'react';

// Overview visual for Problem 535: a looping picture of the task.
// Wording and sample data are specific to this problem; the motion is CSS keyframes.
const TASK = "Map a long URL to a short key and back";
const ITEMS = ["long", "short"];
const CSS = "\n.ov535-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:14px 12px;color:var(--text)}\n.ov535-task{margin:0;font-size:.95rem;color:var(--text-dim);text-align:center;max-width:520px}\n.ov535-stage{display:flex;align-items:flex-end;justify-content:center;flex-wrap:wrap;gap:6px;min-height:120px;width:100%;max-width:520px}\n.ov535-row{display:flex;justify-content:center;align-items:center}\n@media (prefers-reduced-motion: reduce){.ov535-wrap *{animation:none!important}}\n\n.ov535-node{padding:6px 10px;border:1px solid var(--border);border-radius:8px;background:var(--surface2);font-size:.85rem;animation:ov535-node 4s ease-in-out infinite;animation-delay:var(--d)}\n.ov535-arrow{color:var(--text-dim);animation:ov535-arrow 4s ease-in-out infinite;animation-delay:var(--d)}\n@keyframes ov535-node{0%,100%{border-color:var(--border)}15%,35%{border-color:var(--primary)}}\n@keyframes ov535-arrow{0%,100%{opacity:.35}15%,35%{opacity:1;color:var(--primary)}}";

export default function OverviewVisual() {

  return (
    <>
      <style>{CSS}</style>
      <div className="ov535-wrap"><p className="ov535-task">{TASK}</p>
    <div className="ov535-stage" style={{ alignItems: 'center' }}>
      {ITEMS.map((v, i) => (<React.Fragment key={i}>
        <span className="ov535-node" style={{ '--d': `${i * 0.4}s` }}>{v}</span>
        {i < ITEMS.length - 1 && <span className="ov535-arrow" style={{ '--d': `${i * 0.4}s` }}>&rarr;</span>}
      </React.Fragment>))}
    </div></div>
    </>
  );
}
