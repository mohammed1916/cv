import { AnimatePresence, motion } from 'framer-motion'
import { useVisualMotion } from './useVisualMotion.js'
import { useId } from 'react'
import { useVisualSettings } from './context.js'
// Positions and degree semantics belong to the algorithm adapter, never inferred here.
export function Graph({ nodes, edges, label = 'Graph', renderNode, renderEdge, children }) {
  const { settings } = useVisualSettings(); const marker = useId().replaceAll(':', '');
  const policy=useVisualMotion();
  if (nodes.length > 80 || edges.length > 160) return <section aria-label={label}><p>This graph has {nodes.length} nodes and {edges.length} edges. Select a smaller neighborhood or supply an explicit cluster view to keep connections readable.</p>{children}</section>;
  const byId = new Map(nodes.map(node => [node.id, node]));
  return <section aria-label={label}><svg viewBox="-30 -30 660 460" role="img" aria-label={label} className="viz2-graph"><defs><marker id={marker} viewBox="0 0 10 10" refX="10" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor" /></marker></defs>
    <AnimatePresence initial={false}>{edges.map(edge => { const a = byId.get(edge.from), b = byId.get(edge.to); if (!a || !b) return null;
      const distance = Math.hypot(b.x-a.x,b.y-a.y) || 1;
      const endX = b.x - (b.x-a.x)/distance*23, endY = b.y - (b.y-a.y)/distance*23;
      const path = edge.from === edge.to ? `M ${a.x-14} ${a.y-14} C ${a.x-60} ${a.y-80}, ${a.x+60} ${a.y-80}, ${a.x+14} ${a.y-14}`
        : edge.curved ? `M ${a.x} ${a.y} Q ${(a.x+b.x)/2} ${Math.min(a.y,b.y)-55} ${endX} ${endY}` : `M ${a.x} ${a.y} L ${endX} ${endY}`;
      return <motion.g key={edge.id} initial={policy.enabled?{opacity:0}:false} animate={{opacity:1}} exit={{opacity:0}} transition={policy.fade} data-edge-id={edge.id}>{renderEdge ? renderEdge(edge, a, b) : <motion.path initial={false} animate={{d:path}} transition={policy.transition} fill="none" stroke={edge.active ? 'var(--primary, #8b5cf6)' : 'currentColor'} strokeDasharray={edge.dashed ? '6 4' : undefined} strokeWidth={edge.active ? 4 : 1} markerEnd={edge.directed ? `url(#${marker})` : undefined} />}{settings.weights && edge.weight != null && <motion.text initial={false} animate={{x:(a.x+b.x)/2,y:(a.y+b.y)/2-8}} transition={policy.transition}>{edge.weight}</motion.text>}</motion.g>
    })}</AnimatePresence><AnimatePresence initial={false}>{nodes.map(node => <motion.g key={node.id} data-node-id={node.id} initial={policy.enabled?{opacity:0,scale:.85,x:node.x,y:node.y}:false} animate={{x:node.x,y:node.y,opacity:1,scale:1}} exit={{opacity:0,scale:policy.enabled ? 0.85 : 1}} transition={policy.transition}>{renderNode ? renderNode(node) : <circle r="20" fill={node.active && settings.overlays ? "var(--surface2, #ede9fe)" : "var(--surface, white)"} stroke="currentColor" />}{settings.labels && <text textAnchor="middle" y="4">{node.label ?? node.id}</text>}{settings.overlays && node.tags?.length>0 && <text textAnchor="middle" y="-28">{node.tags.join(', ')}</text>}{settings.degrees && node.degree != null && <text textAnchor="middle" y="36">degree {node.degree}</text>}</motion.g>)}</AnimatePresence></svg>{children}</section>
}
