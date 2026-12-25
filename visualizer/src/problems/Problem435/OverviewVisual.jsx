// Overview visual for Problem 435: a looping picture of the task.
// Wording and sample data are specific to this problem; the motion is CSS keyframes.
const TASK = "Keep the largest set of non-overlapping intervals";
const ITEMS = ["1-3", "2-4", "3-5", "6-8"];
const CSS = "\n.ov435-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:14px 12px;color:var(--text)}\n.ov435-task{margin:0;font-size:.95rem;color:var(--text-dim);text-align:center;max-width:520px}\n.ov435-stage{display:flex;align-items:flex-end;justify-content:center;flex-wrap:wrap;gap:6px;min-height:120px;width:100%;max-width:520px}\n.ov435-row{display:flex;justify-content:center;align-items:center}\n@media (prefers-reduced-motion: reduce){.ov435-wrap *{animation:none!important}}\n\n.ov435-lanes{position:relative;width:100%;max-width:520px;display:flex;flex-direction:column;gap:6px}\n.ov435-lane{position:relative;height:22px}\n.ov435-seg{position:absolute;top:0;height:22px;border-radius:6px;background:color-mix(in srgb,var(--primary) 30%,var(--surface2));border:1px solid var(--primary);font-size:.72rem;display:flex;align-items:center;justify-content:center;overflow:hidden;animation:ov435-seg 4s ease-in-out infinite;animation-delay:var(--d)}\n.ov435-sweep{position:absolute;top:0;bottom:0;width:2px;background:var(--primary);animation:ov435-sweep 4s linear infinite}\n@keyframes ov435-seg{0%,100%{opacity:.5}20%,70%{opacity:1}}\n@keyframes ov435-sweep{from{left:0}to{left:100%}}";

export default function OverviewVisual() {

  const parsed = ITEMS.map(s => { const [a, b] = s.split('-').map(Number); return { a, b: Number.isFinite(b) ? b : a + 1 }; });
  const lo = Math.min(...parsed.map(p => p.a)); const hi = Math.max(...parsed.map(p => p.b));
  const span = Math.max(1, hi - lo);
  return (
    <>
      <style>{CSS}</style>
      <div className="ov435-wrap"><p className="ov435-task">{TASK}</p>
    <div className="ov435-lanes">
      {parsed.map((p, i) => (<div key={i} className="ov435-lane"><div className="ov435-seg" style={{
        left: `${((p.a - lo) / span) * 100}%`, width: `${((p.b - p.a) / span) * 100}%`, '--d': `${i * 0.5}s` }}>{ITEMS[i]}</div></div>))}
      <div className="ov435-sweep" />
    </div></div>
    </>
  );
}
