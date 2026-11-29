import { AnimatePresence, motion } from 'framer-motion'
import { GraphCanvas3D } from '../../components/viz3d'
import './Problem210Scene.css'

// Unique scene for Problem 210: the course graph in 3D, the Kahn queue and the growing topological order.
// It reads only the frame it is given, so seeking backward needs no history.
// Circular layout as in the earlier visualizer: 400 x 260 canvas, radius 0.34 of the shorter side.
function nodeLayout(count) {
  const radius = Math.min(400, 260) * 0.34
  return Array.from({ length: count }, (_, id) => {
    const angle = (id / Math.max(count, 1)) * 2 * Math.PI - Math.PI / 2
    return { id, label: String(id), x: 200 + radius * Math.cos(angle), y: 130 + radius * Math.sin(angle) }
  })
}

export default function Problem210Scene({ run, step }) {
  const nodes = nodeLayout(step.numCourses)
  const cycle = step.phase === 'done' && step.ok === false

  return <div className="cs2-scene">
    <section className="cs2-panel graph" aria-label="Course graph">
      <header className="cs2-head"><span>Graph and topological flow</span></header>
      <div className="cs2-canvas">
        <GraphCanvas3D
          nodes={nodes}
          edges={step.edges.map(([fromId, toId]) => ({ fromId, toId }))}
          visitedSet={new Set(step.order)}
          activeNode={step.node}
          activeNeighbor={step.nxt}
          cloneEdgeSet={new Set()}
          width={400}
          height={260}
          isClone={false}
          nodeRadius={16}
        />
      </div>
      <div className="cs2-key">indegree: {step.indegree.map((value, course) => `${course}:${value}`).join('  ')}</div>
    </section>

    <section className="cs2-panel side" aria-label="Queue and order">
      <div>
        <div className="cs2-label">Queue</div>
        <div className="cs2-list">
          <AnimatePresence>
            {step.queue.map(v => <motion.span key={`q-${v}`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>{v}</motion.span>)}
          </AnimatePresence>
          {step.queue.length === 0 && <span className="cs2-empty">empty</span>}
        </div>
      </div>
      <div>
        <div className="cs2-label">Topological order</div>
        <div className="cs2-list order">
          {step.order.map((v, idx) => <span key={`o-${v}-${idx}`}>{v}</span>)}
          {step.order.length === 0 && <span className="cs2-empty">none yet</span>}
        </div>
      </div>
      <div className={`cs2-result ${step.phase === 'done' ? (step.ok ? 'ok' : 'bad') : ''}`}>
        {step.phase === 'done' ? (step.ok ? `Return [${run.result.join(', ')}]` : 'Return []') : 'Running Kahn BFS'}
        {cycle && <span className="cs2-empty"> (cycle)</span>}
      </div>
    </section>
    <style>{`
      .cs2-scene{display:grid;gap:12px;max-width:100%;min-width:0}
      .cs2-canvas{max-width:100%}
      .cs2-canvas svg,.cs2-canvas canvas{display:block;max-width:100%;height:auto}
      .cs2-list{overflow-wrap:anywhere}
      .cs2-result{overflow-wrap:anywhere}
      @media (max-width:420px){
        .cs2-scene{gap:10px}
        .cs2-canvas{min-height:0}
        .cs2-list span{width:24px;height:24px;font-size:12px}
        .cs2-result{font-size:12px;padding:8px 10px}
        .cs2-key{font-size:11px;overflow-wrap:anywhere}
      }
    `}</style>
  </div>
}
