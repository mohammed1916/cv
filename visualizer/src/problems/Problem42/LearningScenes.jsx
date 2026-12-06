// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses,
// or from the bar heights of that run for the static explanations.
const SAMPLE = [0, 1, 0, 2, 1, 0, 1, 3]

// Implementation scenes show the trace frames that match one phase of the code.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-check': frame => frame.phase === 'check',
  'impl-compare': frame => frame.phase === 'compare',
  'impl-move': frame => frame.phase === 'move',
  'impl-update': frame => frame.phase === 'update',
  'impl-fill': frame => frame.phase === 'fill',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Place the pointers at both ends and record the first heights as the running maxima.',
  'impl-check': 'While the pointers have not crossed, another bar still needs to be settled.',
  'impl-compare': 'Compare the two running maxima. The smaller one is the wall that limits the water, so its side is settled next.',
  'impl-move': 'Move the pointer on the limiting side one bar inward.',
  'impl-update': 'Raise that side\'s running maximum with the bar the pointer has just reached.',
  'impl-fill': 'Add the water above this bar: its running maximum minus its height, never below zero.',
  'impl-done': 'The pointers have met, so every bar has been settled and the running total is the answer.',
}

// Narration for every non-implementation scene. Each beat is one to three sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is a list of non-negative bar heights, one per position. The output is the total amount of water the bars can hold after rain. A list with no basin returns 0.',
  'expected-answer': 'The answer is the sum, over every bar, of the water sitting directly above it. That water can never be negative, so a bar taller than its surroundings adds nothing.',
  'req-limiting-wall': 'For one bar, look at the tallest bar to its left and the tallest bar to its right. Water can rise only to the lower of those two heights. Subtract the bar\'s own height, and keep the result only if it is positive.',
  'req-two-pointers-ends': 'The two pointers start at the ends and move inward, so each bar is visited once. Each pointer remembers the tallest bar seen on its own side, and that is enough information for the bar being processed.',
  'edge-no-basin': 'A strictly rising sequence holds no water. Each bar is the tallest on its left, so its water level equals its own height. The loop still runs, but every addition is zero.',
  'edge-single-bar': 'With one bar there is nothing on either side to hold water. The pointers start on the same bar, the loop never runs, and the total is 0.',
  'intuition-water-level': 'Picture the water rising over the bars. Above each bar the level is the lower of its two surrounding walls. The gap between that level and the bar is the water it holds.',
  'intuition-lower-side': 'The side with the smaller running maximum is the limiting side. Its wall is already known to be no higher than the other side\'s wall, so the bar at that pointer can be settled now without looking at the far side.',
  'alt-prefix-suffix': 'Store the tallest bar to the left and to the right of every position in two arrays, then add min(left, right) minus height for each bar. The idea is clear and also runs in O(n) time, but the two arrays cost O(n) extra space.',
  'alt-brute-force': 'For each bar, scan left and right to find both walls, then add the water above it. This is correct, but every bar triggers a scan of the whole array, so the time is O(n squared).',
  'chosen-strategy': 'The two-pointer method gives the same sum in one pass with O(1) extra space. It keeps only two running maxima and always settles the side whose wall is the limit.',
}

// Water level above each bar, from the walls on its left and right.
function walls(height) {
  const n = height.length
  const maxLeft = []
  const maxRight = []
  let running = 0
  for (let i = 0; i < n; i++) maxLeft[i] = running = Math.max(running, height[i])
  running = 0
  for (let i = n - 1; i >= 0; i--) maxRight[i] = running = Math.max(running, height[i])
  const level = height.map((_, i) => Math.min(maxLeft[i], maxRight[i]))
  const water = height.map((h, i) => Math.max(0, level[i] - h))
  return { maxLeft, maxRight, level, water, total: water.reduce((a, b) => a + b, 0) }
}

// Bars drawn to scale. Water sits on top of each bar; optional level marks the wall height above it.
function Bars({ heights, filled, left = null, right = null, active = null, level = null }) {
  const tops = heights.map((h, i) => h + (filled[i] || 0))
  const maxHeight = Math.max(1, ...tops, ...(level || []))
  const scale = 120 / maxHeight
  return <div aria-label="Bars with water" style={{ display: 'flex', alignItems: 'flex-end', gap: 4, overflowX: 'auto', paddingTop: 14, margin: '8px 0' }}>
    {heights.map((height, index) => {
      const water = filled[index] || 0
      const pointer = index === left ? 'L' : index === right ? 'R' : ''
      return <div key={index} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 20, flex: '1 0 20px' }}>
        <span style={{ fontSize: 10, color: '#0369a1', minHeight: 12 }}>{water > 0 ? water : ''}</span>
        <div style={{ position: 'relative', width: '100%', height: `${Math.max(1, tops[index] * scale)}px`, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
          {level && <div style={{ position: 'absolute', left: 0, right: 0, bottom: `${level[index] * scale}px`, borderTop: '2px dashed #0284c7' }} />}
          {water > 0 && <div style={{ height: `${water * scale}px`, background: '#7dd3fc', border: '1px solid #0284c7', boxSizing: 'border-box' }} />}
          <div style={{ height: `${Math.max(height * scale, 1)}px`, background: index === active ? '#fbbf24' : '#94a3b8' }} />
        </div>
        <small style={{ fontSize: 11 }}>{height}</small>
        <em style={{ fontStyle: 'normal', fontWeight: 700, fontSize: 11, color: '#b45309', minHeight: 14 }}>{pointer}</em>
      </div>
    })}
  </div>
}

// The state of one trace frame, shown as bars and the running values the code keeps.
function FrameView({ frame }) {
  return <>
    <Bars heights={frame.height} filled={frame.filled} left={frame.left} right={frame.right} active={frame.activeIndex} />
    <p style={{ display: 'flex', gap: 12, flexWrap: 'wrap', fontFamily: 'monospace', fontSize: 12, fontWeight: 700 }}>
      <span>leftMax {frame.leftMax}</span>
      <span>rightMax {frame.rightMax}</span>
      <span>water {frame.water}</span>
      <span>left {frame.left}, right {frame.right}</span>
    </p>
    <p>{frame.why}</p>
  </>
}

// Static picture of the water level above each bar for a height list.
function LevelView({ height }) {
  const { level, water, total } = walls(height)
  return <>
    <Bars heights={height} filled={water} level={level} />
    <p>Dashed line: the lower wall. Blue: the water above each bar. Total for this input: <output>{total}</output>.</p>
  </>
}

// Table of the arrays used by the prefix and suffix method.
function WallTable({ height }) {
  const { maxLeft, maxRight, level, water } = walls(height)
  return <table aria-label="Walls per bar">
    <thead><tr><th>index</th><th>height</th><th>left max</th><th>right max</th><th>min</th><th>water</th></tr></thead>
    <tbody>{height.map((h, i) => <tr key={i}>
      <td>{i}</td><td>{h}</td><td>{maxLeft[i]}</td><td>{maxRight[i]}</td><td>{level[i]}</td><td>{water[i]}</td>
    </tr>)}</tbody>
  </table>
}

// Only the frames of this run that match the scene's phase are shown, one per beat.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    const frames = run.frames.filter(filter)
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const height = run?.input ?? SAMPLE

  if (IMPLEMENTATION_FILTERS[id]) {
    const frame = beat?.frame
    if (!frame) return <p>This step does not run for the current input.</p>
    return <>
      <p>{IMPLEMENTATION_TEXT[id]}</p>
      <FrameView frame={frame} />
    </>
  }

  if (id === 'req-limiting-wall') return <>
    <p>{SCENE_TEXT[id]}</p>
    <LevelView height={SAMPLE} />
  </>

  if (id === 'req-two-pointers-ends') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Bars heights={height} filled={new Array(height.length).fill(0)} left={0} right={height.length - 1} />
  </>

  if (id === 'edge-no-basin') return <>
    <p>{SCENE_TEXT[id]}</p>
    <LevelView height={[5, 4, 3, 2, 1]} />
  </>

  if (id === 'edge-single-bar') return <>
    <p>{SCENE_TEXT[id]}</p>
    <LevelView height={[4]} />
  </>

  if (id === 'intuition-water-level') return <>
    <p>{SCENE_TEXT[id]}</p>
    <LevelView height={height} />
  </>

  if (id === 'intuition-lower-side') return <>
    <p>{SCENE_TEXT[id]}</p>
    <LevelView height={SAMPLE} />
  </>

  if (id === 'alt-prefix-suffix') return <>
    <p>{SCENE_TEXT[id]}</p>
    <WallTable height={SAMPLE} />
  </>

  if (id === 'alt-brute-force') return <p>{SCENE_TEXT[id]}</p>

  if (id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <LevelView height={height} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
