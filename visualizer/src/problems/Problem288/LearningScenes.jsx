// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

const FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-index': frame => frame.phase === 'index' && frame.word !== null,
  'impl-query': frame => frame.phase === 'query',
  'impl-answer': frame => frame.phase === 'answer',
  'impl-done': frame => frame.phase === 'done',
}

const TEXT = {
  'impl-start': 'Start with an empty index. Nothing has been read yet, so no bucket exists.',
  'impl-index': 'Each dictionary word is filed under its abbreviation. Words that share an abbreviation land in the same bucket, so the bucket is the only place a clash can come from.',
  'impl-query': 'Each query is abbreviated and looked up once. Only the bucket for that abbreviation is read, so the other buckets never matter for this query.',
  'impl-answer': 'The query is unique when its bucket is empty or holds only the query word itself. Any other word in the bucket makes it not unique.',
  'impl-done': 'Every query has an answer, and the answers are returned in query order.',
  'edge-self-match': 'A dictionary word does not clash with itself. Here "moss" appears in the dictionary and as the query, so its bucket holds only "moss" and the query is still unique.',
}

// Authored edge input. It is the case where the query's own copy is the only word in its bucket.
const EDGE_INPUT = '[["moss","moss"],["moss"]]'

const BUCKET_STYLE = {
  base: { display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', padding: '6px 8px', borderRadius: 6, border: '1px solid var(--border)', background: 'var(--surface)', fontSize: 13 },
  current: { border: '2px solid var(--primary)' },
}

// Draws the index as buckets. The bucket the current frame is working on is outlined.
function Buckets({ frame }) {
  if (!frame.buckets.length) return <p><em>The index is empty.</em></p>
  return <div aria-label="Abbreviation buckets" style={{ display: 'flex', flexDirection: 'column', gap: 6, margin: '8px 0' }}>
    {frame.buckets.map(bucket => {
      const current = bucket.abbr === frame.abbr
      return <div key={bucket.abbr} style={{ ...BUCKET_STYLE.base, ...(current ? BUCKET_STYLE.current : null) }}>
        <strong style={{ fontFamily: 'monospace', minWidth: 48 }}>{bucket.abbr}</strong>
        <span style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
          {bucket.words.map(word => <span key={word} style={{ fontFamily: 'monospace', padding: '2px 6px', borderRadius: 4, background: word === frame.word && frame.phase === 'index' ? 'var(--primary)' : 'var(--surface)', color: word === frame.word && frame.phase === 'index' ? 'var(--on-primary, #fff)' : 'var(--text)', border: '1px solid var(--border)' }}>{word}</span>)}
        </span>
        {current && <small>{bucket.words.length > 1 ? 'shared abbreviation' : 'one word'}</small>}
      </div>
    })}
  </div>
}

// The query and the words its lookup returned, drawn from the same frame.
function Lookup({ frame }) {
  if (frame.word === null) return null
  const matches = frame.matches
  return <p>
    Query <output>{frame.word}</output> abbreviates to <output>{frame.abbr}</output>.{' '}
    {matches.length ? <>Its bucket holds {matches.map(word => <code key={word}>{word} </code>)}.</> : <>No bucket exists for it, so no word shares this abbreviation.</>}
  </p>
}

// The answer comparison: other words in the bucket against the allowed count of zero.
function AnswerCompare({ frame }) {
  const compare = frame.compare
  if (!compare) return null
  return <table aria-label="Answer comparison" style={{ borderCollapse: 'collapse', margin: '8px 0', fontSize: 13 }}>
    <tbody>
      <tr><td style={{ padding: '2px 8px' }}>{compare.left.label}</td><td style={{ padding: '2px 8px' }}><output>{compare.left.value}</output></td></tr>
      <tr><td style={{ padding: '2px 8px' }}>{compare.right.label}</td><td style={{ padding: '2px 8px' }}><output>{compare.right.value}</output></td></tr>
    </tbody>
    <tfoot><tr><td colSpan={2} style={{ padding: '2px 8px' }}>{compare.verdict}</td></tr></tfoot>
  </table>
}

function FrameView({ frame }) {
  return <section aria-label="Frame">
    <p role="status">{frame.message}</p>
    <Buckets frame={frame} />
    <Lookup frame={frame} />
    {frame.phase === 'answer' && <AnswerCompare frame={frame} />}
  </section>
}

// Edge example: the sample run, drawn from its own trace.
function EdgeExample() {
  const sample = buildTrace(parseInput(EDGE_INPUT))
  const last = sample.frames.find(frame => frame.phase === 'answer')
  return <section aria-label="Edge example">
    <p>Dictionary <code>["moss","moss"]</code>, query <code>"moss"</code>.</p>
    {last && <FrameView frame={last} />}
    <p>Result for this example: <output>{sample.result.map(value => (value ? 'unique' : 'not unique')).join(', ')}</output></p>
  </section>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  if (scene.id === 'edge-self-match') return [{ title: scene.title, narration: TEXT[scene.id] }]
  const filter = FILTERS[scene.id]
  if (!filter) return []
  const frames = run.frames.filter(filter)
  return frames.map(frame => ({ title: scene.title, narration: `${TEXT[scene.id]} ${frame.message} ${frame.why}`.trim(), frame }))
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id

  if (id === 'edge-self-match') return <>
    <p>{TEXT[id]}</p>
    <EdgeExample />
  </>

  const filter = FILTERS[id]
  if (!filter) return <p>{scene.description || 'This operation is not needed for the current input.'}</p>

  if (beat?.frame) return <>
    <p>{TEXT[id]}</p>
    <FrameView frame={beat.frame} />
  </>

  const frames = run.frames.filter(filter)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <>
    <p>{TEXT[id]}</p>
    <ol>{frames.map((frame, index) => <li key={index}><FrameView frame={frame} /></li>)}</ol>
  </>
}
