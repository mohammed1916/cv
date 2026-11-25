import { motion } from 'framer-motion'
import './Problem209Scene.css'

// Unique scene for Problem 209: the array as a sliding window, the window sum against target, and the best window.
// It reads only the frame it is given, so seeking backward needs no history.
export default function Problem209Scene({ run, step }) {
  const nums = step.nums
  const inWindow = idx => step.right >= 0 && idx >= step.left && idx <= step.right
  const bestWindow = step.bestWindow
  const size = step.right >= 0 ? Math.max(0, step.right - step.left + 1) : 0
  const reached = step.total >= step.target

  return <div className="p209-scene">
    <section aria-label="Sliding window">
      <div className="p209-section-label">Sliding window</div>
      <div className="p209-array">
        {nums.map((value, idx) => {
          const isBest = bestWindow && idx >= bestWindow.left && idx <= bestWindow.right
          const cls = [
            'p209-cell',
            inWindow(idx) ? 'in-window' : '',
            isBest && !inWindow(idx) ? 'best' : '',
            idx === step.left ? 'ptr-left' : '',
            idx === step.right ? 'ptr-right' : '',
          ].filter(Boolean).join(' ')
          return <motion.div key={idx} className={cls} initial={{ scale: 0.85 }} animate={{ scale: inWindow(idx) ? 1.06 : 1 }}>
            <span className="p209-cell-val">{value}</span>
            <span className="p209-cell-idx">{idx}</span>
          </motion.div>
        })}
      </div>
      <div className="p209-pointer-key">
        <span className="p209-key in-window">window</span>
        <span className="p209-key best">best so far</span>
      </div>
    </section>

    <section aria-label="Window sum against target">
      <div className="p209-section-label">Window sum vs target</div>
      <div className="p209-bar-track">
        <motion.div className={`p209-bar-fill ${reached ? 'reached' : ''}`} animate={{ width: `${Math.min(100, (step.total / step.target) * 100)}%` }} transition={{ duration: 0.25 }} />
      </div>
      <p className="p209-hint">total = {step.total} / target = {step.target}{reached ? ' (reached)' : ''}</p>
    </section>

    <section aria-label="Algorithm state">
      <div className="p209-stat-grid">
        <div className="p209-stat"><span className="p209-stat-key">left</span><span className="p209-stat-val">{step.left}</span></div>
        <div className="p209-stat"><span className="p209-stat-key">right</span><span className="p209-stat-val">{step.right >= 0 ? step.right : '—'}</span></div>
        <div className="p209-stat highlight"><span className="p209-stat-key">total</span><span className="p209-stat-val">{step.total}</span></div>
        <div className="p209-stat highlight"><span className="p209-stat-key">best</span><span className="p209-stat-val">{step.best === null ? '∞' : step.best}</span></div>
        <div className="p209-stat"><span className="p209-stat-key">size</span><span className="p209-stat-val">{size}</span></div>
        <div className="p209-stat"><span className="p209-stat-key">best window</span><span className="p209-stat-val">{bestWindow ? `[${bestWindow.left}..${bestWindow.right}]` : 'none yet'}</span></div>
      </div>
    </section>

    {run.result !== undefined && step.phase === 'done' && <div className="p209-result">
      <div className="p209-section-label">Result</div>
      <div className="p209-result-val">{run.result}</div>
    </div>}
  </div>
}
