// Overview visual for Problem 634: a looping picture of the task.
// Wording and sample data are specific to this problem; the motion is CSS keyframes.
const TASK = "Derangement recurrence";
const ITEMS = ["D1", "D2"];
const CSS = "\n.ov634-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:14px 12px;color:var(--text)}\n.ov634-task{margin:0;font-size:.95rem;color:var(--text-dim);text-align:center;max-width:520px}\n.ov634-stage{display:flex;align-items:flex-end;justify-content:center;flex-wrap:wrap;gap:6px;min-height:120px;width:100%;max-width:520px}\n.ov634-row{display:flex;justify-content:center;align-items:center}\n@media (prefers-reduced-motion: reduce){.ov634-wrap *{animation:none!important}}\n\n.ov634-cell{min-width:34px;padding:6px 8px;text-align:center;border-radius:6px;border:1px solid var(--border);background:var(--surface2);font-size:.85rem;animation:ov634-fill 4.2s ease-in-out infinite;animation-delay:var(--d)}\n@keyframes ov634-fill{0%{opacity:.2;transform:scale(.9)}20%,80%{opacity:1;transform:none;border-color:var(--primary)}100%{opacity:.2}}";

export default function OverviewVisual() {

  return (
    <>
      <style>{CSS}</style>
      <div className="ov634-wrap"><p className="ov634-task">{TASK}</p>
    <div className="ov634-stage" style={{ gap: 6 }}>
      {ITEMS.map((v, i) => (<span key={i} className="ov634-cell" style={{ '--d': `${i * 0.3}s` }}>{v}</span>))}
    </div></div>
    </>
  );
}
