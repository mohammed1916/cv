// Versioned family: preserves the legacy props, data roles and accessibility contract.
import { motion as adoptedMotion } from "framer-motion";
import { useAdoptedView } from "../adoption.js";
// Draws a binary tree stored in level order: the children of slot i are 2i+1 and 2i+2,
// and null marks a missing node. Shared by the BST visualisers. Levels below MAX_LEVELS
// are not drawn; the caption says so, while the trace still covers every node.
export const MAX_LEVELS = 6;

// markFor(index) returns extra class names for that slot, for example 'htv-node--current'.
export default function HeapTreeView({
  values,
  markFor
}) {
  const v2 = useAdoptedView("HeapTreeView", true);
  const deepest = Math.floor(Math.log2(values.length));
  const levels = Math.min(deepest + 1, MAX_LEVELS);
  const columns = 2 ** (levels - 1);
  const truncated = deepest + 1 > MAX_LEVELS;
  const cells = [];
  for (let level = 0; level < levels; level++) {
    const width = columns / 2 ** level;
    for (let position = 0; position < 2 ** level; position++) {
      const index = 2 ** level - 1 + position;
      if (index >= values.length || values[index] === null) continue;
      const extra = markFor ? markFor(index) : '';
      cells.push(<adoptedMotion.div {...v2.attributes} key={index} className={`htv-node ${extra}`.trim()} data-index={index} style={{
        gridRow: level + 1,
        gridColumn: `${position * width + 1} / span ${width}`
      }} initial={false} layout={v2.motion.enabled ? "position" : false} transition={v2.motion.transition}>
          {values[index]}
        </adoptedMotion.div>);
    }
  }
  return <figure {...v2.attributes} className="htv" aria-label="Binary search tree drawn by level">
    <div className="htv-grid" style={{
      gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`
    }}>{cells}</div>
    {truncated && <p className="htv-note">Visual limit: levels below {MAX_LEVELS} are not drawn. The trace still uses every node.</p>}
    <style>{`
      .htv{margin:0}
      .htv-grid{display:grid;row-gap:6px;column-gap:4px;align-items:center;justify-items:center}
      .htv-node{min-width:34px;padding:4px 6px;border:1px solid var(--border,#cbd5e1);border-radius:999px;font-size:12px;font-weight:600;text-align:center;background:var(--surface,#fff);color:var(--text,#111827)}
      .htv-node--path{background:#e0f2fe;border-color:#7dd3fc}
      .htv-node--visited{background:#ede9fe;border-color:#c4b5fd}
      .htv-node--chosen{background:#dcfce7;border-color:#22c55e;color:#166534}
      .htv-node--best{background:#dcfce7;border-color:#16a34a;color:#166534}
      .htv-node--current{outline:3px solid #f59e0b;outline-offset:1px}
      .htv-note{margin:6px 0 0;font-size:12px;color:var(--text-muted,#6b7280)}
    `}</style>
  </figure>;
}
