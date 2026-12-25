// Overview visual for Problem 438: a looping picture of the task.
// Wording and sample data are specific to this problem; the motion is CSS keyframes.
const TASK = "Slide a window that has the same letter counts as the pattern";
const ITEMS = ["cbaebabacd"];
const CSS = "\n.ov438-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:14px 12px;color:var(--text)}\n.ov438-task{margin:0;font-size:.95rem;color:var(--text-dim);text-align:center;max-width:520px}\n.ov438-stage{display:flex;align-items:flex-end;justify-content:center;flex-wrap:wrap;gap:6px;min-height:120px;width:100%;max-width:520px}\n.ov438-row{display:flex;justify-content:center;align-items:center}\n@media (prefers-reduced-motion: reduce){.ov438-wrap *{animation:none!important}}\n\n.ov438-chip{padding:5px 10px;border:1px solid var(--border);border-radius:8px;background:var(--surface2);font-size:.85rem;animation:ov438-pop2 3.6s ease-in-out infinite;animation-delay:var(--d)}\n.ov438-str{position:relative;display:flex;padding:8px 0;font-family:monospace;font-size:1rem}\n.ov438-ch{width:26px;text-align:center}\n.ov438-win{position:absolute;top:0;bottom:0;left:0;width:34px;border:2px solid var(--primary);border-radius:8px;animation:ov438-slide 6s ease-in-out infinite}\n@keyframes ov438-slide{0%{left:0}50%{left:calc(100% - 34px)}100%{left:0}}\n@keyframes ov438-pop2{0%,100%{border-color:var(--border)}15%,35%{border-color:var(--primary);transform:scale(1.06)}}";

export default function OverviewVisual() {

  const words = ITEMS.length > 1;
  return (
    <>
      <style>{CSS}</style>
      <div className="ov438-wrap"><p className="ov438-task">{TASK}</p>
    {words ? (<div className="ov438-stage">{ITEMS.map((w, i) => (<span key={i} className="ov438-chip" style={{ '--d': `${i * 0.5}s` }}>{w}</span>))}</div>)
      : (<div className="ov438-str">{[...ITEMS[0]].map((ch, i) => (<span key={i} className="ov438-ch">{ch}</span>))}<span className="ov438-win" /></div>)}
  </div>
    </>
  );
}
