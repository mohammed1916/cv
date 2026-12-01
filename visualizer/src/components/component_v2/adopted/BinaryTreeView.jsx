// Versioned family: preserves the legacy props, data roles and accessibility contract.
import { motion as adoptedMotion } from "framer-motion";
import { useAdoptedView } from "../adoption.js";
import { layoutTree } from "../../shared/binaryTree.js";

// Draws a binary tree from a nested root (see binaryTree.js). `states` maps a node path to a
// state name used for styling; `labels` maps a node path to a short caption under the node.
// Visual limit: trees over 63 nodes are not drawn; the trace itself still runs.
export default function BinaryTreeView({
  root,
  states = {},
  labels = {},
  label = 'Binary tree'
}) {
  const v2 = useAdoptedView("BinaryTreeView", true);
  const {
    nodes,
    edges,
    maxDepth
  } = layoutTree(root);
  if (nodes.length === 0) return <p {...v2.attributes} className="binary-tree-note">Empty tree: no nodes.</p>;
  if (nodes.length > 63) return <p {...v2.attributes} className="binary-tree-note">Too many nodes to draw here (visual limit 63). The trace still runs.</p>;
  const width = 320;
  const levelGap = 60;
  const top = 24;
  const height = top + maxDepth * levelGap + 48;
  const px = x => 22 + x * (width - 44);
  const py = y => top + y * levelGap;
  const byPath = new Map(nodes.map(node => [node.path, node]));
  return <svg {...v2.attributes} className="binary-tree" viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label}>
      {edges.map(edge => {
      const from = byPath.get(edge.from);
      const to = byPath.get(edge.to);
      return <adoptedMotion.line key={edge.to} className="binary-tree__edge" initial={false} animate={{
        x1: px(from.x),
        y1: py(from.y),
        x2: px(to.x),
        y2: py(to.y)
      }} transition={v2.motion.transition} />;
    })}
      {nodes.map(node => <g key={node.path || 'root'} className={`binary-tree__node binary-tree__node--${states[node.path] ?? 'idle'}`}>
          <adoptedMotion.circle initial={false} animate={{
        cx: px(node.x),
        cy: py(node.y),
        r: 17
      }} transition={v2.motion.transition} />
          <adoptedMotion.text textAnchor="middle" dominantBaseline="central" initial={false} animate={{
        x: px(node.x),
        y: py(node.y)
      }} transition={v2.motion.transition}>{node.value}</adoptedMotion.text>
          {labels[node.path] && <adoptedMotion.text textAnchor="middle" className="binary-tree__caption" initial={false} animate={{
        x: px(node.x),
        y: py(node.y) + 32
      }} transition={v2.motion.transition}>{labels[node.path]}</adoptedMotion.text>}
        </g>)}
      <style>{`
        .binary-tree{width:100%;max-width:360px;height:auto;display:block;margin:0 auto}
        .binary-tree__edge{stroke:var(--border,#9ca3af);stroke-width:1.5}
        .binary-tree__node circle{fill:var(--surface,#fff);stroke:var(--border,#9ca3af);stroke-width:1.5}
        .binary-tree__node text{font-size:12px;font-weight:700;fill:var(--text,#111827)}
        .binary-tree__caption{font-size:10px!important;font-weight:600!important;fill:var(--text-muted,#6b7280)!important}
        .binary-tree__node--done circle{fill:#dbeafe;stroke:#2563eb}
        .binary-tree__node--built circle{fill:#dcfce7;stroke:#16a34a}
        .binary-tree__node--current circle{fill:#fde68a;stroke:#b45309;stroke-width:3}
        .binary-tree__node--extend circle{fill:#bbf7d0;stroke:#15803d;stroke-width:3}
        .binary-tree__node--restart circle{fill:#fecaca;stroke:#b91c1c;stroke-width:3}
        .binary-tree-note{font-size:12px;color:var(--text-muted,#6b7280);margin:0}
      `}</style>
    </svg>;
}
