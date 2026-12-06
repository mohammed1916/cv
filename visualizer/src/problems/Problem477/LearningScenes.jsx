// Guided-learning scenes for Problem 477. Every picture is drawn from the trace frames of the current run.
import { buildTrace } from './algorithm.js'

// Own small example for the pair idea (not from the problem statement).
const DEMO = [6, 1, 3]

const SCENE_TEXT = {
  init: 'Start with the array length and a total of 0. Nothing has been counted yet.',
  'pair-idea': 'Two numbers differ at a bit only when one has a 1 there and the other has a 0. The XOR of two numbers has a 1 exactly at the bits where they differ, so counting differing bits per pair gives the same total as counting column by column.',
  'bit-scan': 'Read one bit position across every number. The highlighted column is the bit being counted.',
  'bit-add': 'Every 1 in this column pairs with every 0, so the column adds ones × zeros differing pairs to the total.',
  done: 'All 32 bit columns are counted, so the running total is the answer.',
}

const FILTERS = {
  init: frame => frame.phase === 'init',
  'bit-scan': frame => frame.phase === 'count',
  'bit-add': frame => frame.phase === 'add',
  done: frame => frame.phase === 'done',
}

// Numbers in binary, one row each. The current bit column is outlined; the column values are shown when present.
function BitGrid({ nums, bit, column }) {
  const width = Math.max(bit === null ? 1 : bit + 1, ...nums.map(value => value.toString(2).length), 1)
  return <div aria-label="Numbers in binary" style={{ fontFamily: 'monospace', display: 'grid', gap: 4, maxHeight: 260, overflowY: 'auto' }}>
    {nums.map((value, index) => {
      const digits = value.toString(2).padStart(width, '0')
      return <div key={index} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <span style={{ minWidth: 48, textAlign: 'right', fontWeight: 700 }}>{value}</span>
        <span style={{ display: 'inline-flex', gap: 2 }}>{[...digits].map((digit, position) => {
          const current = width - 1 - position === bit
          const one = digit === '1'
          return <span key={position} style={{
            width: 16, textAlign: 'center', borderRadius: 4, border: current ? '2px solid #f59e0b' : '1px solid var(--border)',
            background: one ? 'var(--primary)' : 'var(--surface)', color: one ? 'var(--on-primary, #fff)' : 'var(--text)', fontWeight: current ? 700 : 400,
          }}>{digit}</span>
        })}</span>
        {column && <span style={{ minWidth: 16, fontWeight: 700 }}>{column[index]}</span>}
      </div>
    })}
  </div>
}

function FrameView({ frame, nums }) {
  return <li>
    <p>{frame.message}</p>
    {frame.bit !== null && <BitGrid nums={nums} bit={frame.bit} column={frame.column} />}
    {frame.ones !== null && <p>Ones {frame.ones} × zeros {frame.zeros}{frame.contribution !== null ? ` = ${frame.contribution}` : ''}.</p>}
    <p>Running total: <output>{frame.total}</output></p>
  </li>
}

// The demo pairs with their XOR. Each 1 in the XOR is one differing bit.
function PairIdea() {
  const pairs = []
  for (let i = 0; i < DEMO.length; i++) {
    for (let j = i + 1; j < DEMO.length; j++) {
      const xor = DEMO[i] ^ DEMO[j]
      pairs.push({ a: DEMO[i], b: DEMO[j], bits: xor.toString(2).padStart(3, '0'), count: [...xor.toString(2)].filter(d => d === '1').length })
    }
  }
  return <>
    <p>{SCENE_TEXT['pair-idea']}</p>
    <table aria-label="Demo pairs">
      <thead><tr><th>Pair</th><th>XOR</th><th>Differing bits</th></tr></thead>
      <tbody>{pairs.map(pair => <tr key={`${pair.a}-${pair.b}`}>
        <td>{pair.a} and {pair.b}</td>
        <td style={{ fontFamily: 'monospace' }}>{pair.bits}</td>
        <td>{pair.count}</td>
      </tr>)}</tbody>
    </table>
    <p>Sum over the pairs: <output>{pairs.reduce((sum, pair) => sum + pair.count, 0)}</output>, the same as the column method gives: <output>{buildTrace(DEMO).result}</output>.</p>
  </>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (id === 'pair-idea') return <PairIdea />
  const filter = FILTERS[id]
  if (!filter) return <p>{SCENE_TEXT[id] ?? ''}</p>
  const frames = run.frames.filter(filter)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <>
    <p>{SCENE_TEXT[id]}</p>
    <ol>{frames.map((frame, index) => <FrameView key={index} frame={frame} nums={run.input} />)}</ol>
  </>
}

export function getLearningSteps({ scene, run }) {
  const text = SCENE_TEXT[scene.id]
  if (!text) return []
  const filter = FILTERS[scene.id]
  if (!filter) return [{ title: scene.title, narration: text }]
  if (!run) return []
  return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${text} ${frame.message}`, frame }))
}
