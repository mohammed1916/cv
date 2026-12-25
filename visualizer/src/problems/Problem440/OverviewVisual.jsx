import React from 'react';

// Overview visual for Problem 440: a looping picture of the task.
// Wording and sample data are specific to this problem; the motion is CSS keyframes.
const TASK = "Walk a prefix tree to find the k-th number in string order";
const ITEMS = ["1", "10", "11", "12", "2"];
const CSS = "\n.ov440-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:14px 12px;color:var(--text)}\n.ov440-task{margin:0;font-size:.95rem;color:var(--text-dim);text-align:center;max-width:520px}\n.ov440-stage{display:flex;align-items:flex-end;justify-content:center;flex-wrap:wrap;gap:6px;min-height:120px;width:100%;max-width:520px}\n.ov440-row{display:flex;justify-content:center;align-items:center}\n@media (prefers-reduced-motion: reduce){.ov440-wrap *{animation:none!important}}\n\n.ov440-node{padding:6px 10px;border:1px solid var(--border);border-radius:8px;background:var(--surface2);font-size:.85rem;animation:ov440-node 4s ease-in-out infinite;animation-delay:var(--d)}\n.ov440-arrow{color:var(--text-dim);animation:ov440-arrow 4s ease-in-out infinite;animation-delay:var(--d)}\n@keyframes ov440-node{0%,100%{border-color:var(--border)}15%,35%{border-color:var(--primary)}}\n@keyframes ov440-arrow{0%,100%{opacity:.35}15%,35%{opacity:1;color:var(--primary)}}";

export default function OverviewVisual() {

  return (
    <>
      <style>{CSS}</style>
      <div className="ov440-wrap"><p className="ov440-task">{TASK}</p>
    <div className="ov440-stage" style={{ alignItems: 'center' }}>
      {ITEMS.map((v, i) => (<React.Fragment key={i}>
        <span className="ov440-node" style={{ '--d': `${i * 0.4}s` }}>{v}</span>
        {i < ITEMS.length - 1 && <span className="ov440-arrow" style={{ '--d': `${i * 0.4}s` }}>&rarr;</span>}
      </React.Fragment>))}
    </div></div>
    </>
  );
}
