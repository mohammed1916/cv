// Versioned family: preserves the legacy props, data roles and accessibility contract.
import { motion as adoptedMotion } from "framer-motion";
import { useAdoptedView } from "../adoption.js";
import "../../shared/TrieStateDiagram.css";
export default function TrieStateDiagram({
  nodes,
  activeNode
}) {
  const v2 = useAdoptedView("TrieStateDiagram", true);
  const children = new Map(nodes.map(node => [node.id, []]));
  for (const node of nodes) if (node.parent !== null) children.get(node.parent)?.push(node.id);
  const positions = new Map();
  let leaves = 0;
  let maxDepth = 0;
  function place(id, depth) {
    maxDepth = Math.max(maxDepth, depth);
    const descendants = children.get(id);
    const xs = descendants.map(child => place(child, depth + 1));
    const x = xs.length ? (xs[0] + xs.at(-1)) / 2 : 65 + leaves++ * 125;
    positions.set(id, {
      x,
      y: 40 + depth * 100
    });
    return x;
  }
  if (!nodes.length) return null;
  place(nodes[0].id, 0);
  return <figure {...v2.attributes} className="trie-state">
    <figcaption>Trie state · highlighted node is the current lookup or update</figcaption>
    <div className="trie-state__viewport" tabIndex={0} aria-label="Scrollable trie diagram">
      <svg width={Math.max(260, leaves * 125)} height={100 + maxDepth * 100} role="img" aria-label="Prefix tree with character edges and stored node values">
        {nodes.filter(node => node.parent !== null).map(node => {
          const from = positions.get(node.parent),
            to = positions.get(node.id);
          return <adoptedMotion.line key={`edge-${node.id}`} initial={false} animate={{
            x1: from.x,
            y1: from.y + 22,
            x2: to.x,
            y2: to.y - 22
          }} transition={v2.motion.transition} />;
        })}
        {nodes.map(node => {
          const {
            x,
            y
          } = positions.get(node.id);
          const details = [node.terminal ? `end ${node.terminal}` : '', node.pass !== undefined ? `pass ${node.pass}` : '', node.total !== undefined ? `sum ${node.total}` : ''].filter(Boolean).join(' · ');
          return <g key={node.id} transform={`translate(${x},${y})`} data-active={node.id === activeNode} data-role={node.role} data-end={node.terminal ? 'true' : undefined}>
            <title>{`${node.prefix || 'root'}${details ? `: ${details}` : ''}`}</title>
            <adoptedMotion.rect rx={8} initial={false} animate={{
              x: -49,
              y: -23,
              width: 98,
              height: 46
            }} transition={v2.motion.transition} />
            {node.terminal ? <adoptedMotion.rect className="trie-state__end" rx={5} initial={false} animate={{
              x: -44,
              y: -18,
              width: 88,
              height: 36
            }} transition={v2.motion.transition} /> : null}
            <adoptedMotion.text textAnchor="middle" initial={false} animate={{
              y: 4
            }} transition={v2.motion.transition}>{node.parent === null ? 'root' : node.char}</adoptedMotion.text>
            <adoptedMotion.text className="trie-state__details" textAnchor="middle" initial={false} animate={{
              y: 39
            }} transition={v2.motion.transition}>{details}</adoptedMotion.text>
          </g>;
        })}
      </svg>
    </div>
  </figure>;
}
