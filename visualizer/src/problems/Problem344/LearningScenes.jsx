// Guided-story scenes for Problem 344. Every picture is drawn from the frames of the same run the walkthrough uses.
// Frame phases: init, compare, swap, advance, done. Each frame carries the array state, l and r, and the swapped pair.

const PHASE_OF_SCENE = {
  start: 'init',
  init: 'init',
  compare: 'compare',
  'check-pointers': 'compare',
  swap: 'swap',
  'swap-pair': 'swap',
  advance: 'advance',
  'move-pointers': 'advance',
  done: 'done',
  complete: 'done',
}

const PHASE_TITLE = {
  init: 'Start the pointers',
  compare: 'Check l < r',
  swap: 'Swap the pair',
  advance: 'Move the pointers',
  done: 'Finished',
}

// Frames that belong to a scene. A scene for one phase shows only those frames; any other scene shows the whole run.
function framesForScene(run, scene) {
  const phase = PHASE_OF_SCENE[scene.id]
  return phase ? run.frames.filter(frame => frame.phase === phase) : run.frames
}

// The array as beads on a rope. The l and r pointers sit above their positions, and a swapped pair is highlighted.
function Rope({ frame }) {
  const arr = frame.arr
  const count = arr.length
  const width = 360
  const xFor = index => (count <= 1 ? width / 2 : 20 + (index / (count - 1)) * (width - 40))
  const swapped = frame.swapped ?? []
  return <svg viewBox={`0 0 ${width} 110`} role="img" aria-label={`Array with l at ${frame.l} and r at ${frame.r}`} style={{ width: '100%', maxWidth: width, height: 'auto' }}>
    <line x1={20} y1={70} x2={width - 20} y2={70} stroke="var(--border)" strokeWidth={2} />
    {arr.map((ch, index) => {
      const isL = index === frame.l && !frame.done
      const isR = index === frame.r && !frame.done
      const isSwap = swapped.includes(index)
      const fill = isSwap ? '#fbbf24' : isL ? '#3b82f6' : isR ? '#ef4444' : frame.done ? '#22c55e' : 'var(--surface2)'
      return <g key={index}>
        <circle cx={xFor(index)} cy={70} r={isL || isR ? 15 : 12} fill={fill} stroke="var(--border)" />
        <text x={xFor(index)} y={75} textAnchor="middle" fontSize={13} fontFamily="monospace" fill={isL || isR || isSwap ? '#0f172a' : 'var(--text)'}>{ch === ' ' ? '␠' : ch}</text>
        <text x={xFor(index)} y={100} textAnchor="middle" fontSize={10} fill="var(--text-muted)">{index}</text>
        {isL && <text x={xFor(index)} y={22} textAnchor="middle" fontSize={12} fontWeight={700} fill="#3b82f6">l</text>}
        {isR && <text x={xFor(index)} y={22} textAnchor="middle" fontSize={12} fontWeight={700} fill="#ef4444">r</text>}
      </g>
    })}
  </svg>
}

// The array as plain cells, so the text state can be read directly.
function CellRow({ frame }) {
  const swapped = frame.swapped ?? []
  return <div aria-label="Array state" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {frame.arr.map((ch, index) => <span key={index} style={{
      minWidth: 28, padding: '4px 6px', textAlign: 'center', fontFamily: 'monospace', borderRadius: 6,
      border: '1px solid var(--border)',
      background: swapped.includes(index) ? 'var(--primary)' : 'var(--surface)',
      color: swapped.includes(index) ? 'var(--on-primary, #fff)' : 'var(--text)',
      fontWeight: swapped.includes(index) ? 700 : 400,
    }}>{ch === ' ' ? '␠' : ch}</span>)}
  </div>
}

// The l < r check, shown as the two pointer values and the verdict the code reaches.
function Comparison({ frame }) {
  if (!frame.compare) return null
  const { left, right, op, verdict } = frame.compare
  return <p><output>{left.label} = {left.value}</output> {op} <output>{right.label} = {right.value}</output>. {verdict}</p>
}

function SceneFrame({ frame }) {
  return <>
    <p>{frame.message}</p>
    <Rope frame={frame} />
    <CellRow frame={frame} />
    <Comparison frame={frame} />
    {frame.done && <p>Result: <output>{frame.arr.join('') || 'empty'}</output></p>}
  </>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  return framesForScene(run, scene).map(frame => ({
    title: PHASE_TITLE[frame.phase] ?? scene.title,
    narration: frame.why,
    frame,
  }))
}

export default function LearningScenes({ scene, run }) {
  if (!run) return null
  const frames = framesForScene(run, scene)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol style={{ margin: 0, paddingLeft: 0, listStyle: 'none' }}>
    {frames.map((frame, index) => <li key={index}>
      <SceneFrame frame={frame} />
    </li>)}
  </ol>
}
