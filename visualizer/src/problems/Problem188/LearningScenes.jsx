// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses,
// or from an authored sample when the current input never reaches that step.
import { buildTrace, code, parseInput } from './algorithm.js'

const traceFor = text => buildTrace(parseInput(text))

// Authored sample inputs. Each one reaches the step its scene needs, so a scene never has to invent a trace.
const SAMPLES = {
  dp: '{"k":2,"prices":[3,2,6,5,0,3]}',
  greedy: '{"k":3,"prices":[2,4,1,5,3]}',
  trivial: '{"k":0,"prices":[5,4,3]}',
  falls: '{"k":1,"prices":[5,4,3,2]}',
}

// Scene order and stages. The guided tutorial wiring reads these; storyGuide.json is not changed here.
export const SCENES = [
  { id: 'input-output', title: 'Input and output', stage: 'problem' },
  { id: 'expected-answer', title: 'Expected answer', stage: 'problem' },
  { id: 'req-one-share', title: 'One share at a time', stage: 'requirements' },
  { id: 'req-pair-limit', title: 'The limit counts pairs', stage: 'requirements' },
  { id: 'edge-no-trade', title: 'Edge: nothing to trade', stage: 'requirements' },
  { id: 'edge-only-falls', title: 'Edge: prices only fall', stage: 'requirements' },
  { id: 'edge-cap-unbinding', title: 'Edge: the cap never binds', stage: 'requirements' },
  { id: 'intuition-best-buy', title: 'Best buy so far', stage: 'intuition' },
  { id: 'intuition-row-reuse', title: 'Each row uses the one before', stage: 'intuition' },
  { id: 'impl-guard', title: 'Guard: trivial cases', stage: 'implementation' },
  { id: 'impl-shortcut', title: 'Shortcut: add every rise', stage: 'implementation' },
  { id: 'impl-alloc', title: 'Allocate the table', stage: 'implementation' },
  { id: 'impl-row', title: 'Start row t', stage: 'implementation' },
  { id: 'impl-best', title: 'Update best', stage: 'implementation' },
  { id: 'impl-cell', title: 'Fill the cell', stage: 'implementation' },
  { id: 'impl-done', title: 'Return the answer', stage: 'implementation' },
]

export const GUIDED_TUTORIAL = {
  navigation: { type: 'connected-chain', allowStageJump: true, rememberProgress: true },
  stages: [
    { id: 'problem', label: 'Problem', title: 'Understand the problem', scenes: SCENES.filter(s => s.stage === 'problem') },
    { id: 'requirements', label: 'Requirements', title: 'Understand the requirements', scenes: SCENES.filter(s => s.stage === 'requirements') },
    { id: 'intuition', label: 'Intuition', title: 'Develop intuition', scenes: SCENES.filter(s => s.stage === 'intuition') },
    { id: 'implementation', label: 'Implementation', title: 'Follow the code', scenes: SCENES.filter(s => s.stage === 'implementation') },
  ],
}

// Narration for every scene. Each is kept to a few sentences; frame scenes add one line per frame.
const SCENE_TEXT = {
  'input-output': 'The input is a JSON object with an integer k and a list of daily prices. The output is the largest profit from at most k buy-then-sell pairs. If no profit is possible, the answer is 0.',
  'expected-answer': 'A pair means one buy followed later by one sell, and it counts once toward k. You may hold at most one share at a time, so a new buy must wait for the previous sell. Pairs can be chained one after another.',
  'req-one-share': 'You hold at most one share at a time, so you must sell before buying again. A buy has to happen on an earlier day than its sell. In this example the best single trade buys at 2 and sells at 6.',
  'req-pair-limit': 'The limit k counts completed buy-then-sell pairs, not days. A second pair can add profit when prices dip and then rise twice. The two results below use the same prices with different limits.',
  'edge-no-trade': 'With k = 0 no pair is allowed, so the answer is 0. With fewer than two days, no buy can be followed by a later sell. This case returns before any table is built.',
  'edge-only-falls': 'When prices only fall, every buy is followed by a lower sell, so no pair makes money. The table still runs, and the last cell stays at 0. This checks the logic when no buy ever beats the start.',
  'edge-cap-unbinding': 'Here k = 3 is at least floor(5 / 2) = 2, so the cap never limits the trades. The answer is the sum of every rise, which is the unlimited shortcut. The shortcut is only correct when the cap cannot bind.',
  'intuition-best-buy': 'best remembers the cheapest start for any earlier buy, so each new day needs only one comparison. The sell on day i uses that best buy price, with the profit held from earlier pairs in the row above.',
  'intuition-row-reuse': 'Row t reads only row t-1, so a program could keep just two rows. This visual keeps every row so each value can be checked against the row before it.',
  'impl-guard': 'The guard reads n and k first. If either one makes a trade impossible, it returns 0 before any table is built.',
  'impl-shortcut': 'When k is at least floor(n / 2), the loop adds each rise between neighbouring days to a running total.',
  'impl-alloc': 'The table gets one row per transaction count. Row 0 stays all zeros because zero transactions earn nothing.',
  'impl-row': 'Row t starts with best set to minus the first price, which is the buy on day 0.',
  'impl-best': 'Before day i is filled, best takes the better of the old best and a buy on day i-1 from the row above.',
  'impl-cell': 'The cell takes the larger of skipping day i and selling on day i at the best buy price.',
  'impl-done': 'The loop ends after the last row. The answer is the last cell of row k.',
}

// Frame filters. Each scene reads the frames that match its code line.
const isBest = f => f.phase === 'fill' && f.compare?.left?.label === 'Best so far'
const FRAME_SCENES = {
  'impl-guard': { test: f => f.mode === 'trivial', sample: 'trivial' },
  'impl-shortcut': { test: f => f.mode === 'greedy', sample: 'greedy' },
  'impl-alloc': { test: f => f.mode === 'dp' && f.phase === 'init', sample: 'dp' },
  'impl-row': { test: f => f.phase === 't-init', sample: 'dp' },
  'impl-best': { test: isBest, sample: 'dp' },
  'impl-cell': { test: f => f.phase === 'fill' && !isBest(f), sample: 'dp' },
  'impl-done': { test: f => f.phase === 'done', sample: 'dp' },
  'intuition-best-buy': { test: isBest, sample: 'dp' },
  'intuition-row-reuse': { test: f => f.phase === 't-init', sample: 'dp' },
}

// Frames for one scene. Uses the current run when it reaches the step, otherwise the authored sample.
function framesFor(id, run) {
  const info = FRAME_SCENES[id]
  const own = run.frames.filter(info.test)
  if (own.length) return { frames: own, fromSample: false }
  return { frames: traceFor(SAMPLES[info.sample]).frames.filter(info.test), fromSample: true }
}

// The pseudocode line that a frame executes. The trace's activeLine is not used because it is off on some guard frames.
function codeLineFor(frame) {
  if (frame.mode === 'trivial') return 3
  if (frame.mode === 'greedy') return 4
  if (frame.phase === 'init') return 5
  if (frame.phase === 't-init') return 7
  if (frame.phase === 'fill') return isBest(frame) ? 9 : 10
  return 11
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  if (FRAME_SCENES[scene.id]) {
    const { frames, fromSample } = framesFor(scene.id, run)
    return frames.map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.message}`, frame, fromSample }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text, fromSample: false }] : []
}

// Price chart as tiles, with an optional caption under chosen days.
function PriceStrip({ prices, marks = {} }) {
  return <div aria-label="Daily prices" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {prices.map((price, day) => <span key={day} style={{
      minWidth: 40, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
      border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center',
      background: marks[day] ? 'var(--primary)' : 'var(--surface)', color: marks[day] ? 'var(--on-primary, #fff)' : 'var(--text)',
    }}>
      <small>day {day}</small>
      <span style={{ fontWeight: 700 }}>{price}</span>
      {marks[day] && <small>{marks[day]}</small>}
    </span>)}
  </div>
}

// The pseudocode with the executed line highlighted.
function CodeLine({ line }) {
  return <pre aria-label="Pseudocode" style={{ fontSize: 12, margin: '8px 0', overflowX: 'auto' }}>
    {code.map((text, index) => <div key={index} style={{
      background: index + 1 === line ? 'var(--primary)' : 'transparent',
      color: index + 1 === line ? 'var(--on-primary, #fff)' : 'var(--text)',
      fontWeight: index + 1 === line ? 700 : 400,
    }}>{text}</div>)}
  </pre>
}

// Input prices with the answer. Used by the problem stage.
function Outcome({ run }) {
  return <>
    <PriceStrip prices={run.input.prices} />
    <p>k = {run.input.k}. Result for the current input: <output>{run.result}</output></p>
  </>
}

// Authored sample outcome for edge scenes.
function SampleOutcome({ sampleKey }) {
  const sample = traceFor(SAMPLES[sampleKey])
  return <section aria-label="Sample run">
    <PriceStrip prices={sample.input.prices} />
    <p>k = {sample.input.k}. Result for this sample: <output>{sample.result}</output></p>
  </section>
}

// The limit comparison: the same prices with k = 1 and k = 2.
function PairLimitCompare() {
  const prices = [3, 2, 6, 1, 4]
  const one = traceFor(JSON.stringify({ k: 1, prices })).result
  const two = traceFor(JSON.stringify({ k: 2, prices })).result
  return <section aria-label="Pair limit comparison">
    <PriceStrip prices={prices} />
    <p>With k = 1: <output>{one}</output>. With k = 2: <output>{two}</output>.</p>
  </section>
}

// A fixed trade: buy on day 1 at 2 and sell on day 2 at 6, with one share held at a time.
function OneShareStrip() {
  return <PriceStrip prices={[3, 2, 6, 5]} marks={{ 1: 'buy', 2: 'sell' }} />
}

// The table of rows filled so far. The active cell is highlighted and pending cells are dimmed.
function DpTable({ frame }) {
  const rows = [...frame.doneRows, ...(frame.curRow ? [frame.curRow] : [])]
  const cell = { minWidth: 28, textAlign: 'center', padding: '4px 6px', border: '1px solid var(--border)', fontFamily: 'monospace' }
  return <div style={{ overflowX: 'auto' }}>
    <table aria-label="DP table" style={{ borderCollapse: 'collapse', fontSize: 12 }}>
      <thead><tr><th style={cell}>t</th>{frame.prices.map((_, i) => <th key={i} style={cell}>{i}</th>)}</tr></thead>
      <tbody>{Array.from({ length: frame.k + 1 }, (_, t) => <tr key={t}>
        <th style={cell}>{t}</th>
        {frame.prices.map((_, i) => {
          const value = rows[t]?.[i]
          const active = t === frame.t && i === frame.i
          return <td key={i} style={{
            ...cell,
            background: active ? 'var(--primary)' : value == null ? 'var(--surface)' : 'transparent',
            color: active ? 'var(--on-primary, #fff)' : value == null ? 'var(--text-muted)' : 'var(--text)',
            fontWeight: active ? 700 : 400,
          }}>{value == null ? '·' : value}</td>
        })}
      </tr>)}</tbody>
    </table>
  </div>
}

// The unlimited shortcut: rises up to the current day are highlighted, with the running total.
function ShortcutView({ frame }) {
  const i = frame.i ?? 0
  return <section aria-label="Shortcut">
    <PriceStrip prices={frame.prices} marks={{ [i]: 'today' }} />
    <p>Running total: <output><b>{frame.profit ?? 0}</b></output></p>
  </section>
}

// Best-so-far comparison for one fill step.
function BestCompare({ frame }) {
  const { left, right } = frame.compare
  return <section aria-label="Best comparison">
    <p>{left.label}: <output>{left.value}</output>. {right.label}: <output>{right.value}</output>.</p>
    <p><em>{frame.compare.verdict}</em></p>
  </section>
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id

  if (FRAME_SCENES[id]) {
    const frame = beat?.frame ?? framesFor(id, run).frames[0]
    if (!frame) return <p>This step does not run for the current input.</p>
    const fromSample = beat ? beat.fromSample : framesFor(id, run).fromSample
    return <>
      <p>{SCENE_TEXT[id]}</p>
      {fromSample && <p><em>Authored sample: the current input does not reach this step.</em></p>}
      <CodeLine line={codeLineFor(frame)} />
      {frame.mode === 'greedy' ? <ShortcutView frame={frame} /> : <DpTable frame={frame} />}
      {frame.compare && frame.mode === 'dp' && <BestCompare frame={frame} />}
      <p><small>{frame.why}</small></p>
    </>
  }

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-one-share') return <>
    <p>{SCENE_TEXT[id]}</p>
    <OneShareStrip />
  </>

  if (id === 'req-pair-limit') return <>
    <p>{SCENE_TEXT[id]}</p>
    <PairLimitCompare />
  </>

  if (id === 'edge-no-trade') return <>
    <p>{SCENE_TEXT[id]}</p>
    <SampleOutcome sampleKey="trivial" />
  </>

  if (id === 'edge-only-falls') return <>
    <p>{SCENE_TEXT[id]}</p>
    <PriceStrip prices={traceFor(SAMPLES.falls).input.prices} />
    <p>Result for this sample: <output>{traceFor(SAMPLES.falls).result}</output></p>
  </>

  if (id === 'edge-cap-unbinding') return <>
    <p>{SCENE_TEXT[id]}</p>
    <SampleOutcome sampleKey="greedy" />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
