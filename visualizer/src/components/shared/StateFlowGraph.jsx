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
//   groups: optional [{ id, label, nodeIds }]; each draws a dashed box around its nodes with a label pill
//   active: id of the current state; route: ids passed through, in order, whose arrows are highlighted
//   reached: optional set of ids this input reaches; the others are drawn dashed
//   renderDetails(item): optional extra content for the popup; item is { kind: 'node' | 'edge', id }
//   onOpen(item): optional; called when a state or arrow is opened, so the page can react (e.g. show its example)
import { useLayoutEffect, useRef, useState } from 'react';
import SvgViewport from './SvgViewport';
import './StateFlowGraph.css';

const NODE_W = 170;
const NODE_H = 32;
const GROUP_PAD = 14;

// Shapes: 'rect' (default), 'hex' (a decision) and 'pill' (start or end). tone 'rose' marks a failure state.
const hexPoints = node => {
  const inset = 14;
  const { x, y } = node;
  return [[x + inset, y], [x + NODE_W - inset, y], [x + NODE_W, y + NODE_H / 2], [x + NODE_W - inset, y + NODE_H], [x + inset, y + NODE_H], [x, y + NODE_H / 2]].map(p => p.join(',')).join(' ');
};

const centre = node => ({ x: node.x + NODE_W / 2, y: node.y + NODE_H / 2 });

// Point where the line from a box's centre towards (dx, dy) leaves the box.
function exitPoint(c, dx, dy) {
  const t = Math.min(dx ? (NODE_W / 2) / Math.abs(dx) : Infinity, dy ? (NODE_H / 2) / Math.abs(dy) : Infinity);
  return { x: c.x + dx * t, y: c.y + dy * t };
}

const edgeKey = edge => `${edge.from}>${edge.to}`;

export default function StateFlowGraph({ nodes, edges, groups, active, route = [], reached, width = 650, height = 320, label = 'Solution flow', renderDetails, onOpen }) {
  const [hover, setHover] = useState(null);
  const [open, setOpen] = useState(null);
  const [zoom, setZoom] = useState(100);
  const [mapOpen, setMapOpen] = useState(false);
  // Scroll frame measurements: the mind map appears only when the drawing overflows, and its frame marks what is visible.
  const scrollRef = useRef(null);
  const [view, setView] = useState(null);
  const measure = () => {
    const el = scrollRef.current;
    if (!el) return;
    const overflowX = el.scrollWidth > el.clientWidth + 1;
    const overflowY = el.scrollHeight > el.clientHeight + 1;
    setView(overflowX || overflowY ? { left: el.scrollLeft / el.scrollWidth, top: el.scrollTop / el.scrollHeight, w: el.clientWidth / el.scrollWidth, h: el.clientHeight / el.scrollHeight } : null);
  };
  useLayoutEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [zoom, width, height, nodes, edges]);
  const byId = Object.fromEntries(nodes.map(node => [node.id, node]));
  const taken = new Set();
  for (let i = 1; i < route.length; i += 1) taken.add(`${route[i - 1]}>${route[i]}`);
  const passed = new Set(route);
  // Group boxes: the bounding box of each group's nodes, padded. Groups with no known node are skipped.
  const groupBoxes = (groups ?? []).map(group => {
    const members = group.nodeIds.map(id => byId[id]).filter(Boolean);
    if (!members.length) return null;
    const x = Math.min(...members.map(node => node.x)) - GROUP_PAD;
    const y = Math.min(...members.map(node => node.y)) - GROUP_PAD;
    const right = Math.max(...members.map(node => node.x + NODE_W)) + GROUP_PAD;
    const bottom = Math.max(...members.map(node => node.y + NODE_H)) + GROUP_PAD;
    return { id: group.id, label: group.label, x, y, w: right - x, h: bottom - y };
  }).filter(Boolean);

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
    // While the mind map popup is open the page is modal: hover must not re-render the graph behind it.
    onMouseEnter: () => { if (!mapOpen) setHover(item) },
    onMouseLeave: () => { if (!mapOpen) setHover(current => (same(current, item) ? null : current)) },
    onFocus: () => { if (!mapOpen) setHover(item) },
    onBlur: () => { if (!mapOpen) setHover(current => (same(current, item) ? null : current)) },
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

  const drawing = (<>
      <defs>
        <marker id="state-flow-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" className="state-flow__arrowhead" />
        </marker>
        <marker id="state-flow-arrow-on" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" className="state-flow__arrowhead state-flow__arrowhead--on" />
        </marker>
      </defs>
      {groupBoxes.map(box => <g key={`group-${box.id}`} className="state-flow__group">
        <rect x={box.x} y={box.y} width={box.w} height={box.h} rx="12" />
        <g className="state-flow__group-label" transform={`translate(${box.x + 10}, ${box.y - 8})`}>
          <rect width={box.label.length * 6.6 + 14} height="16" rx="8" />
          <text x="7" y="11.5">{box.label}</text>
        </g>
      </g>)}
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
        return <g key={node.id} className={`state-flow__node${node.tone ? ` state-flow__node--${node.tone}` : ''}`} data-shape={node.shape ?? 'rect'} data-state={state} data-open={same(open, item)}
          aria-label={`State: ${node.title ?? node.label}. ${node.plain ?? ''}`} {...interact(item)}>
          {node.shape === 'hex'
            ? <polygon points={hexPoints(node)} />
            : <rect x={node.x} y={node.y} width={NODE_W} height={NODE_H} rx={node.shape === 'pill' ? NODE_H / 2 : 8} />}
          <text x={node.x + NODE_W / 2} y={node.y + NODE_H / 2 + 4} textAnchor="middle">{node.label}</text>
        </g>;
      })}
  </>);

  // Zoom scales the drawing inside a scrolling frame, the same 50-200% range and step as the page zoom controls.
  const setZoomStep = delta => setZoom(current => Math.min(200, Math.max(50, current + delta)));
  return <div className="state-flow-wrap">
    <div className="state-flow__zoom" role="group" aria-label="Zoom the solution flow">
      <button type="button" onClick={() => setZoomStep(-10)} disabled={zoom <= 50} aria-label="Zoom out" title="Zoom out">−</button>
      <span aria-live="polite">{zoom}%</span>
      <button type="button" onClick={() => setZoomStep(10)} disabled={zoom >= 200} aria-label="Zoom in" title="Zoom in">+</button>
      <button type="button" onClick={() => setZoom(100)} aria-label="Reset zoom" title="Reset zoom">↺</button>
      <button type="button" className="state-flow__map-open" onClick={() => setMapOpen(true)} aria-label="Open the mind map" title="Open the mind map with pan controls">Mind map</button>
    </div>
    {view && <button type="button" className="state-flow__map-btn" onClick={() => setMapOpen(true)} aria-label="Open the mind map" title="Open the mind map with pan controls">
      <svg viewBox={`0 0 ${width} ${height}`} className="state-flow__map-thumb" aria-hidden="true">
        {nodes.map(node => <rect key={node.id} x={node.x} y={node.y} width={NODE_W} height={NODE_H} rx="8" className="state-flow__map-node" />)}
        <rect x={view.left * width} y={view.top * height} width={view.w * width} height={view.h * height} className="state-flow__map-view" />
      </svg>
    </button>}
    <div className="state-flow__scroll" ref={scrollRef} onScroll={measure}>
    <div className="state-flow__stage" style={{ width: `${zoom}%` }}>
    <svg className={`state-flow${groupBoxes.length ? ' state-flow--grouped' : ''}`} viewBox={`0 0 ${width} ${height}`} role="group" aria-label={`${label}. Hover a state or arrow for a short explanation, click for details.`}>
      {drawing}
    </svg>
    </div>
    </div>
    <div className="state-flow__detail" aria-live="polite">
      {tip && <p className="state-flow__tip" role="tooltip">{tip.short}</p>}
      {popup && <div className="state-flow__pop" role="dialog" aria-label={popup.title}>
        <div className="state-flow__pop-head">
          <strong>{popup.title}</strong>
          <button type="button" className="ui-close" aria-label="Close explanation" onClick={() => setOpen(null)}>×</button>
        </div>
        {popup.code && <code className="state-flow__pop-code">{popup.code}</code>}
        {popup.long && <p>{popup.long}</p>}
        {renderDetails?.(open)}
      </div>}
      {!tip && !popup && <p className="state-flow__hint">Hover a state or arrow for a short explanation, or click it for details.</p>}
    </div>
    {mapOpen && <div className="state-flow__map-pop ui-popover" role="dialog" aria-label="Mind map">
      <div className="state-flow__pop-head">
        <strong>{label}</strong>
        <button type="button" className="ui-close" aria-label="Close the mind map" onClick={() => setMapOpen(false)}>×</button>
      </div>
      <SvgViewport width={width} height={height} className="state-flow__map-view-box">{drawing}</SvgViewport>
    </div>}
  </div>;
}
