// Versioned family: preserves the legacy props, data roles and accessibility contract.
import { motion as adoptedMotion } from "framer-motion";
import { useAdoptedView } from "../adoption.js";
import SvgViewport from "../../shared/SvgViewport";
import { layoutTree } from "../../shared/treeLayout";
import "../../shared/BinaryTreeLane.css";

/**
 * Binary tree drawn as an SVG. Pass `root` as { id, value, left, right } with
 * stable ids; `roles` maps an id to 'active' | 'visited' | 'match' | 'pruned'.
 * `tags` maps an id to short labels such as 'max', 'left', or 'depth 3'.
 */
export default function BinaryTreeLane({
  title = 'Binary tree',
  root = null,
  roles = {},
  tags = {},
  note
}) {
  const v2 = useAdoptedView("BinaryTreeLane", true);
  const layout = layoutTree(root);
  const r = layout.radius;
  return <section {...v2.attributes} className="binary-tree-lane" aria-label={title}>
    <header><strong>{title}</strong>{note && <span>{note}</span>}</header>
    {!root ? <em>empty tree</em> : <SvgViewport width={layout.width} height={layout.height}>
      {layout.edges.map(edge => {
        const from = layout.positions.get(edge.from),
          to = layout.positions.get(edge.to);
        return <adoptedMotion.line key={`${edge.from}-${edge.to}`} className="binary-tree-lane__edge" initial={false} animate={{
          x1: from.x,
          y1: from.y,
          x2: to.x,
          y2: to.y
        }} transition={v2.motion.transition} />;
      })}
      {[...layout.positions.entries()].map(([id, pos]) => {
        const role = roles[id] || '';
        return <g key={id} className={`binary-tree-lane__node ${role ? 'is-' + role : ''}`} data-role={role || undefined}>
          <adoptedMotion.circle initial={false} animate={{
            cx: pos.x,
            cy: pos.y,
            r: r
          }} transition={v2.motion.transition} />
          <adoptedMotion.text textAnchor="middle" initial={false} animate={{
            x: pos.x,
            y: pos.y + 4
          }} transition={v2.motion.transition}>{String(pos.node.value)}</adoptedMotion.text>
          {tags[id] && <adoptedMotion.text textAnchor="middle" className="binary-tree-lane__tag" initial={false} animate={{
            x: pos.x,
            y: pos.y - r - 4
          }} transition={v2.motion.transition}>{tags[id]}</adoptedMotion.text>}
        </g>;
      })}
    </SvgViewport>}
  </section>;
}
