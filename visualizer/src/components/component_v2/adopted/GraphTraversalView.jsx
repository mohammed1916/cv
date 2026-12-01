// Versioned family: preserves the legacy props, data roles and accessibility contract.
import { motion as adoptedMotion } from "framer-motion";
import { useAdoptedView } from "../adoption.js";
import { motion } from 'framer-motion';
import { graphCircleLayout, graphNodeRole, isActiveEdge, describeFrontier, frontierOps, gridCellRole, cellName } from "../../shared/graphTraversalModel.js";
import "../../shared/GraphTraversalView.css";
export const GRAPH_VIEW_MAX_NODES = 24;
export const GRID_VIEW_MAX_SIDE = 12;

/**
 * Graph or grid traversal state: the structure, the frontier (queue or stack), which nodes are visited, the node
 * being processed, the edge being examined, and per-node tags such as in-degree counts or two-colouring.
 * Plain-data props only (labels array, no functions) so a story step can carry them.
 * Graph mode: n (node count), edges [[u,v]], directed, tags {id: text}, groups {id: 0|1}.
 * Grid mode: grid {rows, cols, text(r,c) or cells[r][c], blocked(r,c)}; current/neighbour/frontier/visited/done are [row, col] cells.
 */
export default function GraphTraversalView({
  title = 'Traversal',
  n = 0,
  edges = [],
  directed = false,
  reversed = false,
  labels = null,
  labelOf = labels ? i => labels[i] : String,
  current = null,
  neighbour = null,
  visited = [],
  frontier = [],
  prevFrontier,
  frontierKind = 'queue',
  frontierTitle,
  focusNodes = null,
  done = [],
  tags = {},
  groups = {},
  grid = null,
  notes = [],
  showFrontier = true,
  legend = {}
}) {
  const v2 = useAdoptedView("GraphTraversalView", true);

  const isGrid = Boolean(grid);
  if (isGrid ? Math.max(grid.rows, grid.cols) > GRID_VIEW_MAX_SIDE : n > GRAPH_VIEW_MAX_NODES) {
    return <section {...v2.attributes} className="gtv" aria-label={title}><h3>{title}</h3><p className="gtv__note">Too large to draw readably; the frontier is listed instead.</p>
      {showFrontier && <p className="gtv__frontier-text">{describeFrontier(frontierKind, frontier, isGrid ? cellName : labelOf)}</p>}</section>;
  }
  const name = isGrid ? cellName : labelOf;
  const ops = prevFrontier === undefined ? [] : frontierOps(prevFrontier, frontier, frontierKind, name);
  const lines = [...notes, ...ops];
  const state = {
    current,
    neighbour,
    frontier,
    visited,
    done
  };
  const L = {
    current: 'processing now',
    neighbour: 'edge being examined',
    frontier: frontierKind === 'stack' ? 'on the stack' : 'in the queue',
    visited: 'visited',
    done: 'finished',
    ...legend
  };
  const W = 420,
    H = 300;
  const points = isGrid ? [] : graphCircleLayout(n, W, H);
  const focus = focusNodes?.length ? new Set(focusNodes) : null;
  const selected = focus ? points.filter((_, id) => focus.has(id)) : [];
  const box = selected.length ? `${Math.min(...selected.map(p => p.x)) - 45} ${Math.min(...selected.map(p => p.y)) - 45} ${Math.max(120, Math.max(...selected.map(p => p.x)) - Math.min(...selected.map(p => p.x)) + 90)} ${Math.max(100, Math.max(...selected.map(p => p.y)) - Math.min(...selected.map(p => p.y)) + 90)}` : `0 0 ${W} ${H}`;
  return <section {...v2.attributes} className="gtv" aria-label={title}>
    <h3>{title}</h3>
    {lines.length > 0 && <ol className="gtv__ops" aria-label="What just happened">{lines.map((line, i) => <adoptedMotion.li key={i} initial={false} layout={v2.motion.enabled ? "position" : false} transition={v2.motion.transition}>{line}</adoptedMotion.li>)}</ol>}
    {isGrid ? <div className="gtv__grid" role="img" aria-label="Grid state" style={{
      gridTemplateColumns: `repeat(${grid.cols}, minmax(34px, 56px))`
    }}>
        {Array.from({
        length: grid.rows * grid.cols
      }, (_, k) => {
        const r = Math.floor(k / grid.cols),
          c = k % grid.cols;
        const blocked = grid.blocked?.(r, c) ?? false;
        const role = blocked ? 'blocked' : gridCellRole(r, c, state);
        return <adoptedMotion.div key={k} className="gtv__cell" data-role={role} data-cell={`${r},${c}`} initial={false} layout={v2.motion.enabled ? "position" : false} transition={v2.motion.transition}>
            <small>{r},{c}</small><b>{grid.text ? grid.text(r, c) : grid.cells ? grid.cells[r][c] : ''}</b></adoptedMotion.div>;
      })}
      </div> : <motion.svg className="gtv__svg" initial={false} animate={{
      viewBox: box
    }} role="img" aria-label="Graph state" transition={v2.motion.transition}>
        <defs><marker id="gtv-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="currentColor" /></marker></defs>
        {edges.map(([u, v]) => {
        if (!points[u] || !points[v]) return null;
        const active = isActiveEdge(u, v, {
          current,
          neighbour,
          directed,
          reversed
        });
        const dx = points[v].x - points[u].x,
          dy = points[v].y - points[u].y,
          len = Math.hypot(dx, dy) || 1;
        const pad = directed ? 22 : 0;
        return <adoptedMotion.line opacity={focus && (!focus.has(u) || !focus.has(v)) ? 0 : 1} key={`${u}-${v}`} className={`gtv__edge ${active ? 'is-active' : ''}`} data-edge={`${u},${v}`} markerEnd={directed ? 'url(#gtv-arrow)' : undefined} initial={false} animate={{
          x1: points[u].x,
          y1: points[u].y,
          x2: points[v].x - dx / len * pad,
          y2: points[v].y - dy / len * pad
        }} transition={v2.motion.transition} />;
      })}
        {points.map((p, id) => {
        const role = graphNodeRole(id, state);
        return <motion.g initial={false} animate={{
          opacity: !focus || focus.has(id) ? 1 : 0
        }} aria-hidden={!!focus && !focus.has(id)} key={id} className="gtv__node" data-role={role} data-group={groups[id] ?? ''} data-node={id} data-adaptive-item={id} transition={v2.motion.transition}>
            <adoptedMotion.circle initial={false} animate={{
            cx: p.x,
            cy: p.y,
            r: 19
          }} transition={v2.motion.transition} />
            <adoptedMotion.text textAnchor="middle" initial={false} animate={{
            x: p.x,
            y: p.y + 4
          }} transition={v2.motion.transition}>{labelOf(id)}</adoptedMotion.text>
            {tags[id] !== undefined && <adoptedMotion.text className="gtv__tag" textAnchor="middle" initial={false} animate={{
            x: p.x,
            y: p.y + 33
          }} transition={v2.motion.transition}>{tags[id]}</adoptedMotion.text>}
          </motion.g>;
      })}
      </motion.svg>}
    {showFrontier && <div className="gtv__frontier" aria-label={frontierTitle ?? (frontierKind === 'stack' ? 'Stack' : 'Queue')}>
      <strong>{frontierTitle ?? (frontierKind === 'stack' ? 'Stack (top is last)' : 'Queue (front first)')}</strong>
      <div className="gtv__chips">{frontier.length ? frontier.map((x, i) => <adoptedMotion.span key={i} className="gtv__chip" initial={false} layout={v2.motion.enabled ? "position" : false} transition={v2.motion.transition}>{name(x)}</adoptedMotion.span>) : <em>empty</em>}</div>
    </div>}
    <p className="gtv__legend">{['current', 'neighbour', 'frontier', 'visited', 'done'].map(k => <adoptedMotion.span key={k} data-role={k} initial={false} layout={v2.motion.enabled ? "position" : false} transition={v2.motion.transition}>{L[k]}</adoptedMotion.span>)}</p>
  </section>;
}
