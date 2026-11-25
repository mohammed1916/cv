import { motion } from 'framer-motion'
import './Problem213Scene.css'

// Unique scene for Problem 213: the houses in a circle shown as two linear passes (skip last, skip first),
// each with its stored best values, plus the running prev2 / prev1 / cur registers.
// It reads only the frame it is given, so seeking backward needs no history.
function PassRow({ label, table, nums, step, passNo }) {
  const active = step.pass === passNo
  return <div className="hr2-row">
    <span className="hr2-row-label">{label}</span>
    <div className="hr2-cells">
      {nums.map((value, i) => {
        const isActive = active && step.index === i
        const filled = table[i] !== null
        return <div key={i} className={`hr2-house ${isActive ? 'active' : ''} ${step.pass !== 0 && !active ? 'dim' : ''}`}>
          <motion.div className={`hr2-cell ${isActive ? 'active' : ''}`} animate={isActive ? { scale: 1.15 } : { scale: 1 }} transition={{ type: 'spring', stiffness: 350, damping: 22 }}>
            {value}
          </motion.div>
          <div className={`hr2-dp-val ${filled ? 'filled' : ''}`}>{filled ? table[i] : ''}</div>
        </div>
      })}
    </div>
  </div>
}

export default function Problem213Scene({ run, step }) {
  const nums = step.nums
  const skipLastRange = nums.length === 1 ? '—' : `0..${nums.length - 2}`
  const skipFirstRange = nums.length === 1 ? '—' : `1..${nums.length - 1}`
  return <div className="hr2-scene">
    <div className="hr2-panel-body">
      <PassRow label={`Pass 1 (skip last, ${skipLastRange})`} table={step.dp1} nums={nums} step={step} passNo={1} />
      <PassRow label={`Pass 2 (skip first, ${skipFirstRange})`} table={step.dp2} nums={nums} step={step} passNo={2} />
    </div>
    <div className="hr2-panel-body">
      <div className="hr2-metrics">
        <div className="hr2-metric-card"><span>Pass</span><strong>{step.pass > 0 ? step.pass : '—'}</strong></div>
        <div className="hr2-metric-card"><span>Index</span><strong>{step.index >= 0 ? step.index : '—'}</strong></div>
        <div className="hr2-metric-card"><span>prev2</span><strong>{step.prev2 ?? '—'}</strong></div>
        <div className="hr2-metric-card"><span>prev1</span><strong>{step.prev1 ?? '—'}</strong></div>
        <div className="hr2-metric-card"><span>cur</span><strong className="accent">{step.cur ?? '—'}</strong></div>
      </div>
      <div className={`hr2-result ${step.phase === 'done' ? 'done' : ''}`}>
        {step.phase === 'done' ? `Final result = ${run.result}` : 'Computing…'}
      </div>
    </div>
  </div>
}
