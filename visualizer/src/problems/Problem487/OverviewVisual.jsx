// Overview visual for Problem 487: a looping picture of the task.
// Wording and sample data are specific to this problem; the motion is CSS keyframes.
const TASK = "Keep a window with at most one zero";
const ITEMS = ["1", "0", "1", "1", "0", "1"];
const CSS = "\n.ov487-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:14px 12px;color:var(--text)}\n.ov487-task{margin:0;font-size:.95rem;color:var(--text-dim);text-align:center;max-width:520px}\n.ov487-stage{display:flex;align-items:flex-end;justify-content:center;flex-wrap:wrap;gap:6px;min-height:120px;width:100%;max-width:520px}\n.ov487-row{display:flex;justify-content:center;align-items:center}\n@media (prefers-reduced-motion: reduce){.ov487-wrap *{animation:none!important}}\n\n.ov487-bit{width:26px;height:26px;display:inline-flex;align-items:center;justify-content:center;border-radius:6px;font-family:monospace;background:var(--surface2);border:1px solid var(--border);animation:ov487-bit 3.4s ease-in-out infinite;animation-delay:var(--d)}\n@keyframes ov487-bit{0%,100%{background:var(--surface2)}25%,55%{background:color-mix(in srgb,var(--primary) 35%,var(--surface2));color:var(--text)}}";

export default function OverviewVisual() {

  return (
    <>
      <style>{CSS}</style>
      <div className="ov487-wrap"><p className="ov487-task">{TASK}</p>
    <div className="ov487-stage" style={{ flexDirection: 'column', alignItems: 'center', gap: 6 }}>
      {ITEMS.map((s, r) => (<div key={r} className="ov487-row" style={{ gap: 4 }}>{[...s].map((ch, c) => (
        <span key={c} className="ov487-bit" style={{ '--d': `${(r * 3 + c) * 0.25}s` }}>{ch}</span>))}</div>))}
    </div></div>
    </>
  );
}
