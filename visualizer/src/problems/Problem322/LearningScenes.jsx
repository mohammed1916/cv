// Guided-learning scenes for Coin Change. Every picture is drawn from one frame of the same run the walkthrough uses.
// Scene IDs are exported so the guide wiring can list them; each scene shows one kind of trace frame.

// Scene IDs in teaching order. Each one maps to one phase of the trace.
export const SCENE_IDS = ['cc-start', 'cc-next-amount', 'cc-try-coin', 'cc-update', 'cc-done']

const PHASE_BY_SCENE = {
  'cc-start': 'init',
  'cc-next-amount': 'outer',
  'cc-try-coin': 'check_coin',
  'cc-update': 'update',
  'cc-done': 'done',
}

const TEXT = {
  'cc-start': 'Before any coin is tried, the table records the one fact that needs no coin: an amount of 0 takes 0 coins.',
  'cc-next-amount': 'Amounts are filled from smallest to largest, so every smaller amount already holds its final count.',
  'cc-try-coin': 'Each coin is tested against the current amount, and only a coin that does not overshoot can be used here.',
  'cc-update': 'The candidate reads the cell that is c less than the amount, adds one coin, and keeps the smaller of the two counts.',
  'cc-done': 'The last cell is the answer, and it stays infinity only when no mix of coins reaches the amount.',
}

const shown = value => (value === Infinity ? '∞' : value)

// One beat per matching frame. The narration is the authored line plus the frame's own message.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = PHASE_BY_SCENE[scene.id]
  const text = TEXT[scene.id]
  if (!phase || !text) return []
  return run.frames
    .filter(frame => frame.phase === phase)
    .map(frame => ({ title: scene.title, narration: `${text} ${frame.message}`, frame }))
}

const CELL = {
  base: { minWidth: 40, display: 'inline-flex', flexDirection: 'column', alignItems: 'center', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', fontFamily: 'monospace', background: 'var(--surface)', color: 'var(--text)' },
  current: { border: '2px solid #0ea5e9', background: '#dbeafe', color: '#0f172a' },
  read: { border: '2px dashed #a855f7' },
  written: { background: '#bbf7d0', borderColor: '#16a34a', color: '#0f172a' },
}

const COIN = {
  base: { padding: '4px 8px', borderRadius: 4, border: '1px solid var(--border)', fontFamily: 'monospace', fontWeight: 700 },
  current: { background: '#fde68a', color: '#78350f', borderColor: '#f59e0b' },
}

// Draws the coins, the dp row for this frame, and the one comparison the frame makes.
export default function CoinChangeLearningScene({ scene, beat, run }) {
  const frame = beat?.frame
  if (!run || !frame) return null
  const readIndex = frame.coin !== null && frame.a !== null && frame.coin <= frame.a ? frame.a - frame.coin : null
  const writtenIndex = frame.improved ? frame.a : null
  return <section aria-label={scene.title} style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 12 }}>
    <div aria-label="Coins" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      <span>coins</span>
      {run.input.coins.length === 0 ? <em>no coins</em> : run.input.coins.map((coin, index) => <span key={`${index}-${coin}`}
        style={{ ...COIN.base, ...(index === frame.coinIndex ? COIN.current : {}) }}>{coin}</span>)}
    </div>
    <div aria-label="dp table" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {frame.dp.map((value, index) => {
        const style = {
          ...CELL.base,
          ...(index === frame.a ? CELL.current : {}),
          ...(index === readIndex ? CELL.read : {}),
          ...(index === writtenIndex ? CELL.written : {}),
        }
        return <span key={index} style={style}>
          <small style={{ fontSize: 10 }}>{index}</small>
          <strong>{shown(value)}</strong>
        </span>
      })}
    </div>
    <div aria-label="Current values" style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      <span>amount a <b>{frame.a ?? '—'}</b></span>
      <span>coin c <b>{frame.coin ?? '—'}</b></span>
      <span>dp[a] before <b>{frame.before === null ? '—' : shown(frame.before)}</b></span>
      <span>dp[a − c] + 1 <b>{frame.candidate === null ? '—' : shown(frame.candidate)}</b></span>
    </div>
    {frame.compare && <p aria-label="Comparison">{shown(frame.compare.left.value)} {frame.compare.op} {shown(frame.compare.right.value)}: {frame.compare.verdict}</p>}
  </section>
}
