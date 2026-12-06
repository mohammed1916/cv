// Scenes for the guided story. Every picture is drawn from the same word or trace frame the walkthrough uses.
import { edgeScenes, substringsOf } from './learningSteps.js'
import { buildTrace, parseInput } from './algorithm.js'
export { getLearningSteps } from './learningSteps.js'

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' }
const hotChip = { ...chip, fontWeight: 700, background: 'var(--primary)', color: 'var(--on-primary, #fff)' }
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }
const LETTERS = 'abcdefghij'
const DEMO = 'cdcd'

// Prefix parity mask after each letter, computed the same way as the solver.
const prefixMasks = word => {
  let mask = 0
  return [...word].map(ch => { mask ^= 1 << (ch.charCodeAt(0) - 97); return mask })
}
const bitString = mask => mask.toString(2).padStart(10, '0')

function WordStrip({ word, at = -1 }) {
  return <div style={row} aria-label="Word letters">{word.split('').map((ch, i) => <span key={i} style={i === at ? hotChip : chip}>{ch}</span>)}</div>
}

// The ten parity bits as cells labelled a to j. A set cell means that letter has an odd count so far.
function MaskCells({ mask, flip = -1, label = 'Parity mask' }) {
  return <div aria-label={label} style={{ ...row, gap: 4 }}>
    {[...LETTERS].map((letter, bit) => {
      const on = ((mask >> bit) & 1) === 1
      return <span key={letter} style={{
        ...(bit === flip ? hotChip : chip), width: 26, textAlign: 'center',
        opacity: on ? 1 : 0.4,
      }} title={`bit ${bit} for ${letter}`}>{on ? '1' : '0'}<br />{letter}</span>
    })}
  </div>
}

// Every substring of the example, marked wonderful or not, with the answer the trace produces.
function ExampleSubstrings({ word }) {
  const rows = substringsOf(word)
  const answer = buildTrace(parseInput(word)).result
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <WordStrip word={word} />
    <ul aria-label="Substrings of the example" style={{ ...row, listStyle: 'none', padding: 0, margin: 0 }}>
      {rows.map(item => <li key={`${item.start}-${item.end}`} style={{ ...chip, opacity: item.wonderful ? 1 : 0.45 }}>{item.text}{item.wonderful ? ' ✓' : ''}</li>)}
    </ul>
    <output aria-label="Answer for this example">{`Wonderful substrings: ${answer}`}</output>
  </div>
}

// Prefix masks of a word, one row per position: the mask and how many earlier prefixes share it.
function PrefixTable({ word, upTo = word.length }) {
  const masks = prefixMasks(word)
  const seen = new Map([[0, 1]])
  const rows = masks.map((mask, i) => {
    const before = seen.get(mask) || 0
    seen.set(mask, before + 1)
    return { ch: word[i], mask, before }
  })
  return <table aria-label="Prefix masks" style={{ borderCollapse: 'collapse', margin: '0 auto' }}>
    <thead><tr><th>Position</th><th>Letter</th><th>Mask (a..j)</th><th>Earlier equal prefixes</th></tr></thead>
    <tbody>{rows.slice(0, upTo).map((r, i) => <tr key={i}>
      <td>{i + 1}</td><td style={chip}>{r.ch}</td><td style={chip}>{bitString(r.mask)}</td><td>{r.before}</td>
    </tr>)}</tbody>
  </table>
}

// Implementation scene: the state after one scan operation, drawn from the trace frame.
function ScanState({ step, word }) {
  const mask = parseInt(step.mask, 2)
  const flip = step.ch.charCodeAt(0) - 97
  const neighbours = [...LETTERS].map((letter, bit) => {
    const other = mask ^ (1 << bit)
    return { letter, bit, key: bitString(other), count: step.counts[bitString(other)] || 0 }
  })
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    {word && <WordStrip word={word} at={step.i} />}
    <p>Letter <span style={hotChip}>{step.ch}</span> flips bit {flip} (letter {LETTERS[flip]}), giving mask <code>{step.mask}</code>.</p>
    <MaskCells mask={mask} flip={flip} label="Mask after this letter" />
    <table aria-label="One bit apart lookups" style={{ borderCollapse: 'collapse' }}>
      <thead><tr><th>Flip</th><th>Mask looked up</th><th>Earlier prefixes</th></tr></thead>
      <tbody>{neighbours.map(n => <tr key={n.bit} style={{ background: n.bit === flip ? 'color-mix(in srgb, var(--primary) 18%, transparent)' : 'transparent' }}>
        <td>{n.letter}</td><td style={chip}>{n.key}</td><td>{n.count}</td>
      </tr>)}</tbody>
    </table>
    <table aria-label="Prefix mask update" style={{ borderCollapse: 'collapse' }}>
      <tbody>
        <tr><th scope="row">Equal earlier prefixes</th><td>{step.same}</td></tr>
        <tr><th scope="row">One bit apart</th><td>{step.oneOff}</td></tr>
        <tr><th scope="row">Running total</th><td>{step.answer}</td></tr>
      </tbody>
    </table>
  </div>
}

// Final table of mask counts, from the last trace frame.
function CountTable({ counts }) {
  const entries = Object.entries(counts)
  return <table aria-label="Mask counts" style={{ borderCollapse: 'collapse', margin: '0 auto' }}>
    <thead><tr><th>Mask</th><th>Prefixes with this mask</th></tr></thead>
    <tbody>{entries.map(([mask, count]) => <tr key={mask}><td style={chip}>{mask}</td><td>{count}</td></tr>)}</tbody>
  </table>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const word = run?.input?.word ?? DEMO
  const step = beat?.step

  if (edgeScenes[id] !== undefined) {
    const example = edgeScenes[id]
    if (example) return <ExampleSubstrings word={example} />
    return <p role="note">The input check rejects this case before any trace starts.</p>
  }
  if (id === 'input-output' || id === 'expected-answer') {
    if (!run) return null
    return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
      <WordStrip word={run.input.word} />
      {id === 'expected-answer' && <output aria-label="Expected answer">{`Answer: ${run.result}`}</output>}
    </div>
  }
  if (id === 'parity-idea') return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <WordStrip word={DEMO} />
    <ExampleSubstrings word={DEMO} />
  </div>
  if (id === 'prefix-masks') return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <WordStrip word={word} />
    <PrefixTable word={word} />
  </div>
  if (id === 'one-bit-rule') return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <MaskCells mask={0b0000000000} label="Empty prefix mask" />
    <MaskCells mask={0b0000000011} label="Mask for ab (both odd)" />
    <MaskCells mask={0b0000000001} label="Mask for a (one bit apart from ab)" />
    <p>The XOR of two masks marks the letters with odd counts between them: one set bit means exactly one odd letter.</p>
  </div>
  if (id === 'check-every-substring') return <ExampleSubstrings word={DEMO} />
  if (id === 'compare-every-prefix-pair') return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <WordStrip word={DEMO} />
    <PrefixTable word={DEMO} />
  </div>
  if (id === 'prefix-count-table' || id === 'chosen-strategy') {
    const frames = run ? run.frames : buildTrace(parseInput(DEMO)).frames
    const last = frames[frames.length - 1]
    return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
      <WordStrip word={run ? word : DEMO} />
      <CountTable counts={last.counts} />
    </div>
  }
  if (id === 'scan' && step) return <ScanState step={step} word={word} />
  if (id === 'done' && step) return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <CountTable counts={step.counts} />
    <output aria-label="Result">{`Answer: ${step.answer}`}</output>
  </div>
  return null
}
