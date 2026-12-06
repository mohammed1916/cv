// Scenes for the guided story. Each picture is drawn from a trace frame: the two strings, the pointers
// of the current pass, and the segment that the middle check is testing. The same run feeds the walkthrough.
import { buildTrace } from './algorithm'
import { DEFAULT_INPUT, EDGE_EXAMPLES, getLearningSteps } from './learningSteps'

export { getLearningSteps }

// One string as a row of cells. `pointer` marks one cell with a label ('l' or 'r'); `segment` shades the checked range.
function Row({ name, text, pointer, segment }) {
  return <div role="img" aria-label={`String ${name}`} style={{ display: 'flex', gap: 4, alignItems: 'center', marginBottom: 6, flexWrap: 'wrap' }}>
    <strong style={{ width: 18, fontFamily: 'monospace', color: 'var(--text)' }}>{name}</strong>
    {[...text].map((letter, index) => {
      const inSegment = segment && segment.owner === name && index >= segment.from && index <= segment.to
      const marked = pointer && pointer.index === index
      const shade = inSegment
        ? (segment.isPalindrome ? 'color-mix(in srgb, var(--success) 30%, transparent)' : 'color-mix(in srgb, var(--error) 25%, transparent)')
        : 'transparent'
      return <div key={index} data-index={index} style={{
        minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', boxSizing: 'border-box',
        border: `${marked ? 2 : 1}px solid ${marked ? 'var(--text)' : 'var(--border)'}`,
        background: shade, color: 'var(--text)',
      }}>{letter}<small style={{ display: 'block', color: 'var(--text-muted)' }}>{marked ? pointer.label : index}</small></div>
    })}
  </div>
}

// Both strings for one snapshot. Pass labels read "Pass x then y", so the row names follow the direction being tried.
// The left pointer i sits on x and the right pointer j sits on y, as in the code.
function StringPair({ a, b, snapshot }) {
  const m = /Pass (\w) then (\w)/.exec(snapshot?.pass ?? '')
  const xName = m?.[1] ?? 'a'
  const yName = m?.[2] ?? 'b'
  const x = snapshot?.x ?? a
  const y = snapshot?.y ?? b
  const i = snapshot?.i ?? null
  const j = snapshot?.j ?? null
  const segment = snapshot?.segment ?? null
  return <div aria-label={`Strings ${xName} and ${yName}`}>
    <Row name={xName} text={x} segment={segment} pointer={i != null ? { index: i, label: 'l' } : null} />
    <Row name={yName} text={y} segment={segment} pointer={j != null ? { index: j, label: 'r' } : null} />
  </div>
}

function Verdict({ verdict }) {
  if (verdict === null || verdict === undefined) return null
  return <p>Verdict for this step: <output>{verdict ? 'yes' : 'no'}</output></p>
}

// The frame that carries the decision for the run: the first middle-check segment, else the last pointer state.
function keyFrame(trace) {
  return trace.frames.find(frame => frame.snapshot?.segment)
    ?? [...trace.frames].reverse().find(frame => frame.snapshot?.i != null)
    ?? trace.frames[0]
}

const firstWhere = (trace, test) => trace.frames.find(frame => test(frame.snapshot?.pass ?? ''))

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const trace = run ?? buildTrace(DEFAULT_INPUT)
  const { a, b } = trace.input
  const beats = getLearningSteps({ scene, run: trace })
  const edge = EDGE_EXAMPLES.find(item => item.sceneId === id)

  if (edge) {
    const edgeTrace = buildTrace(edge.input)
    const frame = keyFrame(edgeTrace)
    return <>
      {beats.map((beat, k) => <p key={k}>{beat.narration}</p>)}
      <StringPair a={edge.input.a} b={edge.input.b} snapshot={frame.snapshot} />
      <Verdict verdict={edgeTrace.result} />
    </>
  }

  if (id.startsWith('impl-')) {
    const phase = { 'impl-start': 'start', 'impl-outside': 'outside', 'impl-middle': 'middle', 'impl-done': 'done' }[id]
    const frames = trace.frames.filter(frame => frame.phase === phase)
    return <>
      {beats.map((beat, k) => <p key={k}>{beat.narration}</p>)}
      <ol>{frames.map((frame, k) => <li key={k}>
        <StringPair a={a} b={b} snapshot={frame.snapshot} />
        <p>{frame.message}</p>
      </li>)}</ol>
      {id === 'impl-done' && <Verdict verdict={trace.result} />}
    </>
  }

  let picture
  if (id === 'problem-answer') {
    picture = <>
      <StringPair a={a} b={b} snapshot={trace.frames[trace.frames.length - 1].snapshot} />
      <Verdict verdict={trace.result} />
    </>
  } else if (id === 'alt-one-direction') {
    const first = firstWhere(trace, s => s.startsWith('Pass a then b'))
    const second = firstWhere(trace, s => s.startsWith('Pass b then a'))
    picture = <>
      {first && <StringPair a={a} b={b} snapshot={first.snapshot} />}
      {second && <StringPair a={a} b={b} snapshot={second.snapshot} />}
    </>
  } else if (id === 'problem-io' || id === 'req-equal-length' || id === 'req-input-limits' || id === 'alt-every-cut') {
    picture = <StringPair a={a} b={b} snapshot={trace.frames[0].snapshot} />
  } else {
    picture = <StringPair a={a} b={b} snapshot={keyFrame(trace).snapshot} />
  }

  return <>
    {beats.map((beat, k) => <p key={k}>{beat.narration}</p>)}
    {picture}
  </>
}
