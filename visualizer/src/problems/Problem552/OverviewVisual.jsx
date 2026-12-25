// Overview visual for Problem 552: a looping picture of the task.
// Wording and sample data are specific to this problem; the motion is CSS keyframes.
const TASK = "Count attendance strings modulo 1e9+7";
const ITEMS = ["n4"];
const CSS = "\n.ov552-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:14px 12px;color:var(--text)}\n.ov552-task{margin:0;font-size:.95rem;color:var(--text-dim);text-align:center;max-width:520px}\n.ov552-stage{display:flex;align-items:flex-end;justify-content:center;flex-wrap:wrap;gap:6px;min-height:120px;width:100%;max-width:520px}\n.ov552-row{display:flex;justify-content:center;align-items:center}\n@media (prefers-reduced-motion: reduce){.ov552-wrap *{animation:none!important}}\n\n.ov552-cell{min-width:34px;padding:6px 8px;text-align:center;border-radius:6px;border:1px solid var(--border);background:var(--surface2);font-size:.85rem;animation:ov552-fill 4.2s ease-in-out infinite;animation-delay:var(--d)}\n@keyframes ov552-fill{0%{opacity:.2;transform:scale(.9)}20%,80%{opacity:1;transform:none;border-color:var(--primary)}100%{opacity:.2}}";

export default function OverviewVisual() {

  return (
    <>
      <style>{CSS}</style>
      <div className="ov552-wrap"><p className="ov552-task">{TASK}</p>
    <div className="ov552-stage" style={{ gap: 6 }}>
      {ITEMS.map((v, i) => (<span key={i} className="ov552-cell" style={{ '--d': `${i * 0.3}s` }}>{v}</span>))}
    </div></div>
    </>
  );
}
