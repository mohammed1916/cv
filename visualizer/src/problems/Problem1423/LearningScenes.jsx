// Scenes for the guided story. Pictures are drawn from the same run the walkthrough uses, or from an authored teaching deck.
import { edgeRun, edgeInvalid, edgeAnswers, swapTotals } from './learningSteps'
import { buildTrace, parseInput } from './algorithm'
export { getLearningSteps } from './learningSteps'

// Authored teaching deck, the same one offered in the input examples.
const TEACH = { cards: [4, 9, 2, 7, 5, 1], k: 3 }
const teach = buildTrace(TEACH)

const TONE = {
  plain: { background: 'var(--surface)', color: 'var(--text)' },
  taken: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  window: { background: 'var(--surface)', color: 'var(--text)', border: '2px dashed var(--primary)' },
  gone: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.4, textDecoration: 'line-through' },
  added: { background: 'var(--surface)', color: 'var(--text)', border: '2px solid var(--primary)', fontWeight: 700 },
}

// The row of cards. Each card gets a tone, and an optional small label underneath.
function Cards({ label, values, toneAt = () => 'plain', sub }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {values.map((value, i) => <figure key={i} style={{ margin: 0, textAlign: 'center' }}>
      <span style={{
        display: 'block', minWidth: 34, padding: '4px 6px', borderRadius: 6, fontFamily: 'monospace',
        border: '1px solid var(--border)', ...TONE[toneAt(i)],
      }}>{`${value}`}</span>
      {sub && <small style={{ display: 'block' }}>{sub(i)}</small>}
    </figure>)}
  </div>
}

// Bars for the total after each candidate split. The highlighted bar is the one kept.
function Bars({ values, labelAt, highlight }) {
  const lo = Math.min(0, ...values)
  const hi = Math.max(0, ...values)
  const span = hi - lo || 1
  return <div aria-label="Candidate totals" style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 130, margin: '8px 0' }}>
    {values.map((value, i) => {
      const height = 8 + Math.round(((value - lo) / span) * 90)
      return <figure key={i} style={{ margin: 0, textAlign: 'center' }}>
        <span style={{
          display: 'block', width: 34, height, borderRadius: '6px 6px 0 0', border: '1px solid var(--border)',
          background: i === highlight ? 'var(--primary)' : 'var(--surface)',
        }} />
        <small style={{ display: 'block' }}>{`${value}`}</small>
        <small style={{ display: 'block' }}>{labelAt ? labelAt(i) : ''}</small>
      </figure>
    })}
  </div>
}

// Totals of the candidate splits in a frame list: the take frame and every swap frame.
const candidates = frames => frames.filter(f => f.phase === 'take' || f.phase === 'swap').map(f => f.snapshot.total)
const bestAt = values => values.indexOf(Math.max(...values))
// A card is taken when it lies in the left block or the right block of a snapshot.
const inSet = (i, n, snap) => i < snap.leftCount || i >= n - snap.rightCount
const splitLabel = k => j => `${k - j}L ${j}R`

function EdgeScene({ id }) {
  const run = edgeRun(id)
  const { cards, k } = run.input
  const totals = swapTotals(run)
  const candidateTotals = candidates(run.frames)
  return <>
    <Cards label="Cards in a row" values={cards} toneAt={i => (i < k ? 'taken' : 'plain')} sub={i => `card ${i}`} />
    <p>Take {k} of {cards.length} cards. The totals checked by the swap loop are: {[run.frames[0].snapshot.total, ...totals].join(', ')}.</p>
    <Bars values={candidateTotals} labelAt={splitLabel(k)} highlight={bestAt(candidateTotals)} />
    <output aria-label="Answer">Answer: {edgeAnswers[id]}</output>
  </>
}

function SizeScene() {
  let message
  try { parseInput(JSON.stringify(edgeInvalid)); message = 'Accepted.' } catch (error) { message = error.message }
  const { cards, k } = edgeInvalid
  const slots = [...cards, ...Array.from({ length: Math.max(0, k - cards.length) }, () => '?')]
  return <>
    <Cards label="Cards and missing slots" values={slots} toneAt={i => (i < cards.length ? 'taken' : 'window')} sub={i => (i < cards.length ? 'card' : 'no card')} />
    <p>Example rejected by the parser:</p>
    <output aria-label="Parser message">{JSON.stringify(edgeInvalid)} gives: {message}</output>
  </>
}

// Before and after one swap, using the frame before it and the swap frame itself.
function SwapScene({ run }) {
  const cards = run.input.cards
  const n = cards.length
  const idx = run.frames.findIndex(frame => frame.phase === 'swap')
  const swap = run.frames[idx]
  const before = run.frames[idx - 1]
  const { removed, added } = swap.snapshot
  return <>
    <Cards label="Before the swap" values={cards} toneAt={i => (inSet(i, n, before.snapshot) ? 'taken' : 'plain')} sub={i => `card ${i}`} />
    <p>Before the swap the total is {before.snapshot.total}.</p>
    <Cards label="After the swap" values={cards} toneAt={i => (i === removed ? 'gone' : i === added ? 'added' : inSet(i, n, swap.snapshot) ? 'taken' : 'plain')} sub={i => (i === removed ? 'given back' : i === added ? 'taken' : '')} />
    <p>After the swap the total is {swap.snapshot.total}: the change is {cards[added]} minus {cards[removed]}.</p>
  </>
}

function BruteScene({ run }) {
  const { cards, k } = run.input
  const n = cards.length
  const rows = Array.from({ length: k + 1 }, (_, l) => {
    const left = cards.slice(0, l)
    const right = cards.slice(n - (k - l))
    return { l, left, right, sum: [...left, ...right].reduce((a, b) => a + b, 0) }
  })
  return <>
    <p>Each row is one split. Its cards are added directly.</p>
    <ol aria-label="Splits">{rows.map(row => <li key={row.l}>
      {row.l} from left and {k - row.l} from right: {[...row.left, ...row.right].join(' + ') || '0'} = {row.sum}
    </li>)}</ol>
  </>
}

function PrefixScene({ run }) {
  const cards = run.input.cards
  const pre = []
  let running = 0
  cards.forEach((c, i) => { running += c; pre[i] = running })
  const suf = []
  running = 0
  for (let i = cards.length - 1; i >= 0; i--) { running += cards[i]; suf[i] = running }
  return <>
    <Cards label="Left prefix sums" values={cards} toneAt={() => 'plain'} sub={i => `left ${pre[i]}`} />
    <Cards label="Right suffix sums" values={cards} toneAt={() => 'plain'} sub={i => `right ${suf[i]}`} />
    <p>Each sum is computed once, so every split is one subtraction or one lookup.</p>
  </>
}

function ComplementScene({ run }) {
  const cards = run.input.cards
  const n = cards.length
  const m = n - run.input.k
  const windowSum = s => cards.slice(s, s + m).reduce((a, b) => a + b, 0)
  let start = 0
  for (let s = 1; s + m <= n; s++) if (windowSum(s) < windowSum(start)) start = s
  const total = cards.reduce((a, b) => a + b, 0)
  const low = windowSum(start)
  return <>
    <Cards label="Smallest window" values={cards} toneAt={i => (i >= start && i < start + m ? 'window' : 'taken')} sub={i => `card ${i}`} />
    <p>The smallest window sums to {low}. The total {total} minus {low} is {total - low}, which is the answer.</p>
  </>
}

// One implementation scene shows the snapshot of the frame its beat came from, with the candidates so far.
function TraceScene({ run, beat }) {
  const step = beat?.step ?? run.frames.at(-1)
  const snap = step.snapshot
  const cards = run.input.cards
  const n = cards.length
  const k = run.input.k
  const totals = candidates(run.frames.slice(0, run.frames.indexOf(step) + 1))
  const highlight = step.phase === 'result' ? bestAt(totals) : totals.length - 1
  const toneAt = i => (i === snap.removed ? 'gone' : i === snap.added ? 'added' : inSet(i, n, snap) ? 'taken' : 'plain')
  return <>
    <Cards label="Cards in a row" values={cards} toneAt={toneAt} sub={i => `card ${i}`} />
    <p aria-label="Trace totals">Total: {snap.total} · best: {snap.best}</p>
    <Bars values={totals} labelAt={splitLabel(k)} highlight={highlight} />
  </>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const current = run ?? teach
  if (id === 'input-output') return <>
    <p>The input is one object: the card values and k. The output is one number, the best total.</p>
    <Cards label="Teaching deck" values={teach.input.cards} toneAt={i => (i < teach.input.k ? 'taken' : 'plain')} sub={i => `card ${i}`} />
    <output aria-label="Answer">Answer for this deck: {teach.result}</output>
  </>
  if (id === 'goal') return <>
    <p>Exactly k cards are taken, each from an end. The choice is how many come from the left.</p>
    <Cards label="Example split" values={teach.input.cards} toneAt={i => (i < 2 || i >= teach.input.cards.length - 1 ? 'taken' : 'plain')} sub={i => `card ${i}`} />
    <p>This example takes 2 from the left and 1 from the right.</p>
  </>
  if (id === 'why-window') return <>
    <p>Cards taken from the two ends leave one block in the middle.</p>
    <Cards label="Cards in a row" values={current.input.cards} toneAt={i => (inSet(i, current.input.cards.length, { leftCount: Math.floor(current.input.k / 2), rightCount: current.input.k - Math.floor(current.input.k / 2) }) ? 'taken' : 'window')} sub={i => `card ${i}`} />
  </>
  if (id === 'why-swap') return <>
    <p>A swap changes the total by the new card minus the returned card.</p>
    <SwapScene run={current} />
  </>
  if (id === 'why-best') {
    const totals = candidates(current.frames)
    return <>
      <p>The best of the k plus one splits is the answer.</p>
      <Bars values={totals} labelAt={splitLabel(current.input.k)} highlight={bestAt(totals)} />
    </>
  }
  if (id === 'alt-brute-force') return <>
    <p>Brute force sums every split directly: O(k squared) time.</p>
    <BruteScene run={current} />
  </>
  if (id === 'alt-prefix-sums') return <>
    <p>Prefix sums make each split one lookup: O(n) time and O(n) extra space.</p>
    <PrefixScene run={current} />
  </>
  if (id === 'alt-window') return <>
    <p>Subtracting the smallest window of n minus k cards from the total gives the same answer in O(n) time.</p>
    <ComplementScene run={current} />
  </>
  if (id === 'chosen-approach') {
    const totals = candidates(current.frames)
    return <>
      <p>Swap one card at a time and record the best: O(k) time and O(1) extra space.</p>
      <Bars values={totals} labelAt={splitLabel(current.input.k)} highlight={bestAt(totals)} />
    </>
  }
  if (id === 'edge-size-limits') return <SizeScene />
  if (id.startsWith('edge-')) return <EdgeScene id={id} />
  return <TraceScene run={current} beat={beat} />
}
