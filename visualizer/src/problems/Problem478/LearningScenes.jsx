// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Scene ids are listed in SCENE_IDS so the story wiring can refer to them.

export const SCENE_IDS = [
  'input-output',
  'req-uniform-area',
  'intuition-angle',
  'intuition-sqrt-radius',
  'intuition-project',
  'expected-answer',
  'impl-start',
  'impl-angle',
  'impl-radius',
  'impl-project',
  'impl-return',
]

const SIZE = 260
const HALF = SIZE / 2
const DISK = 110
const DEFAULT_CIRCLE = { radius: 1, xCenter: 0, yCenter: 0 }

const SCENE_TEXT = {
  'input-output': 'The input is a circle: its radius and centre. The solver returns one point for each call of randPoint.',
  'expected-answer': 'Each returned point must lie inside the circle, and the points should spread evenly by area.',
  'req-uniform-area': 'A uniform radius would bunch points near the centre. Half the draws would land within half the radius, yet that inner disk has only a quarter of the area.',
  'intuition-angle': 'First choose the direction. A uniform value times 2π gives an angle spread evenly around the centre.',
  'intuition-sqrt-radius': 'Then choose the distance. Taking the square root of a uniform value pushes draws outward, so each ring gets its share of the area.',
  'intuition-project': 'Finally move from the angle and distance to x and y around the centre.',
}

const IMPL_TEXT = {
  'impl-start': 'Store the circle once, because every call reuses it.',
  'impl-angle': 'Draw the angle.',
  'impl-radius': 'Draw the radius with a square root.',
  'impl-project': 'Convert to x and y.',
  'impl-return': 'Return the point.',
}

// Each implementation scene shows the frames for one pseudocode line.
const IMPL_LINES = { 'impl-start': 2, 'impl-angle': 4, 'impl-radius': 5, 'impl-project': 7, 'impl-return': 8 }

// Scenes that replay one phase of the sampling, one beat per draw.
const PHASE_SCENES = { 'intuition-angle': 'angle', 'intuition-sqrt-radius': 'radius', 'intuition-project': 'project' }

const toPixel = (circle, x, y) => {
  const scale = DISK / circle.radius
  return { px: HALF + (x - circle.xCenter) * scale, py: HALF - (y - circle.yCenter) * scale }
}

// The disk, the points already returned, an optional ray from the centre, and an optional dashed ring.
function Disk({ circle, points = [], ray = null, dashedFraction = null, label }) {
  const centre = toPixel(circle, circle.xCenter, circle.yCenter)
  const end = ray ? toPixel(circle,
    circle.xCenter + ray.length * circle.radius * Math.cos(ray.angle),
    circle.yCenter + ray.length * circle.radius * Math.sin(ray.angle)) : null
  return <figure aria-label={label} style={{ margin: '8px 0' }}>
    <svg viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label={label} style={{ width: '100%', maxWidth: 300, height: 'auto' }}>
      <circle cx={centre.px} cy={centre.py} r={DISK} style={{ fill: 'var(--surface2)', stroke: '#0284c7', strokeWidth: 2 }} />
      {dashedFraction !== null && <circle cx={centre.px} cy={centre.py} r={dashedFraction * DISK} style={{ fill: 'none', stroke: '#94a3b8', strokeDasharray: '4 3', strokeWidth: 1.5 }} />}
      {end && <line x1={centre.px} y1={centre.py} x2={end.px} y2={end.py} style={{ stroke: '#f59e0b', strokeWidth: 2 }} />}
      {points.map((point, index) => {
        const { px, py } = toPixel(circle, point.x, point.y)
        return <circle key={index} cx={px} cy={py} r={4} style={{ fill: '#94a3b8' }} />
      })}
      {end && <circle cx={end.px} cy={end.py} r={6} style={{ fill: '#f59e0b', stroke: '#92400e', strokeWidth: 2 }} />}
      <circle cx={centre.px} cy={centre.py} r={3} style={{ fill: '#111827' }} />
    </svg>
  </figure>
}

const fmt = value => (typeof value === 'number' ? value.toFixed(4) : '–')

// Shows the uniform-radius mistake: the inner disk of radius R/2 has a quarter of the area.
function UniformAreaFigure({ circle }) {
  return <>
    <Disk circle={circle} dashedFraction={0.5} label="Disk with an inner ring at half the radius" />
    <p>Inner disk: radius R/2 has area one quarter of the whole disk.</p>
    <p>Uniform radius u × R: half the draws fall inside R/2. That is too many.</p>
    <p>Square root sqrt(u) × R: a quarter of the draws fall inside R/2. That matches the area.</p>
  </>
}

// The first draw of a phase, shown as the scene needs it.
function PhaseFigure({ phase, frame, circle }) {
  if (!frame) return <p>This step does not run for the current input.</p>
  if (phase === 'angle') {
    return <>
      <Disk circle={circle} ray={{ angle: frame.angle, length: 1 }} label="Direction chosen by the angle" />
      <p>Angle unit {fmt(frame.angleUnit)} × 2π = {fmt(frame.angle)} radians.</p>
    </>
  }
  if (phase === 'radius') {
    return <>
      <Disk circle={circle} ray={{ angle: frame.angle, length: Math.sqrt(frame.radiusUnit) }} dashedFraction={frame.radiusUnit} label="Radius from the square root" />
      <p>Dashed ring: u = {fmt(frame.radiusUnit)} (uniform radius). Solid ray: sqrt(u) = {fmt(Math.sqrt(frame.radiusUnit))}, so r = {fmt(frame.r)}.</p>
    </>
  }
  return <>
    <Disk circle={circle} ray={{ angle: frame.angle, length: frame.r / circle.radius }} points={[{ x: frame.x, y: frame.y }]} label="Point placed from angle and radius" />
    <p>x = {fmt(frame.x)}, y = {fmt(frame.y)}.</p>
  </>
}

// Implementation: the frame for one pseudocode line, with the disk state at that moment.
function ImplFigure({ frame, circle, points }) {
  return <>
    <p>{frame.message}</p>
    <Disk circle={circle} points={points} ray={frame.angle !== null && frame.r !== null ? { angle: frame.angle, length: frame.r / circle.radius } : null} label="Implementation state" />
  </>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const title = scene.title
  const line = IMPL_LINES[scene.id]
  if (line) {
    const frames = run.frames.filter(frame => frame.activeLine === line)
    return frames.map(frame => ({ title, narration: `${IMPL_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const phase = PHASE_SCENES[scene.id]
  if (phase) {
    const frames = run.frames.filter(frame => frame.phase === phase)
    return frames.map(frame => ({ title, narration: `${SCENE_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title, narration: text }] : []
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id
  const circle = run?.input ?? DEFAULT_CIRCLE
  const frames = run?.frames ?? []
  const lastPoints = frames.length ? frames[frames.length - 1].points : []

  if (id in IMPL_LINES) {
    const frame = beat?.frame ?? frames.find(frame => frame.activeLine === IMPL_LINES[id])
    if (!frame) return <p>This step does not run for the current input.</p>
    const pointsSoFar = frame.points ?? []
    return <>
      <p>{IMPL_TEXT[id]}</p>
      <ImplFigure frame={frame} circle={circle} points={pointsSoFar} />
    </>
  }

  if (id in PHASE_SCENES) {
    const frame = beat?.frame ?? frames.find(frame => frame.phase === PHASE_SCENES[id])
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <PhaseFigure phase={PHASE_SCENES[id]} frame={frame} circle={circle} />
    </>
  }

  if (id === 'req-uniform-area') return <>
    <p>{SCENE_TEXT[id]}</p>
    <UniformAreaFigure circle={circle} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Disk circle={circle} points={lastPoints} label="Disk with all returned points" />
    <p>Circle: radius {circle.radius}, centre ({circle.xCenter}, {circle.yCenter}). Returned points: {lastPoints.length}.</p>
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
