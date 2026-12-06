// Guided-story scenes for Problem 677. Every beat points at a real frame from buildTrace, so the
// table of stored words, the prefix test and the running answers all match the solver.

const MATCH = 'color-mix(in srgb, var(--success, #16a34a) 30%, var(--surface2))'
const MISS = 'color-mix(in srgb, var(--danger, #c0392b) 12%, var(--surface2))'
const FOCUS = 'color-mix(in srgb, var(--accent, #0891b2) 30%, var(--surface2))'

function insertBeat(frame) {
  const [, word, value] = frame.op
  if (frame.previous === null || frame.previous === undefined) {
    return {
      title: `Store "${word}"`,
      narration: `"${word}" is new, so it gets its own row with value ${value}. The map now holds ${frame.entries.length} word${frame.entries.length === 1 ? '' : 's'}.`,
      frame,
    }
  }
  const same = frame.previous === value
  return {
    title: `Replace "${word}"`,
    narration: same
      ? `"${word}" is already stored with value ${value}. Writing the same value again leaves every later sum unchanged.`
      : `"${word}" was already stored with value ${frame.previous}. The new value ${value} overwrites it, so later sums count ${value}, not ${frame.previous} + ${value}.`,
    frame,
  }
}

function sumBeat(frame) {
  const prefix = frame.op[1]
  const hits = frame.matches
  const missed = frame.entries.length - hits.length
  const narration = frame.entries.length === 0
    ? `Nothing is stored yet, so no word can begin with "${prefix}". The answer for this query is 0.`
    : hits.length === 0
      ? `All ${frame.entries.length} stored word${frame.entries.length === 1 ? '' : 's'} fail the "${prefix}" test, so this query answers 0.`
      : `Each stored word is checked against "${prefix}". ${hits.map(([k, v]) => `${k} (${v})`).join(', ')} pass${hits.length === 1 ? 'es' : ''}${missed ? ` and ${missed} other${missed === 1 ? '' : 's'} do not` : ''}, so the answer is ${frame.total}.`
  return { title: `Sum words starting with "${prefix}"`, narration, frame }
}

// One beat per trace frame. A scene that names a phase only gets the frames of that phase.
export function getLearningSteps({ scene, run } = {}) {
  const frames = run?.frames
  if (!Array.isArray(frames) || frames.length === 0) return []
  const phases = new Set(frames.map(frame => frame.phase))
  const wanted = scene?.phase && phases.has(scene.phase) ? scene.phase : null
  const beats = []
  for (const frame of frames) {
    if (wanted && frame.phase !== wanted) continue
    if (frame.phase === 'start') {
      beats.push({ title: 'Start with an empty map', narration: `There are ${run.input.length} operation${run.input.length === 1 ? '' : 's'} to handle in order. No words are stored yet, so a query asked now would see nothing.`, frame })
    } else if (frame.phase === 'insert') {
      beats.push(insertBeat(frame))
    } else if (frame.phase === 'sum') {
      beats.push(sumBeat(frame))
    } else if (frame.phase === 'done') {
      beats.push({
        title: 'All operations handled',
        narration: frame.outputs.length
          ? `Every operation has run. The query answers, in the order they were asked, are [${frame.outputs.join(', ')}].`
          : 'Every operation has run. There were no sum queries, so the answer list is empty.',
        frame,
      })
    }
  }
  return beats
}

const cell = { padding: '4px 10px', fontFamily: 'monospace', border: '1px solid var(--border)', color: 'var(--text)', textAlign: 'left' }

// The stored words. During a query each row shows whether it passes the prefix test; during an insert the written row is focused.
function WordTable({ frame }) {
  const query = frame.phase === 'sum' ? frame.op[1] : null
  const written = frame.phase === 'insert' ? frame.op[1] : null
  if (!frame.entries.length) return <div aria-label="Stored words" style={{ ...cell, borderStyle: 'dashed', textAlign: 'center' }}>map is empty</div>
  return <table aria-label="Stored words" style={{ borderCollapse: 'collapse' }}>
    <thead><tr>
      <th style={cell}>word</th><th style={cell}>value</th>{query !== null && <th style={cell}>starts with "{query}"?</th>}
    </tr></thead>
    <tbody>{frame.entries.map(([word, value]) => {
      const pass = query !== null && word.startsWith(query)
      const background = written === word ? FOCUS : query === null ? 'var(--surface)' : pass ? MATCH : MISS
      return <tr key={word} style={{ background }}>
        <td style={cell}>{query !== null && pass ? <><strong>{query}</strong>{word.slice(query.length)}</> : word}</td>
        <td style={cell}>
          {written === word && frame.previous !== null && frame.previous !== undefined && <s style={{ opacity: 0.6, marginRight: 6 }}>{frame.previous}</s>}
          {value}
        </td>
        {query !== null && <td style={cell}>{pass ? 'yes' : 'no'}</td>}
      </tr>
    })}</tbody>
  </table>
}

function Operation({ frame }) {
  if (!frame.op) return null
  const text = frame.op[0] === 'insert' ? `insert("${frame.op[1]}", ${frame.op[2]})` : `sum("${frame.op[1]}")`
  return <p>Operation: <output>{text}</output></p>
}

function SumLine({ frame }) {
  if (frame.phase !== 'sum') return null
  const parts = frame.matches.map(([, v]) => v)
  return <p aria-label="Prefix sum">{parts.length ? parts.join(' + ') : 'no matching words'} = <output>{frame.total}</output></p>
}

function Answers({ outputs }) {
  return <div aria-label="Answers so far" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
    <small>Answers so far:</small>
    {outputs.length ? outputs.map((v, i) => <span key={i} style={{ ...cell, borderRadius: 6, background: 'var(--surface2)' }}>{v}</span>) : <em>none yet</em>}
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame
  if (!frame) return <section><p>{beat?.narration ?? scene?.title}</p></section>
  return <section style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
    <p role="status">{beat.narration}</p>
    <Operation frame={frame} />
    <WordTable frame={frame} />
    <SumLine frame={frame} />
    <Answers outputs={frame.outputs} />
    {run && frame.phase === 'done' && <small>{run.input.length} operation{run.input.length === 1 ? '' : 's'} in total.</small>}
  </section>
}
