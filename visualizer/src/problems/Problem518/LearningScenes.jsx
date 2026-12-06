// Scenes for the guided story. Every picture is drawn from frames of the same run the walkthrough uses.
import { code } from './algorithm.js'

const SCENE_TEXT = {
  'input-output': 'The input is an object with a non-negative amount and a list of distinct coin values. The output is the number of distinct multisets of coins that add up to the amount. A coin can be reused, and the order of coins does not create new combinations.',
  'expected-answer': 'The answer is dp[amount] after every coin has been processed. Each entry counts combinations, and the coins are handled one denomination at a time, so the same multiset is never counted twice.',
}

const CELL = {
  base: { minWidth: 46, padding: 5, borderRadius: 4, border: '2px solid var(--border)', display: 'flex', flexDirection: 'column', alignItems: 'center', background: 'var(--surface2)' },
  active: { background: '#dbeafe', borderColor: '#0284c7', color: '#0f172a', fontWeight: 700 },
  source: { background: '#e0f2fe', borderColor: '#7dd3fc', color: '#0f172a' },
  answer: { background: '#bae6fd', borderColor: '#027bba', color: '#0f172a', fontWeight: 700 },
}

// The code line the frame is executing, so the picture and the code line stay tied together.
function CodeLine({ line }) {
  const text = code[line - 1]
  if (!text) return null
  return <pre aria-label="Current code line" style={{ margin: '8px 0', fontFamily: 'monospace', fontSize: 13, background: 'var(--surface)', padding: '4px 8px', borderRadius: 6 }}>
    {text}
  </pre>
}

// The ways table. The active amount, the amount it reads from, and the answer are highlighted.
function WaysTable({ dp, active = -1, source = -1, answer = -1 }) {
  return <div aria-label="Ways table" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {dp.map((value, a) => {
      const style = a === answer ? CELL.answer : a === active ? CELL.active : a === source ? CELL.source : null
      return <div key={a} style={{ ...CELL.base, ...style, transform: a === active ? 'scale(1.1)' : undefined }}>
        <small style={{ fontSize: 10, color: 'var(--text-muted)' }}>dp({a})</small>
        <strong style={{ fontFamily: 'monospace', fontSize: 15 }}>{value}</strong>
      </div>
    })}
  </div>
}

// The coin chips. Coins before the current index are done, the current one is active.
function CoinChips({ coins, current, done }) {
  return <div aria-label="Coins" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '8px 0' }}>
    {coins.map((coin, index) => {
      const state = done || index < current ? 'done' : index === current ? 'active' : 'waiting'
      const style = state === 'active' ? CELL.active : state === 'done' ? CELL.source : null
      return <span key={index} style={{ ...CELL.base, ...style, padding: '8px 12px', fontFamily: 'monospace', fontWeight: 700 }}>
        {coin}<small style={{ fontFamily: 'system-ui', fontWeight: 400, fontSize: 10 }}>{state}</small>
      </span>
    })}
  </div>
}

function InitScene({ run, frame }) {
  return <>
    <CodeLine line={frame.activeLine} />
    <CoinChips coins={run.input.coins} current={-1} />
    <WaysTable dp={frame.dp} active={0} />
    <p>{frame.why}</p>
  </>
}

function CoinScene({ run, frame }) {
  return <>
    <CodeLine line={frame.activeLine} />
    <CoinChips coins={run.input.coins} current={frame.coinIndex} />
    <WaysTable dp={frame.dp} source={frame.coin} />
    <p>{frame.why}</p>
  </>
}

// The update for one amount: before + dp[a - coin] = after. The source is read from the same table row.
function CombineScene({ run, frame }) {
  const source = frame.dp[frame.a - frame.coin]
  const after = frame.dp[frame.a]
  const before = after - source
  return <>
    <CodeLine line={frame.activeLine} />
    <CoinChips coins={run.input.coins} current={frame.coinIndex} />
    <WaysTable dp={frame.dp} active={frame.a} source={frame.a - frame.coin} />
    {frame.compare && <p aria-label="Comparison">
      <strong>{frame.compare.left.label} {frame.compare.left.value} {frame.compare.op} {frame.compare.right.label} {frame.compare.right.value}</strong>: {frame.compare.verdict}
    </p>}
    {frame.compare?.op !== '>' && <p>dp[{frame.a}] = {before} + dp[{frame.a - frame.coin}] = {before} + {source} = {after}</p>}
    <p>{frame.why}</p>
  </>
}

function DoneScene({ run, frame }) {
  return <>
    <CodeLine line={frame.activeLine} />
    <WaysTable dp={frame.dp} answer={run.input.amount} />
    <p>{frame.why}</p>
    <p>Result: <output>{run.result}</output></p>
  </>
}

// Each frame of the phase becomes one step. The walkthrough narration is the frame's own explanation.
const PHASE_SCENES = { init: InitScene, coin: CoinScene, combine: CombineScene, done: DoneScene }

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  if (SCENE_TEXT[scene.id]) return [{ title: scene.title, narration: SCENE_TEXT[scene.id] }]
  return run.frames
    .filter(frame => frame.phase === scene.id)
    .map(frame => ({ title: scene.title, narration: frame.why, frame }))
}

export default function LearningScenes({ scene, run }) {
  if (SCENE_TEXT[scene.id]) return <>
    <p>{SCENE_TEXT[scene.id]}</p>
    <p>Result for the current input: <output>{run.result}</output></p>
  </>

  const Scene = PHASE_SCENES[scene.id]
  const frames = run.frames.filter(frame => frame.phase === scene.id)
  if (!Scene || !frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}><Scene run={run} frame={frame} /></li>)}</ol>
}
