import React from 'react';

// Overview visual for Problem 496: a looping picture of the task.
// Wording and sample data are specific to this problem; the motion is CSS keyframes.
const TASK = "Find the next greater value with a stack";
const ITEMS = ["2", "1", "2", "4", "3"];
const CSS = "\n.ov496-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:14px 12px;color:var(--text)}\n.ov496-task{margin:0;font-size:.95rem;color:var(--text-dim);text-align:center;max-width:520px}\n.ov496-stage{display:flex;align-items:flex-end;justify-content:center;flex-wrap:wrap;gap:6px;min-height:120px;width:100%;max-width:520px}\n.ov496-row{display:flex;justify-content:center;align-items:center}\n@media (prefers-reduced-motion: reduce){.ov496-wrap *{animation:none!important}}\n\n.ov496-node{padding:6px 10px;border:1px solid var(--border);border-radius:8px;background:var(--surface2);font-size:.85rem;animation:ov496-node 4s ease-in-out infinite;animation-delay:var(--d)}\n.ov496-arrow{color:var(--text-dim);animation:ov496-arrow 4s ease-in-out infinite;animation-delay:var(--d)}\n@keyframes ov496-node{0%,100%{border-color:var(--border)}15%,35%{border-color:var(--primary)}}\n@keyframes ov496-arrow{0%,100%{opacity:.35}15%,35%{opacity:1;color:var(--primary)}}";

export default function OverviewVisual() {

  return (
    <>
      <style>{CSS}</style>
      <div className="ov496-wrap"><p className="ov496-task">{TASK}</p>
    <div className="ov496-stage" style={{ alignItems: 'center' }}>
      {ITEMS.map((v, i) => (<React.Fragment key={i}>
        <span className="ov496-node" style={{ '--d': `${i * 0.4}s` }}>{v}</span>
        {i < ITEMS.length - 1 && <span className="ov496-arrow" style={{ '--d': `${i * 0.4}s` }}>&rarr;</span>}
      </React.Fragment>))}
    </div></div>
    </>
  );
}
