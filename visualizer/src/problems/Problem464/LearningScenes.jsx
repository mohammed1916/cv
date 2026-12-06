// Guided-learning scenes for Problem 464. Every picture is drawn from frames of the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

const SAMPLE_INPUT = '5, 8'
const MEMO_ROWS = 8

export const traceFor = input => buildTrace(parseInput(input))

// Each scene has narration (two to four sentences together with the frame reason) and an optional source:
// phases picks frames from the current run (or from an authored example run when example is given).
export const SCENES = [
  { id: 'input-output', title: 'Input and output', outcome: true, text: 'The input is two numbers: maxChoosableInteger, the largest number a player may take, and desiredTotal, the running total to reach. The output is true when the first player can force a win, and false otherwise. A target of zero or less is already met, so the answer is true.' },
  { id: 'expected-answer', title: 'Expected answer', outcome: true, text: 'Two players alternate taking an unused number from 1 to the maximum. The running total is the sum of every number taken so far, and whoever reaches the target first wins. The answer asks whether the first player has a plan that wins whatever the second player does.' },
  { id: 'req-numbers-pool', title: 'Each number is used once', phases: ['try'], text: 'Each number can be taken only once, so the pool of free numbers shrinks after every move. Struck numbers are used, and the highlighted number is the candidate being tried. Both players draw from the same pool.' },
  { id: 'req-running-total', title: 'The total follows the used set', phases: ['enter'], text: 'The running total is the sum of the used numbers, so it depends only on which numbers are used. Two different orders of the same numbers reach the same total. This is why the set of used numbers is enough to describe a position.' },
  { id: 'req-reach-target', title: 'A move that reaches the target', text: 'A move wins at once when the total after it reaches the target. The player does not need to think about the opponent in that case. The rest of the search only matters when no single move reaches the target.' },
  { id: 'edge-target-zero', title: 'Edge: target already met', example: '1, 0', phases: ['quick', 'done'], text: 'When the target is zero or less, the answer is true with no moves at all. The example 1, 0 has no move and returns true. The check is the first line of the function.' },
  { id: 'edge-unreachable', title: 'Edge: sum below target', example: '4, 11', phases: ['impossible', 'done'], text: 'If the sum of all the numbers is below the target, nobody can reach it. The function returns false before any search starts. The example 4, 11 has a sum of 10, which is below 11.' },
  { id: 'edge-first-move-wins', title: 'Edge: one move reaches the target', example: '10, 5', phases: ['winning_move'], text: 'A move that reaches the target at once wins, and the loop stops at that number. The example 10, 5 shows a number that reaches the target from the empty total. The rest of the numbers are not needed.' },
  { id: 'impl-checks', title: 'Checks before the search', phases: ['init_memo'], text: 'The function runs two checks before any search, comparing the target with zero and with the sum of all the numbers. If neither check decides the answer, the memo is created empty. The memo will hold one answer per used set.', memo: true },
  { id: 'impl-enter', title: 'Enter a position', phases: ['enter', 'memo_hit'], text: 'Each call receives the used set and the running total. A memo hit returns the stored answer at once, without trying numbers again. Otherwise the call starts trying unused numbers from 1 upward.' },
  { id: 'impl-try', title: 'Try a number', phases: ['try'], text: 'The loop tries each unused number in turn, from 1 up to the maximum. For each candidate, the total after taking it is compared with the target. The picture shows the candidate, the total it would reach, and the target.' },
  { id: 'impl-decide', title: 'Win, lose, or move on', phases: ['winning_move', 'losing_reply', 'reject'], text: 'After a candidate is tried, the function either finds a win or moves on. A winning move reaches the target at once or leaves the opponent with no winning reply. A reject means the opponent wins after that candidate, so the loop continues.' },
  { id: 'impl-store', title: 'Store the answer', phases: ['store_win', 'store_lose'], memo: true, text: 'The answer for this used set is written into the memo before the call returns. A stored win means the player to move can force a win. A stored loss means every unused number lets the opponent win.' },
  { id: 'impl-done', title: 'Return the answer', phases: ['done'], text: 'When the search for the empty used set finishes, its answer is the result. The first player can force a win exactly when the empty set is a win. The whole search returns that value.' },
]

const SCENES_BY_ID = Object.fromEntries(SCENES.map(scene => [scene.id, scene]))

// Frames for the phases a scene shows. Uses the current run when it has them, otherwise an authored run.
function framesFor(cfg, run) {
  const pick = frames => (frames ?? []).filter(frame => cfg.phases.includes(frame.phase))
  const own = pick(run?.frames)
  if (own.length) return own
  return pick((cfg.example ? traceFor(cfg.example) : traceFor(SAMPLE_INPUT)).frames)
}

export function getLearningSteps({ scene, run }) {
  const cfg = SCENES_BY_ID[scene.id]
  if (!cfg) return []
  if (!cfg.phases) {
    const tail = cfg.outcome && run ? ` For the current input the answer is ${run.result}.` : ''
    return [{ title: cfg.title, narration: `${cfg.text}${tail}` }]
  }
  return framesFor(cfg, run).map(frame => ({ title: cfg.title, narration: `${frame.why} ${frame.message}`, frame }))
}

const CHIP = { display: 'inline-block', minWidth: 26, textAlign: 'center', fontFamily: 'monospace', padding: '3px 5px', margin: 2, borderRadius: 6, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)' }

// The number pool: used numbers are struck through, the candidate is highlighted.
function Pool({ frame }) {
  const used = new Set(frame.used ?? [])
  return <div aria-label="Numbers" style={{ margin: '6px 0' }}>
    {Array.from({ length: frame.maxChoosable }, (_, i) => i + 1).map(n => {
      const style = used.has(n)
        ? { ...CHIP, opacity: 0.45, textDecoration: 'line-through' }
        : frame.candidate === n ? { ...CHIP, background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 } : CHIP
      return <span key={n} style={style}>{n}</span>
    })}
  </div>
}

// The running total as a bar against the target.
function TotalBar({ total, target }) {
  const percent = Math.min(100, Math.round((total / Math.max(target, 1)) * 100))
  return <div role="img" aria-label={`total ${total} of target ${target}`} style={{ height: 10, borderRadius: 5, background: 'var(--surface)', border: '1px solid var(--border)', margin: '6px 0' }}>
    <div style={{ width: `${percent}%`, height: '100%', borderRadius: 5, background: 'var(--primary)' }} />
  </div>
}

// The memo: each stored used set with its answer, shown for the frame.
function MemoTable({ frame }) {
  const numbers = Array.from({ length: frame.maxChoosable }, (_, i) => i + 1)
  const rows = (frame.memo ?? []).slice(0, MEMO_ROWS)
  if (!rows.length) return <p><em>the memo is empty</em></p>
  return <table aria-label="Memo" style={{ borderCollapse: 'collapse', margin: '6px 0' }}>
    <thead><tr><th style={{ textAlign: 'left', paddingRight: 12 }}>Used set</th><th style={{ textAlign: 'left' }}>Stored answer</th></tr></thead>
    <tbody>{rows.map(row => {
      const list = numbers.filter(n => row.mask & (1 << (n - 1)))
      return <tr key={row.mask}><td style={{ fontFamily: 'monospace', paddingRight: 12 }}>{list.length ? `{${list.join(', ')}}` : '{ }'}</td><td>{row.win ? 'win' : 'loss'}</td></tr>
    })}</tbody>
  </table>
}

function FrameView({ frame, memo }) {
  const compare = frame.compare
  return <div>
    <Pool frame={frame} />
    <TotalBar total={frame.total} target={frame.desiredTotal} />
    <p>Total {frame.total} against target {frame.desiredTotal}.</p>
    {compare && <p><output>{compare.left.label}: {compare.left.value} {compare.op} {compare.right.label}: {compare.right.value}.</output> {compare.verdict}</p>}
    {memo && <MemoTable frame={frame} />}
  </div>
}

export default function LearningScenes({ scene, run }) {
  const cfg = SCENES_BY_ID[scene.id]
  if (!cfg) return <p>{scene.title}</p>
  if (!cfg.phases) return <>
    <p>{cfg.text}</p>
    {cfg.outcome && run && <p>Result for the current input: <output>{String(run.result)}</output></p>}
  </>
  const beats = getLearningSteps({ scene, run })
  if (!beats.length) return <p>This step does not run for the current input.</p>
  return <>
    <p>{cfg.text}</p>
    <ol>{beats.map((beat, index) => <li key={index}>
      <p>{beat.frame.why}</p>
      <FrameView frame={beat.frame} memo={cfg.memo} />
    </li>)}</ol>
  </>
}
