// Scene visuals for the guided story. Every picture is drawn from the current run's input and frames,
// or from a fixed authored input for the requirement and intuition scenes.
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps, decodeText } from './learningSteps.js'

export { getLearningSteps }

// The six supported names and the character each one decodes to.
const NAMES = [['&quot;', '"'], ['&apos;', "'"], ['&amp;', '&'], ['&gt;', '>'], ['&lt;', '<'], ['&frasl;', '/']]
const AMP = NAMES[2]
const OTHERS = NAMES.filter(pair => pair !== AMP)
const MATCH = /&(quot|apos|amp|gt|lt|frasl);/g

const mono = { fontFamily: 'monospace', padding: '4px 8px', border: '1px solid var(--border)', borderRadius: 6, color: 'var(--text)', background: 'var(--surface2)', whiteSpace: 'pre' }
const cell = { width: 26, boxSizing: 'border-box', textAlign: 'center', fontFamily: 'monospace', padding: '3px 0', borderRadius: 6, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)' }
const hotCell = { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }
const indexCell = { width: 26, boxSizing: 'border-box', textAlign: 'center', fontFamily: 'monospace', fontSize: '0.7em', color: 'var(--text-dim)' }
const dim = { color: 'var(--text-dim)' }

const glyph = ch => (ch === ' ' ? ' ' : ch)
const lastChar = text => (text ? [...text][[...text].length - 1] : '')

// Indices covered by a [from, to) span.
function spanIndices(span) {
  if (!span) return []
  const out = []
  for (let i = span[0]; i < span[1]; i++) out.push(i)
  return out
}

// An update frame whose span is longer than one character is a supported entity being decoded.
const isDecode = frame => frame.phase === 'update' && !!frame.snapshot.span && frame.snapshot.span[1] - frame.snapshot.span[0] > 1

function entityIndices(frames) {
  return frames.filter(isDecode).flatMap(frame => spanIndices(frame.snapshot.span))
}

// Each decoded entity with the character it became. The character is the last one written by that frame.
function decodedPairs(frames) {
  return frames.filter(isDecode).map(frame => {
    const [from, to] = frame.snapshot.span
    return { name: frame.snapshot.text.slice(from, to), char: lastChar(frame.snapshot.emitted) }
  })
}

// The characters of a text, one cell each. Highlighted cells are the ones the current step reads.
function Cells({ label, text, hot = [], pointer = -1, marks = null, empty = '(empty)' }) {
  const chars = [...text]
  const lit = new Set(hot)
  return <figure aria-label={label} style={{ margin: '8px 0' }}>
    <figcaption><small style={dim}>{label}</small></figcaption>
    {chars.length === 0 ? <small>{empty}</small> : <>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 3, marginTop: 4 }}>
        {chars.map((ch, i) => <span key={i} style={{ ...cell, ...(lit.has(i) ? hotCell : null), outline: i === pointer ? '2px solid var(--text)' : 'none' }}>{glyph(ch)}</span>)}
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
        {chars.map((_, i) => <span key={i} style={indexCell}>{marks ? (marks[i] ?? '') : i}</span>)}
      </div>
    </>}
  </figure>
}

// The output built so far, one cell per character written.
function Output({ label = 'Output so far', text }) {
  return <figure aria-label={label} style={{ margin: '8px 0' }}>
    <figcaption><small style={dim}>{label}</small></figcaption>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 3, marginTop: 4 }}>
      {text ? [...text].map((ch, i) => <span key={i} style={{ ...cell, background: 'var(--surface2)' }}>{glyph(ch)}</span>) : <small>(empty)</small>}
    </div>
  </figure>
}

// Each entity from the frames, shown as the text it matched and the character it wrote.
function Pairs({ frames }) {
  const pairs = decodedPairs(frames)
  if (!pairs.length) return <p>No supported entity appears here, so every character is copied.</p>
  return <div aria-label="Decoded entities" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, margin: '8px 0' }}>
    {pairs.map((pair, i) => <span key={i} style={mono}>{pair.name} {'→'} {pair.char}</span>)}
  </div>
}

// A fixed example traced by the same code as the walkthrough: input, the entities it decodes, and the result.
function EdgeView({ input }) {
  const { result, frames } = buildTrace(input)
  return <div style={{ display: 'grid', gap: 4 }}>
    <Cells label="Input" text={input} hot={entityIndices(frames)} />
    <Pairs frames={frames} />
    <Output label="Decoded output" text={result} />
  </div>
}

// The text with the characters of the current frame outlined and the output so far beside it.
function FrameView({ beat, run }) {
  const snapshot = beat.step?.snapshot ?? { text: run.input, span: null, emitted: '' }
  const from = snapshot.span ? snapshot.span[0] : -1
  return <div style={{ display: 'grid', gap: 4 }}>
    <Cells label="Original text" text={snapshot.text} hot={spanIndices(snapshot.span)} pointer={from} />
    <Output text={snapshot.emitted} />
  </div>
}

// Replace each name with its own full pass, in the order given.
function chain(text, order) {
  return order.reduce((current, [name, char]) => current.split(name).join(char), text)
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  if (edgeExamples[id]) return <EdgeView input={edgeExamples[id]} />
  if (id === 'edge-empty') return <Cells label="Input" text="" empty="No characters: the input is rejected." />
  if (beat?.step) return <FrameView beat={beat} run={run} />
  if (!run) return null

  if (id === 'input-output') return <div style={{ display: 'grid', gap: 4 }}>
    <Cells label="Input (highlighted cells are entities)" text={run.input} hot={entityIndices(run.frames)} />
    <Cells label="Output" text={run.result} />
  </div>

  if (id === 'expected-answer') return <div style={{ display: 'grid', gap: 4 }}>
    <Pairs frames={run.frames} />
    <Cells label="Expected output" text={run.result} />
  </div>

  if (id === 'entity-rule') return <div aria-label="Supported entities" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: 6, margin: '8px 0' }}>
    {NAMES.map(([name, char]) => <div key={name} style={{ ...mono, display: 'flex', justifyContent: 'space-between', gap: 8 }}>
      <span>{name}</span><strong>{'→'} {char}</strong>
    </div>)}
  </div>

  if (id === 'scan-once') {
    const starts = run.frames.filter(frame => frame.phase === 'inspect').map(frame => frame.snapshot.span[0])
    const marks = Array.from({ length: run.input.length }, () => '')
    starts.forEach((position, n) => { marks[position] = n + 1 })
    return <Cells label="Input, numbered in the order the scan reads each position" text={run.input} hot={starts} marks={marks} />
  }

  if (id === 'why-check-before-copy') {
    const sample = edgeExamples['edge-whole-entity']
    const { result, frames } = buildTrace(sample)
    return <div style={{ display: 'grid', gap: 4 }}>
      <Cells label="Check first: one decision covers the whole entity" text={sample} hot={entityIndices(frames)} />
      <Output label="Output with the check" text={result} />
      <Output label="Output if each character were copied blindly" text={sample} />
    </div>
  }

  if (id === 'why-no-rescan') {
    const sample = edgeExamples['edge-decoded-ampersand']
    const once = buildTrace(sample).result
    const again = decodeText(once)
    return <div style={{ display: 'grid', gap: 4 }}>
      <Cells label="Input" text={sample} hot={entityIndices(buildTrace(sample).frames)} />
      <Cells label="Decoded once, as the solution does" text={once} hot={[0]} />
      <Cells label="A second pass would decode the new ampersand again" text={again} hot={[0]} />
    </div>
  }

  if (id === 'chained-replace') {
    const sample = edgeExamples['edge-decoded-ampersand']
    return <div style={{ display: 'grid', gap: 4 }}>
      <Cells label="Input" text={sample} />
      <Output label="Chained passes, ampersand last" text={chain(sample, [...OTHERS, AMP])} />
      <Output label="Chained passes, ampersand first" text={chain(sample, [AMP, ...OTHERS])} />
    </div>
  }

  if (id === 'regex-single-pass') {
    const matches = [...run.input.matchAll(MATCH)]
    const hot = matches.flatMap(match => spanIndices([match.index, match.index + match[0].length]))
    return <div style={{ display: 'grid', gap: 4 }}>
      <Cells label="Input, with every match the pattern finds" text={run.input} hot={hot} />
      {matches.length
        ? <ul>{matches.map(match => <li key={match.index}>{match[0]} at position {match.index} {'→'} {NAMES.find(([name]) => name === match[0])?.[1]}</li>)}</ul>
        : <p>The pattern finds no match in this input.</p>}
    </div>
  }

  if (id === 'brute-force-compare') {
    const decoded = run.frames.find(isDecode)
    const position = decoded ? decoded.snapshot.span[0] : 0
    const text = run.input
    const matched = name => {
      let k = 0
      while (k < name.length && text[position + k] === name[k]) k++
      return k
    }
    return <div style={{ display: 'grid', gap: 4 }}>
      <Cells label={`Input, comparing at position ${position}`} text={text} pointer={position} hot={spanIndices([position, position + 1])} />
      <div aria-label="Comparisons at this position" style={{ display: 'grid', gap: 4 }}>
        {NAMES.map(([name]) => {
          const k = matched(name)
          return <div key={name} style={{ ...mono, display: 'flex', justifyContent: 'space-between', gap: 8 }}>
            <span>{name}</span>
            <span>{k} of {name.length} characters match{k === name.length ? ': match' : `, stops at character ${k + 1}`}</span>
          </div>
        })}
      </div>
    </div>
  }

  if (id === 'chosen-strategy') {
    const reads = Array.from({ length: run.input.length }, () => 0)
    for (const frame of run.frames) {
      if (frame.phase === 'update' && frame.snapshot.span) spanIndices(frame.snapshot.span).forEach(i => { reads[i] += 1 })
    }
    const hot = reads.map((count, i) => (count > 0 ? i : -1)).filter(i => i >= 0)
    return <div style={{ display: 'grid', gap: 4 }}>
      <Cells label="Times each input position is read (each should be 1)" text={run.input} hot={hot} marks={reads} />
      <Output text={run.result} />
    </div>
  }

  return null
}
