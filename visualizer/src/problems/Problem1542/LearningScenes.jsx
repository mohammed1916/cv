// Scenes for the guided story. Every picture is drawn from the same trace the walkthrough uses.
import { getLearningSteps, EDGE_EXAMPLES } from './learningSteps.js'

export { getLearningSteps }

const bits = mask => (mask ?? 0).toString(2).padStart(10, '0')

// Prefix masks for every length 0..n, computed the same way as the solver (one XOR per digit).
function prefixMasks(input) {
  const out = [0]
  let mask = 0
  for (const ch of input) { mask ^= 1 << Number(ch); out.push(mask) }
  return out
}

// The table the solver holds just before processing end r: mask -> earliest index among prefixes 0..r-1.
function firstTable(masks, r) {
  const first = new Map()
  for (let k = 0; k < r; k++) if (!first.has(masks[k])) first.set(masks[k], k)
  return first
}

// Ten digit positions, each showing its bit in the current mask, so the single flipped bit is visible.
function BitBoard({ mask, flipped = -1 }) {
  return <div aria-label="Parity bits, digit 0 to 9" style={{ display: 'flex', gap: 4, fontFamily: 'monospace' }}>
    {Array.from({ length: 10 }, (_, d) => {
      const on = ((mask >> d) & 1) === 1
      return <div key={d} style={{
        width: 30, textAlign: 'center', padding: '4px 0', borderRadius: 6,
        border: `${d === flipped ? 2 : 1}px solid ${d === flipped ? 'var(--text)' : 'var(--border)'}`,
        background: on ? 'var(--primary)' : 'var(--surface)', color: on ? 'var(--on-primary, #fff)' : 'var(--text)',
      }}><div>{d}</div><small>{on ? 'odd' : 'even'}</small></div>
    })}
  </div>
}

// The input digits: the current end is outlined, and the span of the best piece is shaded.
function DigitRow({ input, r = -1, span = [0, 0] }) {
  return <div aria-label="Input digits" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', fontFamily: 'monospace' }}>
    {[...input].map((ch, i) => {
      const inBest = span[0] !== span[1] && i >= span[0] && i < span[1]
      return <div key={i} className="guided-learning__piece" style={{
        minWidth: 34, textAlign: 'center', padding: '4px 6px',
        border: `${i === r - 1 ? 2 : 1}px solid ${i === r - 1 ? 'var(--text)' : 'var(--border)'}`,
        background: inBest ? 'var(--surface2)' : 'transparent',
      }}><div>{ch}</div><small>{i}</small></div>
    })}
  </div>
}

// The mask stored at each prefix length, listed against the earliest index kept for it.
function PrefixMaskStrip({ run }) {
  const masks = prefixMasks(run.input)
  return <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', fontFamily: 'monospace' }}>
    {[...run.input].map((ch, i) => <div key={i} className="guided-learning__piece">
      <div>{ch}</div><small>{bits(masks[i + 1])}</small>
    </div>)}
  </div>
}

// One implementation frame: the digits, the mask, the eleven targets and the first-index table as of that frame.
function PhaseView({ run, step }) {
  const { r, mask, best, span, hits = [] } = step.snapshot
  const masks = prefixMasks(run.input)
  const first = firstTable(masks, r)
  const flipped = step.phase === 'prefix' && r >= 1 ? Number(run.input[r - 1]) : -1
  const targets = [mask, ...Array.from({ length: 10 }, (_, d) => mask ^ (1 << d))]
  return <>
    <DigitRow input={run.input} r={r} span={span} />
    <p>{`Current mask ${bits(mask)}, best length ${best}.`}</p>
    <BitBoard mask={mask} flipped={flipped} />
    {(step.phase === 'check' || step.phase === 'record') && <table style={{ marginTop: 8, fontFamily: 'monospace' }}>
      <thead><tr><th>Target mask</th><th>Earliest index</th><th>Length</th></tr></thead>
      <tbody>{targets.map((t, i) => {
        const at = first.get(t)
        return <tr key={i} style={{ fontWeight: at === undefined ? 400 : 700 }}>
          <td>{bits(t)}{i === 0 ? ' (same)' : ` (flip ${i - 1})`}</td>
          <td>{at === undefined ? 'none' : at}</td>
          <td>{at === undefined ? '-' : r - at}</td>
        </tr>
      })}</tbody>
    </table>}
    <ul>{hits.length
      ? hits.map(h => <li key={h.target}>{`Earlier prefix at ${h.start} gives length ${h.length}.`}</li>)
      : <li>{step.phase === 'check' ? 'No earlier prefix matches at this end.' : 'Nothing is recorded at this step.'}</li>}</ul>
  </>
}

// An edge example: the digits and the parity count that decides each one.
function EdgeView({ example }) {
  const counts = {}
  for (const ch of example.input) counts[ch] = (counts[ch] ?? 0) + 1
  return <>
    <p>Example input: <code>{example.input}</code>, answer {example.answer}.</p>
    <ul>{Object.entries(counts).map(([digit, count]) =>
      <li key={digit}>{`Digit ${digit}: ${count} ${count % 2 ? 'odd' : 'even'}`}</li>)}</ul>
  </>
}

export default function LearningScenes({ scene, run }) {
  if (scene.id.startsWith('phase-')) {
    const beats = getLearningSteps({ scene, run })
    return <>
      {beats.map((beat, i) => beat.step
        ? <PhaseView key={i} run={run} step={beat.step} />
        : <p key={i}>{beat.narration}</p>)}
    </>
  }
  const example = EDGE_EXAMPLES.find(e => e.sceneId === scene.id)
  if (example) return <EdgeView example={example} />
  return <>
    <DigitRow input={run.input} />
    <PrefixMaskStrip run={run} />
  </>
}
