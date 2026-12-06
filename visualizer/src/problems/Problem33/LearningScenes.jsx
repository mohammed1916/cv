// Guided-story scenes for Problem 33. Every picture is drawn from the frames of the same run the walkthrough uses.
import PointerRail from '../../components/shared/PointerRail';

// Which frames each scene narrates. The scene ids are the ones a story guide may use; unknown ids show nothing.
const SCENE_PHASES = {
  window: ['init', 'check_loop', 'calc_mid'],
  half: ['check_left_range', 'check_right_range'],
  move: ['found', 'move_hi', 'move_lo', 'not_found'],
}

export function getLearningSteps({ scene, run }) {
  if (!run || !SCENE_PHASES[scene.id]) return []
  const phases = SCENE_PHASES[scene.id]
  return run.frames
    .filter(frame => phases.includes(frame.phase))
    .map(frame => ({ title: scene.title, narration: frame.why || frame.message, frame }))
}

// One frame: the rotated array, the lo/mid/hi pointers, the sorted half and the range test the code runs.
export default function LearningScenes({ run, scene, frame, step }) {
  const current = frame || step
  if (!run || !current) return null
  const { nums, target } = run.input
  const windowOpen = current.lo <= current.hi
  const halfLabel = current.half === 'left' ? 'Left half sorted' : current.half === 'right' ? 'Right half sorted' : 'Half not checked yet'
  const rangeLabel = current.inRange === null || current.inRange === undefined ? '' : current.inRange ? 'Target is inside the sorted range' : 'Target is outside the sorted range'
  return <div className="p33-scene" data-scene={scene?.id}>
    <div className="p33-head">
      <span className="p33-target">target = {target}</span>
      <span className={`p33-half${current.half ? ` p33-half--${current.half}` : ''}`}>{halfLabel}</span>
      {rangeLabel && <span className="p33-range">{rangeLabel}</span>}
    </div>
    <PointerRail
      title="nums (indices)"
      values={nums}
      range={windowOpen ? { start: current.lo, end: current.hi } : null}
      pointers={[
        { id: 'lo', label: 'lo', index: current.lo < nums.length ? current.lo : -1, tone: 'info' },
        { id: 'mid', label: 'mid', index: current.mid, tone: 'warning' },
        { id: 'hi', label: 'hi', index: current.hi >= 0 ? current.hi : -1, tone: 'primary' },
      ]}
      roleAt={index => (current.found && index === current.mid ? 'p33-hit' : '')}
    />
    <p className="p33-caption" role="status">
      {current.compare ? `${current.compare.left.label} = ${current.compare.left.value} ${current.compare.op} ${current.compare.right.label} = ${current.compare.right.value}. ${current.compare.verdict}` : current.message}
    </p>
    <style>{`
      .p33-scene{display:flex;flex-direction:column;gap:10px}
      .p33-head{display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:12px}
      .p33-target,.p33-half,.p33-range{padding:3px 8px;border-radius:4px;border:1px solid var(--border)}
      .p33-target{font-family:monospace;font-weight:700}
      .p33-half--left{background:#e0f2fe;border-color:#0ea5e9;color:#0f172a;}
      .p33-half--right{background:#fef3c7;border-color:#f59e0b;color:#0f172a;}
      .p33-range{color:var(--text-muted)}
      .p33-scene .pointer-rail .p33-hit{box-shadow:inset 0 0 0 3px #22c55e;background:#dcfce7;color:#0f172a;}
      .p33-caption{margin:0;font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}
