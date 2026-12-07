// Solution-flow graph: the algorithm's states as boxes and its transitions as labelled arrows.
// Every state and every transition explains itself: hover (or focus) shows a short plain-language tooltip,
// and click (or Enter) opens a popup with the full explanation. Data-driven, so any problem can use it:
//   nodes: [{ id, label, title, plain, x, y }]
//          label: text in the box, often code such as hamsters[house] == 'H'
//          title: plain-language name ("Is there a hamster here?"); plain: what the state means and does
//          x, y: top-left corner in viewBox units; every box is 170 x 32
//   edges: [{ from, to, label, why, labelAt? }]
//          label: short plain description drawn on the arrow; why: why the code takes this transition
//          labelAt: 0..1 position of the label along the arrow (default 0.5)
//   active: id of the current state; route: ids passed through, in order, whose arrows are highlighted
//   reached: optional set of ids this input reaches; the others are drawn dashed
//   renderDetails(item): optional extra content for the popup; item is { kind: 'node' | 'edge', id }
//   onOpen(item): optional; called when a state or arrow is opened, so the page can react (e.g. show its example)
import { useState } from 'react';
import './StateFlowGraph.css';

const NODE_W = 170;
const NODE_H = 32;

const centre = node => ({ x: node.x + NODE_W / 2, y: node.y + NODE_H / 2 });

// Point where the line from a box's centre towards (dx, dy) leaves the box.
function exitPoint(c, dx, dy) {
  const t = Math.min(dx ? (NODE_W / 2) / Math.abs(dx) : Infinity, dy ? (NODE_H / 2) / Math.abs(dy) : Infinity);
  return { x: c.x + dx * t, y: c.y + dy * t };
}

const edgeKey = edge => `${edge.from}>${edge.to}`;

export default function StateFlowGraph({ nodes, edges, active, route = [], reached, width = 650, height = 320, label = 'Solution flow', renderDetails, onOpen }) {
  const [hover, setHover] = useState(null);
  const [open, setOpen] = useState(null);
  const byId = Object.fromEntries(nodes.map(node => [node.id, node]));
  const taken = new Set();
  for (let i = 1; i < route.length; i += 1) taken.add(`${route[i - 1]}>${route[i]}`);
  const passed = new Set(route);

  const geometry = Object.fromEntries(edges.map(edge => {
    const a = centre(byId[edge.from]);
    const b = centre(byId[edge.to]);
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const start = exitPoint(a, dx, dy);
    const end = exitPoint(b, -dx, -dy);
    const t = edge.labelAt ?? 0.5;
    return [edgeKey(edge), { start, end, label: { x: start.x + (end.x - start.x) * t, y: start.y + (end.y - start.y) * t } }];
  }));

  const same = (a, b) => a && b && a.kind === b.kind && a.id === b.id;
  const toggle = item => {
    const opening = !same(open, item);
    setOpen(opening ? item : null);
    if (opening) onOpen?.(item);
  };
  // Hover, focus and click handlers shared by states and transitions.
  const interact = item => ({
    tabIndex: 0,
    role: 'button',
    onMouseEnter: () => setHover(item),
    onMouseLeave: () => setHover(current => (same(current, item) ? null : current)),
    onFocus: () => setHover(item),
    onBlur: () => setHover(current => (same(current, item) ? null : current)),
    onClick: () => toggle(item),
    onKeyDown: event => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); toggle(item); }
      if (event.key === 'Escape') setOpen(null);
    },
  });

  // Text and anchor point for a state or a transition.
  function describe(item) {
    if (item.kind === 'node') {
      const node = byId[item.id];
      return { title: node.title ?? node.label, code: node.title ? node.label : null, short: node.plain ?? node.label, long: node.plain, anchor: { x: node.x + NODE_W / 2, y: node.y + (node.y > height / 2 ? 0 : NODE_H) } };
    }
    const edge = edges.find(candidate => edgeKey(candidate) === item.id);
    const from = byId[edge.from];
    const to = byId[edge.to];
    return { title: edge.label ?? 'Transition', code: `${from.title ?? from.label} → ${to.title ?? to.label}`, short: edge.why ?? edge.label, long: edge.why, anchor: geometry[item.id].label };
  }
  const place = ({ x, y }) => ({
    left: `${Math.min(88, Math.max(12, (x / width) * 100))}%`,
    top: `${(y / height) * 100}%`,
    transform: y > height / 2 ? 'translate(-50%, calc(-100% - 10px))' : 'translate(-50%, 10px)',
  });

  const tip = hover && !same(hover, open) ? describe(hover) : null;
  const popup = open ? describe(open) : null;

  return <div className="state-flow-wrap">
    <svg className="state-flow" viewBox={`0 0 ${width} ${height}`} role="group" aria-label={`${label}. Hover a state or arrow for a short explanation, click for details.`}>
      <defs>
        <marker id="state-flow-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" className="state-flow__arrowhead" />
        </marker>
        <marker id="state-flow-arrow-on" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" className="state-flow__arrowhead state-flow__arrowhead--on" />
        </marker>
      </defs>
      {edges.map(edge => {
        const key = edgeKey(edge);
        const { start, end, label: at } = geometry[key];
        const on = taken.has(key);
        const item = { kind: 'edge', id: key };
        const textWidth = (edge.label?.length ?? 0) * 5.4 + 10;
        return <g key={key} className="state-flow__edge" data-on={on} data-open={same(open, item)}
          aria-label={`Transition: ${edge.label ?? ''}. ${edge.why ?? ''}`} {...interact(item)}>
          <line className="state-flow__hit" x1={start.x} y1={start.y} x2={end.x} y2={end.y} />
          <line x1={start.x} y1={start.y} x2={end.x} y2={end.y} markerEnd={`url(#state-flow-arrow${on ? '-on' : ''})`} />
          {edge.label && <>
            <rect className="state-flow__edge-label-bg" x={at.x - textWidth / 2} y={at.y - 8} width={textWidth} height={15} rx="7" />
            <text x={at.x} y={at.y + 3} textAnchor="middle">{edge.label}</text>
          </>}
        </g>;
      })}
      {nodes.map(node => {
        const state = node.id === active ? 'active' : passed.has(node.id) ? 'passed' : reached && !reached.has(node.id) ? 'unreached' : 'idle';
        const item = { kind: 'node', id: node.id };
        return <g key={node.id} className="state-flow__node" data-state={state} data-open={same(open, item)}
          aria-label={`State: ${node.title ?? node.label}. ${node.plain ?? ''}`} {...interact(item)}>
          <rect x={node.x} y={node.y} width={NODE_W} height={NODE_H} rx="8" />
          <text x={node.x + NODE_W / 2} y={node.y + NODE_H / 2 + 4} textAnchor="middle">{node.label}</text>
        </g>;
      })}
    </svg>
    {tip && <div className="state-flow__tip" role="tooltip" style={place(tip.anchor)}>{tip.short}</div>}
    {popup && <div className="state-flow__pop ui-popover" role="dialog" aria-label={popup.title} style={place(popup.anchor)}>
      <div className="state-flow__pop-head">
        <strong>{popup.title}</strong>
        <button type="button" className="ui-close" aria-label="Close explanation" onClick={() => setOpen(null)}>×</button>
      </div>
      {popup.code && <code className="state-flow__pop-code">{popup.code}</code>}
      {popup.long && <p>{popup.long}</p>}
      {renderDetails?.(open)}
    </div>}
  </div>;
}
