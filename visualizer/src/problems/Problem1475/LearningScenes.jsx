import IndexedSequence from '../../components/shared/IndexedSequence'
import { StackLane } from '../../components/shared/AlgorithmStatePrimitives'
import { buildTrace } from './algorithm'
import { edgeInputs, discountSources } from './learningSteps'

export { getLearningSteps } from './learningSteps'

// Walkthrough example used when the current input has nothing to show for a concept scene.
const SAMPLE = buildTrace([7, 3, 5, 1, 6, 4])

// Use the current run when it has a discount to show; otherwise use the authored walkthrough example.
function sourceRun(run) {
  return run?.frames?.some(frame => frame.phase === 'discount') ? run : SAMPLE
}

function exampleNote(run, source) {
  return source === run ? 'Example: the current input.' : 'Example: the walkthrough input 7, 3, 5, 1, 6, 4.'
}

function cellStyle(hot) {
  return {
    minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
    border: '1px solid var(--border)', fontWeight: hot ? 700 : 400,
    background: hot ? 'var(--primary)' : 'var(--surface)', color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
  }
}

// The stack drawn bottom to top, with the top (or one chosen position) highlighted.
function StackCells({ title, stack, prices, hot = -1 }) {
  return <div aria-label={title} style={{ display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap', margin: '6px 0' }}>
    <span>{title}</span>
    {stack.length === 0 ? <small>empty</small> : stack.map(i => <span key={i} style={cellStyle(i === hot)}>{i}: {prices[i]}</span>)}
  </div>
}

// Before and after bars for each price. Filled bars are the items that received a discount.
function PriceBars({ prices, result, from }) {
  const top = Math.max(...prices, 1)
  const bar = value => Math.round((value / top) * 90)
  return <figure aria-label="Prices before and after discounts" style={{ margin: '8px 0' }}>
    <div style={{ display: 'flex', gap: 12, alignItems: 'flex-end', flexWrap: 'wrap' }}>
      {prices.map((price, i) => {
        const discounted = result[i] !== price
        return <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
          <div style={{ display: 'flex', gap: 3, alignItems: 'flex-end', height: 96 }}>
            <div title={`Full price ${price}`} style={{ width: 14, height: bar(price), border: '1px solid var(--border)', background: 'var(--surface)' }} />
            <div title={`Final price ${result[i]}`} style={{
              width: 14, height: bar(result[i]), border: '1px solid var(--border)',
              background: discounted ? 'var(--primary)' : 'var(--surface)',
            }} />
          </div>
          <span style={cellStyle(discounted)}>{i}</span>
          <small>{price} → {result[i]}</small>
          <small>{from[i] === undefined ? 'no discount' : `from ${from[i]}`}</small>
        </div>
      })}
    </div>
    <figcaption>Left bar: full price. Right bar: final price. Filled bars are items that received a discount.</figcaption>
  </figure>
}

function EdgeBars({ prices }) {
  const trace = buildTrace(prices)
  return <PriceBars prices={prices} result={trace.result} from={discountSources(trace)} />
}

// The moment the most prices are waiting on the stack.
function PendingPeak({ run }) {
  const source = sourceRun(run)
  const frame = source.frames.reduce((best, next) => (next.snapshot.stack.length > best.snapshot.stack.length ? next : best))
  const s = frame.snapshot
  return <section aria-label="Most waiting prices">
    <p><small>{exampleNote(run, source)} Shown at the moment the most prices are waiting.</small></p>
    <IndexedSequence label="Prices, with the waiting positions" length={s.prices.length}
      valueAt={i => `${s.prices[i]} → ${s.result[i]}`} active={s.current ?? -1}
      roleAt={i => (s.stack.includes(i) ? 'waiting' : '')} />
    <StackLane title="Waiting positions (stack, top last)" items={s.stack.map(i => `${i}: ${s.prices[i]}`)} />
  </section>
}

// The first check on the top of the stack: the top is compared with the current price before anything else.
function TopFirst({ run }) {
  const source = sourceRun(run)
  const s = source.frames.find(frame => frame.phase === 'discount').snapshot
  const before = [...s.stack, s.top]
  return <section aria-label="Checking the top first">
    <p><small>{exampleNote(run, source)}</small></p>
    <IndexedSequence label="Current price" length={s.prices.length}
      valueAt={i => `${s.prices[i]}`} active={s.current} roleAt={() => ''} />
    <StackCells title="Stack before the check (top last)" stack={before} prices={s.prices} hot={s.top} />
    <p>The top, position {s.top} with price {s.prices[s.top]}, is checked against the current price {s.prices[s.current]} first.</p>
  </section>
}

// One match: the position leaves the stack the moment its discount is applied.
function FirstMatch({ run }) {
  const source = sourceRun(run)
  const s = source.frames.find(frame => frame.phase === 'discount').snapshot
  const before = [...s.stack, s.top]
  return <section aria-label="Removing the first match">
    <p><small>{exampleNote(run, source)}</small></p>
    <StackCells title="Before the match (top last)" stack={before} prices={s.prices} hot={s.top} />
    <StackCells title="After the match leaves (top last)" stack={s.stack} prices={s.prices} />
    <p>Position {s.top} now has final price {s.result[s.top]}, and it is never checked again.</p>
  </section>
}

// Brute force: how many checks each position's scan makes before it stops.
function ScanCounts({ prices }) {
  const n = prices.length
  const checks = prices.map((price, i) => {
    let j = i + 1
    while (j < n && prices[j] > price) j++
    return (j < n ? j : n - 1) - i
  })
  const total = checks.reduce((sum, count) => sum + count, 0)
  return <section aria-label="Scan checks per position">
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {prices.map((price, i) => <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
        <span style={cellStyle(false)}>{price}</span>
        <small>position {i}</small>
        <small>{checks[i]} {checks[i] === 1 ? 'check' : 'checks'}</small>
      </div>)}
    </div>
    <p>Each scan stops at its first match, so these checks add up to {total}. A list with no matches makes every scan run to the end.</p>
  </section>
}

// Right-to-left: candidates larger than the current price are removed; the one left on top is the discount.
function rightToLeftSteps(prices) {
  const steps = []
  const stack = []
  for (let i = prices.length - 1; i >= 0; i--) {
    const before = [...stack]
    while (stack.length && prices[stack[stack.length - 1]] > prices[i]) stack.pop()
    steps.push({ i, before, found: stack.length ? stack[stack.length - 1] : undefined })
    stack.push(i)
  }
  return steps
}

function RightToLeft({ prices }) {
  return <ol aria-label="Right-to-left steps">
    {rightToLeftSteps(prices).map(step => <li key={step.i}>
      <StackCells title={`Position ${step.i}, price ${prices[step.i]}: candidates before removing`} stack={step.before} prices={prices} />
      <p><small>{step.found === undefined ? 'Nothing remains, so this position has no discount.' : `Position ${step.found} is left on top, so it is the discount.`}</small></p>
    </li>)}
  </ol>
}

// Jump chain: from the next position, skip along earlier answers until a price is equal or lower.
function jumpChain(prices, i) {
  const n = prices.length
  const nextLower = k => { let j = k + 1; while (j < n && prices[j] > prices[k]) j++; return j }
  const visited = []
  let j = i + 1
  while (j < n && prices[j] > prices[i]) { visited.push(j); j = nextLower(j) }
  return { visited, match: j < n ? j : undefined }
}

function JumpChain({ prices }) {
  const n = prices.length
  let pick = { i: 0, ...jumpChain(prices, 0) }
  for (let i = 1; i < n; i++) {
    const chain = jumpChain(prices, i)
    if (chain.visited.length > pick.visited.length) pick = { i, ...chain }
  }
  const { i, visited, match } = pick
  const labelAt = k => (k === i ? 'current' : k === match ? 'match' : visited.includes(k) ? 'jumped' : '')
  return <section aria-label="Jump chain">
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {prices.map((price, k) => <div key={k} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
        <span style={cellStyle(k === match || visited.includes(k) || k === i)}>{price}</span>
        <small>{k}</small>
        <small>{labelAt(k)}</small>
      </div>)}
    </div>
    <p>{match === undefined
      ? `For position ${i}, the chain reaches the end without an equal or lower price.`
      : `For position ${i}, the chain visits ${visited.length} earlier answer ${visited.length === 1 ? 'jump' : 'jumps'} and stops at position ${match}.`}</p>
  </section>
}

// Stack moves: every position is pushed once and popped at most once.
function StackMoves({ run }) {
  const source = sourceRun(run)
  const n = source.input.length
  const pops = source.frames.filter(frame => frame.phase === 'discount').length
  return <section aria-label="Stack moves">
    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', margin: '6px 0' }}>
      {[['Pushes', n], ['Pops', pops], ['Total moves', n + pops]].map(([label, value]) => <div key={label} style={{
        border: '1px solid var(--border)', borderRadius: 8, padding: '6px 10px', background: 'var(--surface)',
      }}>
        <small>{label}</small>
        <div style={{ fontFamily: 'monospace', fontWeight: 700 }}>{value}</div>
      </div>)}
    </div>
    <IndexedSequence label="Each position is pushed once" length={n}
      valueAt={i => `${source.input[i]}`} active={-1} roleAt={() => ''} />
    <p><small>{exampleNote(run, source)} Pops never exceed pushes, so the total is at most 2n.</small></p>
  </section>
}

export default function LearningScenes({ scene, beat, run }) {
  const narration = <p>{beat?.narration}</p>

  if (edgeInputs[scene.id]) return <>{narration}<EdgeBars prices={edgeInputs[scene.id]} /></>

  // Implementation scenes: the trace snapshot for this one frame.
  const step = beat?.step
  if (step) {
    const s = step.snapshot
    return <>
      {narration}
      <IndexedSequence label="Prices, with the running result" length={s.prices.length}
        valueAt={i => `${s.prices[i]} → ${s.result[i]}`} active={s.current ?? -1}
        roleAt={i => (s.stack.includes(i) ? 'waiting' : '')} />
      <StackLane title="Waiting positions (stack, top last)" items={s.stack.map(i => `${i}: ${s.prices[i]}`)} />
    </>
  }

  // Problem scenes show the current run's prices and final prices.
  if ((scene.id === 'input-output' || scene.id === 'expected-result') && run) {
    return <>
      {narration}
      <IndexedSequence label="Prices, with the final price" length={run.input.length}
        valueAt={i => `${run.input[i]} → ${run.result[i]}`} active={-1} roleAt={() => ''} />
    </>
  }

  // Concept scenes: each one draws its idea from the example run.
  if (scene.id === 'intuition-pending') return <>{narration}<PendingPeak run={run} /></>
  if (scene.id === 'intuition-top-first') return <>{narration}<TopFirst run={run} /></>
  if (scene.id === 'intuition-first-match') return <>{narration}<FirstMatch run={run} /></>
  if (scene.id === 'alt-brute-force') return <>{narration}<ScanCounts prices={sourceRun(run).input} /></>
  if (scene.id === 'alt-right-to-left') return <>{narration}<RightToLeft prices={sourceRun(run).input} /></>
  if (scene.id === 'alt-jump-chain') return <>{narration}<JumpChain prices={sourceRun(run).input} /></>
  if (scene.id === 'select-stack') return <>{narration}<StackMoves run={run} /></>

  return narration
}
