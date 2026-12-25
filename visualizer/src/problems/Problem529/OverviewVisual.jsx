// Overview visual for Problem 529: a looping picture of the task.
// Wording and sample data are specific to this problem; the motion is CSS keyframes.
const TASK = "Reveal the board, spreading through empty cells";
const ITEMS = ["..1", ".#.", ".."];
const CSS = "\n.ov529-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:14px 12px;color:var(--text)}\n.ov529-task{margin:0;font-size:.95rem;color:var(--text-dim);text-align:center;max-width:520px}\n.ov529-stage{display:flex;align-items:flex-end;justify-content:center;flex-wrap:wrap;gap:6px;min-height:120px;width:100%;max-width:520px}\n.ov529-row{display:flex;justify-content:center;align-items:center}\n@media (prefers-reduced-motion: reduce){.ov529-wrap *{animation:none!important}}\n\n.ov529-cell{width:28px;height:28px;display:inline-flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:5px;background:var(--surface2);font-size:.8rem;animation:ov529-lit 3.6s ease-in-out infinite;animation-delay:var(--d)}\n@keyframes ov529-lit{0%,100%{background:var(--surface2)}20%,40%{background:color-mix(in srgb,var(--primary) 32%,var(--surface2))}}";

export default function OverviewVisual() {

  return (
    <>
      <style>{CSS}</style>
      <div className="ov529-wrap"><p className="ov529-task">{TASK}</p>
    <div className="ov529-stage" style={{ flexDirection: 'column', alignItems: 'center', gap: 4 }}>
      {ITEMS.map((row, r) => (<div key={r} style={{ display: 'flex', gap: 4 }}>{[...row].map((ch, c) => (
        <span key={c} className="ov529-cell" style={{ '--d': `${(r * row.length + c) * 0.15}s` }}>{ch}</span>))}</div>))}
    </div></div>
    </>
  );
}
