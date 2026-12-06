// Scenes for the guided story. Every picture is drawn from the trace frames of the run the walkthrough uses,
// or from an authored sample run for the edge scenes.
import { buildTrace } from './algorithm.js'

// Stage layout for the guided tutorial. The shared wiring reads these ids.
export const GUIDED_STAGES = [
  { id: 'problem', label: 'Problem', title: 'Understand the problem', scenes: ['input-output', 'expected-answer'] },
  { id: 'requirements', label: 'Requirements', title: 'Understand the requirements', scenes: ['state-meaning', 'edge-one-price', 'edge-falling', 'edge-two-swings'] },
  { id: 'intuition', label: 'Intuition', title: 'Develop intuition', scenes: ['day-walk', 'order-matters'] },
  { id: 'alternatives', label: 'Alternatives', title: 'Explore approaches', scenes: ['alt-pairs', 'alt-table'] },
  { id: 'selection', label: 'Selection', title: 'Select an approach', scenes: ['chosen-strategy'] },
  { id: 'implementation', label: 'Implement', title: 'Build the solution', scenes: ['impl-start', 'impl-day', 'impl-buy1', 'impl-sell1', 'impl-buy2', 'impl-sell2', 'impl-finish'] },
]

// Authored sample inputs for the edge scenes. None of them is taken from a problem statement.
const EDGE_EXAMPLES = {
  'edge-one-price': { label: 'A single price', prices: [5] },
  'edge-falling': { label: 'Prices only fall', prices: [6, 5, 4, 1] },
  'edge-two-swings': { label: 'Two separate swings', prices: [2, 9, 1, 8, 0, 4] },
}

// Implementation scenes show the trace frames of one line group of the code.
const IMPLEMENTATION_PHASES = {
  'impl-start': ['init'],
  'impl-day': ['iterate'],
  'impl-buy1': ['buy1'],
  'impl-sell1': ['sell1'],
  'impl-buy2': ['buy2'],
  'impl-sell2': ['sell2'],
  'impl-finish': ['done'],
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Set both buy states to negative infinity, because nothing has been bought yet, and both sell states to 0, because no profit exists yet.',
  'impl-day': 'Read each price in order. The four updates that follow all use this price.',
  'impl-buy1': 'buy1 = max(buy1, -price). Buying today spends the price, so the candidate is the negative of the price. The higher cash balance is kept.',
  'impl-sell1': 'sell1 = max(sell1, buy1 + price). Selling today after the best first buy gives buy1 + price as the profit.',
  'impl-buy2': 'buy2 = max(buy2, sell1 - price). The second purchase starts from the profit already made by the first trade.',
  'impl-sell2': 'sell2 = max(sell2, buy2 + price). This is the profit after the second sale, and it is the best total seen so far.',
  'impl-finish': 'After the last price the function returns sell2, the best profit with at most two trades.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
const SCENE_TEXT = {
  'input-output': 'The input is a list of daily prices. You may complete at most two trades, where a trade is one buy followed by a later sell, and you can hold only one share at a time. The output is the largest total profit, and it is 0 when no sale can make a gain.',
  'expected-answer': 'The answer is the largest profit over every choice of at most two non-overlapping trades. The scan finds it by keeping the best value of four states as it reads the prices, so it never stores a list of trades.',
  'state-meaning': 'The scan keeps four numbers. buy1 is the best cash left after the first purchase, and sell1 is the best profit after the first sale. buy2 is the best cash after the second purchase, counting the profit from the first trade, and sell2 is the best profit after the second sale. The buys start at negative infinity because nothing is bought yet, and the sells start at 0.',
  'edge-one-price': 'With one price there is no later day to sell on, so no trade can make a profit. Every state keeps its starting value, and the answer is 0.',
  'edge-falling': 'Every later price is lower than the one before, so buying on any day and selling later always loses money. The scan keeps every sell state at 0, and the answer is 0.',
  'edge-two-swings': 'This input has two separate rises, one from 2 to 9 and one from 1 to 8. Two trades can take both of them, so the second buy is funded by the profit of the first trade. The sample shows how the buy2 state carries that profit forward.',
  'day-walk': 'Each day adds one row to the table. The row is the state after that day has updated all four values, and the next day starts from it. The last row holds the answer in sell2.',
  'order-matters': 'Within one day the four updates run in a fixed order: buy1, sell1, buy2, sell2. sell1 reads the buy1 value that was just updated for the same day. A buy and a sell on the same day therefore add zero profit, which is harmless, and the order never invents a gain.',
  'alt-pairs': 'One alternative tries every pair of buy and sell days, and then every pair of such trades that do not overlap. It is correct, but the number of combinations grows much faster than the number of prices.',
  'alt-table': 'Another method fills a table with one row per trade count and one column per day. That is also correct and runs in O(n) time for two trades, but it keeps a whole table. The four-state scan keeps only the current values.',
  'chosen-strategy': 'The four-state scan makes one pass over the prices and uses O(1) extra space. Each state matches one step of the trade count, so the code follows that structure directly.',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phases = IMPLEMENTATION_PHASES[scene.id]
  if (phases) {
    return run.frames.filter(frame => phases.includes(frame.phase)).map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

const fmt = value => (value === -Infinity || value === null || value === undefined ? '-∞' : String(value))
const STATE_KEYS = ['b1', 's1', 'b2', 's2']
const STATE_NAMES = { b1: 'buy1', s1: 'sell1', b2: 'buy2', s2: 'sell2' }

const CELL = {
  base: { minWidth: 34, minHeight: 34, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'monospace', borderRadius: 6, border: '1px solid var(--border)', boxSizing: 'border-box', padding: '2px 6px' },
  kept: { background: 'var(--surface)', color: 'var(--text)' },
  hot: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  current: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  beyond: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.45, borderStyle: 'dashed' },
}

// The prices in order. Days already read are plain, the current day is highlighted, and later days are dimmed.
function PriceStrip({ prices, current = -1 }) {
  return <div aria-label="Prices" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'flex-end', margin: '8px 0' }}>
    {prices.map((price, index) => {
      const state = index === current ? CELL.current : index < current ? CELL.kept : CELL.beyond
      return <div key={index} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
        <span style={{ ...CELL.base, ...state }}>{price}</span>
        <small>day {index}</small>
      </div>
    })}
  </div>
}

// The four running states at one frame. The state changed by this frame is highlighted and shows its old value.
function StateRow({ frame }) {
  return <div aria-label="Four states" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {STATE_KEYS.map(key => {
      const hot = frame.activeVar === key
      const changed = frame.prevStates && frame.prevStates[key] !== frame[key]
      return <span key={key} style={{ ...CELL.base, ...(hot ? CELL.hot : CELL.kept), flexDirection: 'column', padding: '6px 8px' }}>
        <small>{STATE_NAMES[key]}</small>
        <strong>{fmt(frame[key])}</strong>
        {changed && <small>was {fmt(frame.prevStates[key])}</small>}
      </span>
    })}
  </div>
}

// The comparison that decides one update, written from the frame's own values.
function CompareLine({ frame }) {
  const { compare } = frame
  return <p>{compare.left.label} {compare.left.value} {compare.op} {compare.right.label} {compare.right.value}. {compare.verdict}</p>
}

// Walks the frames for one kind of update, with the day's price, the four states and the comparison.
function Walk({ run, phases }) {
  const frames = run.frames.filter(frame => phases.includes(frame.phase))
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <PriceStrip prices={run.input.prices} current={frame.dayIndex} />
    <StateRow frame={frame} />
    {frame.compare && <CompareLine frame={frame} />}
    <p>{frame.message}</p>
  </li>)}</ol>
}

// One row per day, taken from the frame that ends that day.
function DayTable({ run }) {
  const rows = run.frames.filter(frame => frame.phase === 'sell2')
  if (!rows.length) return <p>No day was processed for the current input.</p>
  return <table>
    <thead><tr><th>Day</th><th>Price</th><th>buy1</th><th>sell1</th><th>buy2</th><th>sell2</th></tr></thead>
    <tbody>{rows.map(frame => <tr key={frame.dayIndex}>
      <td>{frame.dayIndex}</td><td>{frame.currentPrice}</td><td>{fmt(frame.b1)}</td><td>{frame.s1}</td><td>{fmt(frame.b2)}</td><td>{frame.s2}</td>
    </tr>)}</tbody>
  </table>
}

// The first same-day update: sell1 reads the buy1 value that the buy1 update has just set.
function OrderMatters({ run }) {
  const frame = run.frames.find(item => item.phase === 'sell1' && item.comparison)
  if (!frame) return <p>This comparison does not run for the current input.</p>
  return <>
    <PriceStrip prices={run.input.prices} current={frame.dayIndex} />
    <StateRow frame={frame} />
    <p>{frame.comparison.formula}</p>
  </>
}

function Outcome({ run }) {
  const last = run.frames[run.frames.length - 1]
  return <>
    <StateRow frame={last} />
    <p>Result for the current input: <output>{run.result}</output></p>
  </>
}

function EdgeExample({ id }) {
  const example = EDGE_EXAMPLES[id]
  const sample = buildTrace({ prices: example.prices })
  const last = sample.frames[sample.frames.length - 1]
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong>: prices = [{example.prices.join(', ')}]</p>
    <PriceStrip prices={example.prices} current={example.prices.length} />
    <StateRow frame={last} />
    <p>Result for this example: <output>{sample.result}</output></p>
  </section>
}

const SCENE_VISUALS = {
  'input-output': ({ run }) => <PriceStrip prices={run.input.prices} />,
  'expected-answer': Outcome,
  'state-meaning': ({ run }) => <StateRow frame={run.frames[0]} />,
  'day-walk': DayTable,
  'order-matters': OrderMatters,
  'chosen-strategy': Outcome,
}

export default function LearningScenes({ scene, run }) {
  if (!run) return null
  const text = SCENE_TEXT[scene.id] ?? IMPLEMENTATION_TEXT[scene.id]
  let visual = null
  if (EDGE_EXAMPLES[scene.id]) visual = <EdgeExample id={scene.id} />
  else if (IMPLEMENTATION_PHASES[scene.id]) visual = <Walk run={run} phases={IMPLEMENTATION_PHASES[scene.id]} />
  else if (SCENE_VISUALS[scene.id]) {
    const Visual = SCENE_VISUALS[scene.id]
    visual = <Visual run={run} />
  }
  return <div>
    {text && <p>{text}</p>}
    {visual}
  </div>
}
