// Guided-story scenes for Problem 309. Every picture is drawn from the solver's frames (hold, sold, prices, reads),
// so each scene matches the line of code it narrates.
import { buildTrace, parseInput } from './algorithm.js'

// Own sample inputs. The first has enough days for a cooldown look-back; the others cover edge behaviour.
const COOLDOWN_SAMPLE = '[2, 4, 1, 3, 6]'
const ONE_DAY_INPUT = '[5]'
const FALLING_INPUT = '[6, 5, 3, 1]'

const traceFor = input => buildTrace(parseInput(input))

// Implementation scenes: each one shows the frames of one kind of decision in the solver.
const FRAME_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-keep-or-buy': frame => frame.phase === 'buy',
  'impl-cooldown-lookback': frame => frame.phase === 'buy' && frame.day >= 2,
  'impl-keep-or-sell': frame => frame.phase === 'sell',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Day 0 starts the holding row at minus the first price, and the sold row at 0 because nothing has been sold yet.',
  'impl-keep-or-buy': 'For each later day, hold keeps yesterday\'s value or buys today. The comparison decides which one stays.',
  'impl-cooldown-lookback': 'A buy must look back two days, not one. The sale from two days back is the last one allowed, because yesterday was the cooldown day.',
  'impl-keep-or-sell': 'For each day, sold keeps the best earlier sale or sells today from yesterday\'s holding. The larger value stays.',
  'impl-done': 'The loop has finished, so the last sold value is the answer.',
}

// Edge inputs, each tied to an edge scene id.
const EDGE_INPUTS = {
  'edge-one-day': ONE_DAY_INPUT,
  'edge-falling-prices': FALLING_INPUT,
}

const TEXT = {
  'input-output': 'The input is a list of daily share prices. The output is the most profit you can make. You may hold at most one share, and after you sell you must skip one day before buying again.',
  'expected-answer': 'The answer is the best total profit over all allowed sequences of buys and sells. Doing nothing is allowed and gives 0.',
  'req-cooldown': 'If you sell on one day, the next day is a cooldown day and you cannot buy. The earliest you can buy again is two days after the sale.',
  'intuition-two-rows': 'Two running rows are enough. One row tracks the best profit while holding a share, and the other tracks the best profit right after selling. Each day only needs values from the day before or two days before.',
  'edge-one-day': 'With one price there is nothing to sell after buying, so the answer is 0. The code returns before any row is built.',
  'edge-falling-prices': 'When prices only fall, every buy loses money, so the best choice is to do nothing. The sold row stays at 0 all the way through.',
  'chosen-strategy': 'Keeping two rows gives one pass with O(n) time. The cooldown is handled by looking two days back for a buy.',
}

const cellStyle = (base, extra) => ({
  minWidth: 40, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
  border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center',
  background: 'var(--surface)', color: 'var(--text)', ...base, ...extra,
})

const TODAY = { outline: '2px solid var(--primary)', fontWeight: 700 }
const READ = { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }

function Strip({ label, cells }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {cells.map((cell, index) => <span key={index} style={cellStyle({}, cell.style)}>
      <small style={{ fontSize: '0.7em' }}>{cell.caption}</small>
      <span>{cell.value === null || cell.value === undefined ? '—' : cell.value}</span>
    </span>)}
  </div>
}

function isRead(frame, array, index) {
  return Boolean(frame?.reads?.some(read => read.array === array && read.index === index))
}

// The DP row with the cells the current step reads and the cell it writes shown in a different colour.
function DpRow({ label, values, frame, array, prefix }) {
  return <section aria-label={label}>
    <p><strong>{label}</strong></p>
    <Strip label={label} cells={values.map((value, index) => {
      const style = {}
      if (index === frame.day) Object.assign(style, TODAY)
      if (isRead(frame, array, index)) Object.assign(style, READ)
      return { value, caption: `${prefix}${index}`, style }
    })} />
  </section>
}

function PriceRow({ prices, today }) {
  return <Strip label="Prices" cells={prices.map((price, index) => ({
    value: price,
    caption: `day ${index}`,
    style: index === today ? TODAY : {},
  }))} />
}

// Frames of the solver for implementation scenes. Falls back to an authored sample when this run does not reach that kind of decision.
function framesFor(scene, run) {
  const test = FRAME_FILTERS[scene.id]
  const own = run?.frames?.filter(test) ?? []
  if (own.length) return own
  return traceFor(COOLDOWN_SAMPLE).frames.filter(test)
}

export function getLearningSteps({ scene, run }) {
  if (FRAME_FILTERS[scene.id]) {
    return framesFor(scene, run).map(frame => ({
      title: scene.title,
      narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`,
      frame,
    }))
  }
  if (EDGE_INPUTS[scene.id]) {
    return traceFor(EDGE_INPUTS[scene.id]).frames.map(frame => ({
      title: scene.title,
      narration: `${TEXT[scene.id]} ${frame.message}`,
      frame,
    }))
  }
  const text = TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

// The cooldown rule as a fixed timeline. It is an explanation of the rule, not a solver state.
function CooldownTimeline() {
  const labels = [
    { value: 'sell', caption: 'day 1', style: READ },
    { value: 'cooldown', caption: 'day 2', style: {} },
    { value: 'buy', caption: 'day 3', style: TODAY },
  ]
  return <Strip label="Cooldown timeline" cells={labels.map(label => ({ value: label.value, caption: label.caption, style: label.style }))} />
}

export default function Problem309LearningScene({ scene, beat, run }) {
  const frame = beat?.frame
  if (frame) {
    return <div>
      <PriceRow prices={frame.prices} today={frame.day} />
      <DpRow label="hold: best profit while holding" values={frame.hold} frame={frame} array="hold" prefix="h" />
      <DpRow label="sold: best profit after selling" values={frame.sold} frame={frame} array="sold" prefix="s" />
      {frame.compare && <p>
        {frame.compare.left.label} = <output>{frame.compare.left.value}</output>, {frame.compare.right.label} = <output>{frame.compare.right.value}</output>.
        {' '}{frame.compare.verdict}
      </p>}
      {frame.result !== null && <p>Maximum profit: <output>{frame.result}</output></p>}
      <p>{frame.message}</p>
    </div>
  }
  return <div>
    <PriceRow prices={run?.input ?? []} today={null} />
    {scene.id === 'req-cooldown' && <CooldownTimeline />}
    <p>{TEXT[scene.id] ?? scene.description ?? ''}</p>
  </div>
}
