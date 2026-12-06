// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace } from './algorithm.js'

// Authored sample used only when the current run never reaches a frame a scene needs.
const SAMPLE_NUMS = [1, 6, 2]

const BIT_ORDER = Array.from({ length: 31 }, (_, k) => 30 - k)
const SHOWN = 12

// Which trace frames each implementation scene shows.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-bit': frame => frame.phase === 'bit',
  'impl-prefixes': frame => frame.phase === 'prefixes',
  'impl-try': frame => frame.phase === 'try',
  'impl-keep': frame => frame.phase === 'keep',
  'impl-skip': frame => frame.phase === 'skip',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with best equal to 0, because no bit has been decided yet.',
  'impl-bit': 'Move to the next bit, which runs from 30 down to 0. Higher bits are already settled and stay as they are.',
  'impl-prefixes': 'Each number is shifted right by this bit, which keeps only the bits at and above it. Two numbers can differ at this bit only when their shifted values differ.',
  'impl-try': 'Set this bit in best to get a candidate. The candidate is reachable only if two prefixes XOR to the candidate shifted right by this bit.',
  'impl-keep': 'A partner prefix was found, so some pair of numbers reaches the candidate. The bit is kept and best takes the candidate value.',
  'impl-skip': 'No prefix has a partner, so no pair reaches the candidate. The bit stays 0 and best is unchanged.',
  'impl-done': 'Every bit from 30 down to 0 has been decided, so best holds the maximum XOR.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is a list of non-negative integers, each below 2^31. The output is the largest value that the XOR of two different positions can reach. The two positions must be different, so a number is never paired with itself.',
  'expected-answer': 'The answer is one number that is the XOR of some pair in the list. Every other pair gives a value no larger than it. The search never has to build the pairs themselves.',
  'req-bit-order': 'XOR decides each bit on its own, and a higher bit outweighs all the lower bits together. So the answer is built from bit 30 down to bit 0. Each bit is either kept as 1 or left as 0 before the next bit is considered.',
  'intuition-partner': 'For a prefix p, the partner that completes the candidate is p XOR target, where target is the candidate shifted right by the current bit. A set lookup answers whether that partner exists in one step. This replaces comparing every pair of numbers.',
}

// The distinct prefixes at this bit, in first-seen order, each with one number that has it.
function prefixesAt(nums, bit) {
  const first = new Map()
  for (const num of nums) {
    const prefix = num >> bit
    if (!first.has(prefix)) first.set(prefix, num)
  }
  return first
}

const binary = value => value.toString(2)

// All 31 bits of a value, from bit 30 down to bit 0. The focus bit is highlighted.
function BitRow({ value, focus, label }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 2, flexWrap: 'wrap', fontFamily: 'monospace', margin: '6px 0' }}>
    {BIT_ORDER.map(bit => {
      const digit = (value >> bit) & 1
      const hot = bit === focus
      return <span key={bit} title={`bit ${bit}`} style={{
        width: 15, textAlign: 'center', borderRadius: 4, border: '1px solid var(--border)', fontSize: '0.8em',
        background: hot ? 'var(--primary)' : 'var(--surface)',
        color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
        fontWeight: hot || digit ? 700 : 400, opacity: digit || hot ? 1 : 0.5,
      }}>{digit}</span>
    })}
  </div>
}

// The prefixes at the current bit. Each row is num shifted right by the bit.
function PrefixTable({ nums, bit }) {
  const first = prefixesAt(nums, bit)
  const rows = [...first.entries()].slice(0, SHOWN)
  return <div aria-label={`Prefixes at bit ${bit}`}>
    <table style={{ borderCollapse: 'collapse', fontFamily: 'monospace', fontSize: '0.9em' }}>
      <thead><tr><th style={{ textAlign: 'left', padding: '2px 8px' }}>number</th><th style={{ textAlign: 'left', padding: '2px 8px' }}>number &gt;&gt; {bit}</th><th style={{ textAlign: 'left', padding: '2px 8px' }}>prefix bits</th></tr></thead>
      <tbody>{rows.map(([prefix, num]) => <tr key={prefix}>
        <td style={{ padding: '2px 8px' }}>{num}</td>
        <td style={{ padding: '2px 8px' }}>{prefix}</td>
        <td style={{ padding: '2px 8px' }}>{binary(prefix)}</td>
      </tr>)}</tbody>
    </table>
    {first.size > SHOWN && <small>First {SHOWN} of {first.size} prefixes shown.</small>}
  </div>
}

// For each prefix, the partner it needs is prefix XOR target. A partner that is also a prefix completes a pair.
function PartnerCheck({ nums, bit, candidate, witness }) {
  const target = candidate / 2 ** bit
  const first = prefixesAt(nums, bit)
  const rows = [...first.keys()].slice(0, SHOWN)
  const witnessA = witness ? witness.a >> bit : null
  const witnessB = witness ? witness.b >> bit : null
  return <div aria-label="Partner check">
    <p>Target = candidate {candidate} shifted right by {bit} = <output>{target}</output>.</p>
    <table style={{ borderCollapse: 'collapse', fontFamily: 'monospace', fontSize: '0.9em' }}>
      <thead><tr>
        <th style={{ textAlign: 'left', padding: '2px 8px' }}>prefix p</th>
        <th style={{ textAlign: 'left', padding: '2px 8px' }}>partner p XOR {target}</th>
        <th style={{ textAlign: 'left', padding: '2px 8px' }}>partner present</th>
      </tr></thead>
      <tbody>{rows.map(prefix => {
        const partner = prefix ^ target
        const found = first.has(partner)
        const hot = prefix === witnessA || prefix === witnessB
        return <tr key={prefix} style={{ background: hot ? 'var(--primary)' : 'transparent', color: hot ? 'var(--on-primary, #fff)' : 'var(--text)' }}>
          <td style={{ padding: '2px 8px' }}>{prefix}</td>
          <td style={{ padding: '2px 8px' }}>{partner}</td>
          <td style={{ padding: '2px 8px' }}>{found ? 'yes' : 'no'}</td>
        </tr>
      })}</tbody>
    </table>
    {first.size > SHOWN && <small>First {SHOWN} of {first.size} prefixes shown.</small>}
  </div>
}

// The witness pair from the kept bit, with their XOR.
function Witness({ witness }) {
  if (!witness) return null
  const x = witness.a ^ witness.b
  return <p>Pair {witness.a} and {witness.b}: {witness.a} XOR {witness.b} = <output>{x}</output> <small>({binary(x)})</small>.</p>
}

// Frame-driven picture for one implementation step.
function StepVisual({ run, frame }) {
  const nums = run.input
  if (frame.phase === 'prefixes') return <>
    <PrefixTable nums={nums} bit={frame.bit} />
  </>
  if (frame.phase === 'try' || frame.phase === 'keep' || frame.phase === 'skip') return <>
    <BitRow value={frame.candidate} focus={frame.bit} label="Candidate bits" />
    <PartnerCheck nums={nums} bit={frame.bit} candidate={frame.candidate} witness={frame.witness} />
    <Witness witness={frame.witness} />
  </>
  return <BitRow value={frame.best} focus={frame.bit ?? -1} label="Best so far" />
}

// Outcome for the current input, drawn from the run's own result.
function Outcome({ run }) {
  return <>
    <p>Input numbers: <output>{run.input.join(', ')}</output></p>
    <p>Result for the current input: <output>{run.result}</output> <small>({binary(run.result)})</small></p>
  </>
}

// Shows that the bits are decided from the top down, with bit 30 worth more than all the lower bits together.
function BitOrder() {
  return <>
    <BitRow value={2 ** 30} focus={30} label="Bit 30 alone" />
    <p>Bit 30 is worth 2^30, while bits 29 down to 0 together reach only 2^30 - 1. So the top undecided bit always decides the comparison first.</p>
  </>
}

// Mirrors the pair-lookup idea on the sample run, so the reason is visible without the frame data.
function PartnerIdea() {
  const sample = buildTrace(SAMPLE_NUMS)
  const keep = sample.frames.find(frame => frame.phase === 'keep')
  if (!keep) return <p>No pair is needed for this sample.</p>
  return <>
    <PartnerCheck nums={SAMPLE_NUMS} bit={keep.bit} candidate={keep.candidate} witness={keep.witness} />
    <Witness witness={keep.witness} />
  </>
}

// Narration beats for one scene. Implementation scenes show one beat per matching frame.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    const frames = run.frames.filter(filter)
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <p>{IMPLEMENTATION_TEXT[id]} {frame.message}</p>
      <StepVisual run={run} frame={frame} />
    </li>)}</ol>
  }

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-bit-order') return <>
    <p>{SCENE_TEXT[id]}</p>
    <BitOrder />
  </>

  if (id === 'intuition-partner') return <>
    <p>{SCENE_TEXT[id]}</p>
    <PartnerIdea />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
