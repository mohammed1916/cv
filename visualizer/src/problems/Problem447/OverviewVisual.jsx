// Overview visual for Problem 447: a looping picture of the task.
// Wording and sample data are specific to this problem; the motion is CSS keyframes.
const TASK = "Count pivot pairs whose distances to two points are equal";
const ITEMS = ["p1-p2", "p1-p3", "p2-p3", "p2-p4"];
const CSS = "\n.ov447-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:14px 12px;color:var(--text)}\n.ov447-task{margin:0;font-size:.95rem;color:var(--text-dim);text-align:center;max-width:520px}\n.ov447-stage{display:flex;align-items:flex-end;justify-content:center;flex-wrap:wrap;gap:6px;min-height:120px;width:100%;max-width:520px}\n.ov447-row{display:flex;justify-content:center;align-items:center}\n@media (prefers-reduced-motion: reduce){.ov447-wrap *{animation:none!important}}\n\n.ov447-edge{stroke:var(--border);stroke-width:2;animation:ov447-edge 4.8s ease-in-out infinite;animation-delay:var(--d)}\n.ov447-vn{fill:var(--surface2);stroke:var(--border);stroke-width:2;animation:ov447-vn 4.8s ease-in-out infinite;animation-delay:var(--d)}\n@keyframes ov447-edge{0%,100%{stroke:var(--border)}20%,50%{stroke:var(--primary)}}\n@keyframes ov447-vn{0%,100%{stroke:var(--border)}20%,50%{stroke:var(--primary)}}";

export default function OverviewVisual() {

  const edges = ITEMS.map(s => s.split('-').slice(0, 2));
  const nodes = [...new Set(edges.flat())].slice(0, 8);
  const pos = nodes.map((_, i) => { const a = (i / nodes.length) * Math.PI * 2 - Math.PI / 2; return { x: 110 + 80 * Math.cos(a), y: 90 + 70 * Math.sin(a) }; });
  return (
    <>
      <style>{CSS}</style>
      <div className="ov447-wrap"><p className="ov447-task">{TASK}</p>
    <svg viewBox="0 0 220 180" width="100%" style={{ maxWidth: 260 }}>
      {edges.map(([u, v], i) => { const a = pos[nodes.indexOf(u)]; const b = pos[nodes.indexOf(v)]; if (!a || !b) return null;
        return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} className="ov447-edge" style={{ '--d': `${i * 0.6}s` }} />; })}
      {nodes.map((n, i) => (<g key={i}><circle cx={pos[i].x} cy={pos[i].y} r="14" className="ov447-vn" style={{ '--d': `${i * 0.4}s` }} />
        <text x={pos[i].x} y={pos[i].y + 4} textAnchor="middle" fontSize="11" fill="var(--text)">{n}</text></g>))}
    </svg></div>
    </>
  );
}
