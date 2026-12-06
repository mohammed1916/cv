// Guided-story scenes for Problem 751. Every picture and every narrated beat comes from the
// frames of the same run the walkthrough uses, so a scene always matches its code line.
import { toIp } from './algorithm.js'

const PHASES = ['start', 'block', 'done']
const BAR = { left: 10, width: 560, top: 28, height: 34 }

// Picks the frames a scene shows: by phase name in the id, by a trailing line number, or all frames.
function framesFor(run, scene) {
  const frames = run?.frames ?? []
  const id = String(scene?.id ?? scene?.phase ?? '')
  const phase = PHASES.find(name => id === name || id.includes(name))
  if (phase) return frames.filter(frame => frame.phase === phase)
  const line = id.match(/line\D*(\d+)$/)
  if (line) return frames.filter(frame => frame.activeLine === Number(line[1]))
  return frames
}

// Number of zero bits at the low end of an address: the alignment that limits the block size.
const trailingZeros = value => {
  if (value === 0) return 32
  let count = 0
  while (value % 2 === 0) { value /= 2; count += 1 }
  return count
}

// The whole range as one bar. Finished blocks are drawn as segments; the newest one is highlighted.
function RangeBar({ frame }) {
  const count = frame.count ?? 1
  const spans = frame.spans ?? []
  const scale = BAR.width / count
  const newest = frame.phase === 'block' ? spans.length - 1 : -1
  const covered = count - (frame.remaining ?? 0)
  return <svg role="img" aria-label="Address range and the blocks covering it" viewBox={`0 0 ${BAR.left * 2 + BAR.width} 100`} width="100%" style={{ maxWidth: 600, display: 'block', margin: '8px 0' }}>
    <text x={BAR.left} y={18} fontSize="11" fontFamily="monospace">{toIp(frame.first)}</text>
    <text x={BAR.left + BAR.width} y={18} fontSize="11" fontFamily="monospace" textAnchor="end">{toIp(frame.first + count - 1)}</text>
    <rect x={BAR.left} y={BAR.top} width={BAR.width} height={BAR.height} fill="var(--surface)" stroke="var(--border)" strokeDasharray="4 3" />
    {spans.map((span, index) => {
      const x = BAR.left + span.offset * scale
      const w = Math.max(span.size * scale, 1.5)
      const isNew = index === newest
      return <g key={index}>
        <rect x={x} y={BAR.top} width={w} height={BAR.height} fill={isNew ? 'var(--primary)' : 'var(--surface-strong, #94a3b8)'} stroke="var(--border)" />
        {w > 34 && <text x={x + w / 2} y={BAR.top + BAR.height / 2 + 4} textAnchor="middle" fontSize="11" fontFamily="monospace" fill={isNew ? '#fff' : 'currentColor'}>/{span.prefix}</text>}
      </g>
    })}
    {frame.remaining > 0 && <line x1={BAR.left + covered * scale} x2={BAR.left + covered * scale} y1={BAR.top - 4} y2={BAR.top + BAR.height + 4} stroke="var(--primary)" strokeWidth="2" />}
    <text x={BAR.left} y={BAR.top + BAR.height + 22} fontSize="11">{`${covered} of ${count} addresses covered by ${spans.length} block${spans.length === 1 ? '' : 's'}`}</text>
  </svg>
}

// The values the loop reads at this moment, named as in the code.
function VariableCards({ frame }) {
  const cards = [
    ['start', frame.remaining > 0 ? toIp(frame.cursor) : '—'],
    ['n (left)', String(frame.remaining)],
    ['low zero bits of start', frame.remaining > 0 ? String(trailingZeros(frame.cursor)) : '—'],
  ]
  if (frame.blockSize) cards.push(['size taken', `${frame.blockSize} → /${frame.prefix}`])
  return <dl aria-label="Variables" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '8px 0' }}>
    {cards.map(([name, value]) => <div key={name} style={{ border: '1px solid var(--border)', borderRadius: 6, padding: '4px 8px', minWidth: 90 }}>
      <dt style={{ fontSize: '0.75em' }}>{name}</dt>
      <dd style={{ margin: 0, fontFamily: 'monospace', fontWeight: 700 }}>{value}</dd>
    </div>)}
  </dl>
}

// Why the block stopped growing: the size test the inner loop failed.
function CompareBox({ compare }) {
  if (!compare) return null
  return <p aria-label="Why the block stopped growing" style={{ fontFamily: 'monospace' }}>
    {compare.left.label} ({compare.left.value}) {compare.op} {compare.right.label.toLowerCase()} ({compare.right.value}): <output>{compare.verdict}</output>
  </p>
}

export default function LearningScenes({ scene, run }) {
  if (!run) return <p>{scene?.title ?? 'Press Play to begin.'}</p>
  const frames = framesFor(run, scene)
  if (!frames.length) return <p><em>This step does not run for the current input.</em></p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.why}</p>
    <RangeBar frame={frame} />
    <VariableCards frame={frame} />
    <CompareBox compare={frame.compare} />
  </li>)}</ol>
}

// One beat per matching frame. The narration is the frame's own explanation plus the size test,
// so it cannot drift from the state the picture shows.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  return framesFor(run, scene).map(frame => ({
    title: frame.phase === 'block' ? `${scene?.title ?? 'Largest block'}: ${frame.blocks.at(-1)}` : (scene?.title ?? frame.message),
    narration: [frame.why, frame.compare?.verdict].filter(Boolean).join(' '),
    frame,
  }))
}

export const learningSceneIds = PHASES
