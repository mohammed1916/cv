// Overview visual for Problem 494: a looping picture of the task.
// Wording and sample data are specific to this problem; the motion is CSS keyframes.
const TASK = "Give each value a sign and count the ways to reach the target";
const ITEMS = ["1", "1", "1", "1", "1"];
const CSS = "\n.ov494-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:14px 12px;color:var(--text)}\n.ov494-task{margin:0;font-size:.95rem;color:var(--text-dim);text-align:center;max-width:520px}\n.ov494-stage{display:flex;align-items:flex-end;justify-content:center;flex-wrap:wrap;gap:6px;min-height:120px;width:100%;max-width:520px}\n.ov494-row{display:flex;justify-content:center;align-items:center}\n@media (prefers-reduced-motion: reduce){.ov494-wrap *{animation:none!important}}\n\n.ov494-col{width:26px;background:var(--primary);border-radius:5px 5px 0 0;opacity:.35;position:relative;animation:ov494-hi 3.2s ease-in-out infinite;animation-delay:var(--d)}\n.ov494-val{position:absolute;bottom:-20px;left:50%;transform:translateX(-50%);font-size:.72rem;color:var(--text-dim);white-space:nowrap}\n@keyframes ov494-hi{0%,100%{opacity:.35}15%,35%{opacity:1}55%{opacity:.35}}";

export default function OverviewVisual() {

  const nums = ITEMS.map(s => (Number.isFinite(Number(s)) ? Number(s) : s.length));
  const max = Math.max(1, ...nums.map(v => Math.abs(v)));
  return (
    <>
      <style>{CSS}</style>
      <div className="ov494-wrap"><p className="ov494-task">{TASK}</p>
    <div className="ov494-stage" style={{ alignItems: 'flex-end', height: 140, paddingBottom: 22 }}>
      {nums.map((v, i) => (<div key={i} className="ov494-col" style={{ '--d': `${i * 0.2}s`, height: `${10 + (Math.abs(v) / max) * 100}px` }}>
        <span className="ov494-val">{ITEMS[i]}</span></div>))}
    </div></div>
    </>
  );
}
