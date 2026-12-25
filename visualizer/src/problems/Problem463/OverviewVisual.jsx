// Overview visual for Problem 463: a looping picture of the task.
// Wording and sample data are specific to this problem; the motion is CSS keyframes.
const TASK = "Count edges where land meets water or the border";
const ITEMS = [".#.", "##.", "..#"];
const CSS = "\n.ov463-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:14px 12px;color:var(--text)}\n.ov463-task{margin:0;font-size:.95rem;color:var(--text-dim);text-align:center;max-width:520px}\n.ov463-stage{display:flex;align-items:flex-end;justify-content:center;flex-wrap:wrap;gap:6px;min-height:120px;width:100%;max-width:520px}\n.ov463-row{display:flex;justify-content:center;align-items:center}\n@media (prefers-reduced-motion: reduce){.ov463-wrap *{animation:none!important}}\n\n.ov463-cell{width:28px;height:28px;display:inline-flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:5px;background:var(--surface2);font-size:.8rem;animation:ov463-lit 3.6s ease-in-out infinite;animation-delay:var(--d)}\n@keyframes ov463-lit{0%,100%{background:var(--surface2)}20%,40%{background:color-mix(in srgb,var(--primary) 32%,var(--surface2))}}";

export default function OverviewVisual() {

  return (
    <>
      <style>{CSS}</style>
      <div className="ov463-wrap"><p className="ov463-task">{TASK}</p>
    <div className="ov463-stage" style={{ flexDirection: 'column', alignItems: 'center', gap: 4 }}>
      {ITEMS.map((row, r) => (<div key={r} style={{ display: 'flex', gap: 4 }}>{[...row].map((ch, c) => (
        <span key={c} className="ov463-cell" style={{ '--d': `${(r * row.length + c) * 0.15}s` }}>{ch}</span>))}</div>))}
    </div></div>
    </>
  );
}
