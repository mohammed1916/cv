// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { stockNarrative } from './stockNarrative.js'

const CHART = { left: 40, base: 170, height: 120, step: 46, bar: 30 }

const showPrice = value => (value === Infinity || value == null ? '∞' : String(value))

// Picks the frames a scene should show. Phase scenes use the phase name, line scenes use the code line.
function framesFor(run, scene) {
  const frames = run?.frames ?? []
  const id = String(scene?.id ?? '')
  const lineMatch = id.match(/(\d+)$/)
  if (stockNarrative.phases[id] || ['init', 'scan', 'done'].includes(id)) {
    const phase = id
    return frames.filter(frame => frame.phase === phase)
  }
  if (/line/.test(id) && lineMatch) {
    const line = Number(lineMatch[1])
    return frames.filter(frame => frame.activeLine === line)
  }
  return frames
}

// Resolves a narrative entry, which may be plain text or a function of the step.
function narrativeFor(entry, step) {
  if (!entry) return null
  return typeof entry === 'function' ? entry({ step }) : entry
}

// The day-by-day price chart. The current day, the stored buy day, and the best trade are highlighted.
function PriceChart({ run, frame }) {
  const prices = run.prices ?? run.input?.prices ?? []
  const n = prices.length
  const max = Math.max(...prices, 1)
  const width = CHART.left + n * CHART.step + 20
  const yFor = price => CHART.base - (price / max) * CHART.height
  const xFor = day => CHART.left + day * CHART.step + CHART.step / 2 - CHART.bar / 2
  const minLine = frame && frame.minPrice !== Infinity && frame.minPrice != null ? yFor(frame.minPrice) : null

  return <svg role="img" aria-label="Price chart" viewBox={`0 0 ${width} 200`} width="100%" style={{ maxWidth: width, display: 'block', margin: '8px 0' }}>
    {minLine != null && <line x1={CHART.left} x2={width - 10} y1={minLine} y2={minLine} stroke="var(--primary)" strokeDasharray="4 3" />}
    {prices.map((price, day) => {
      const isBuy = frame && frame.bestBuyDay === day
      const isSell = frame && frame.bestSellDay === day
      const isNow = frame && frame.i === day
      const fill = isNow ? 'var(--primary)' : isBuy || isSell ? 'var(--surface-strong, #94a3b8)' : 'var(--surface)'
      const top = yFor(price)
      return <g key={day}>
        <rect x={xFor(day)} y={top} width={CHART.bar} height={CHART.base - top} rx={4} fill={fill} stroke="var(--border)" />
        <text x={xFor(day) + CHART.bar / 2} y={top - 4} textAnchor="middle" fontSize="11" fontFamily="monospace">{price}</text>
        <text x={xFor(day) + CHART.bar / 2} y={CHART.base + 14} textAnchor="middle" fontSize="10">{day}</text>
        {isBuy && <text x={xFor(day) + CHART.bar / 2} y={CHART.base + 28} textAnchor="middle" fontSize="10">buy</text>}
        {isSell && <text x={xFor(day) + CHART.bar / 2} y={CHART.base + 28} textAnchor="middle" fontSize="10">sell</text>}
      </g>
    })}
  </svg>
}

// Shows the variables of one frame as small cards, the same names the code uses.
function VariableCards({ frame }) {
  const cards = [
    ['minPrice', showPrice(frame.minPrice)],
    ['maxProfit', String(frame.maxProfit)],
    ['price', frame.currentPrice == null ? '–' : String(frame.currentPrice)],
    ['price − minPrice', frame.prospectiveProfit == null ? '–' : String(frame.prospectiveProfit)],
  ]
  return <dl aria-label="Variables" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '8px 0' }}>
    {cards.map(([name, value]) => <div key={name} style={{ border: '1px solid var(--border)', borderRadius: 6, padding: '4px 8px', minWidth: 90 }}>
      <dt style={{ fontSize: '0.75em' }}>{name}</dt>
      <dd style={{ margin: 0, fontFamily: 'monospace', fontWeight: 700 }}>{value}</dd>
    </div>)}
  </dl>
}

// The comparison written as the code tests it, with the verdict underneath.
function CompareBox({ compare }) {
  if (!compare) return null
  return <p aria-label="Comparison" style={{ fontFamily: 'monospace' }}>
    {compare.left.label} ({compare.left.value}) {compare.op} {compare.right.label} ({compare.right.value}): <output>{compare.verdict}</output>
  </p>
}

// Every matching frame in order, so the scene shows how the state changes step by step.
function FrameTrail({ frames }) {
  if (!frames.length) return <p><em>This line does not run for the current input.</em></p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.why}</p>
    <p><small>{frame.message}</small></p>
  </li>)}</ol>
}

// The scene body: the narrative for the phase or line, then the chart and variables for the latest matching frame.
export default function LearningScenes({ scene, run }) {
  const matching = framesFor(run, scene)
  const latest = matching[matching.length - 1] ?? run?.frames?.[run.frames.length - 1]
  const id = String(scene?.id ?? '')
  const lineMatch = id.match(/(\d+)$/)
  const narrative = (stockNarrative.phases[id] ?? (lineMatch ? stockNarrative.lines[Number(lineMatch[1])] : null))
  const text = narrativeFor(narrative, latest)

  if (!run || !latest) return <p>{scene?.title ?? 'Press Play to begin.'}</p>

  return <>
    {text && <>
      <p>{text.why}</p>
      <p><strong>Achieved so far:</strong> {text.achieved}</p>
      <p><strong>Next:</strong> {text.next}</p>
    </>}
    <PriceChart run={run} frame={latest} />
    <VariableCards frame={latest} />
    <CompareBox compare={latest.compare} />
    <FrameTrail frames={matching} />
  </>
}

// Returns the authored steps for one scene, built from the same frames the scene draws.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const frames = framesFor(run, scene)
  if (!frames.length) return []
  return frames.map(frame => ({ title: scene.title, narration: frame.why ?? frame.message ?? '', frame }))
}
