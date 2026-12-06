// Scenes for the guided story. Every picture is drawn from the trace frames of the run the walkthrough uses.

// Each scene id picks the trace frames it shows. The ids match the phases in storyGuide.json.
const SCENE_FILTERS = {
  start: frame => frame.phase === 'start',
  inspect: frame => frame.phase === 'repeat' && frame.at < 0,
  update: frame => frame.phase === 'repeat' && frame.at >= 0,
  done: frame => frame.phase === 'done',
}

// Narration written for this walkthrough. Each frame's own explanation from the trace is added after it.
const SCENE_TEXT = {
  start: 'Before copying anything, work out how many copies could ever matter. The target needs enough copies to cover its length, and one more in case it starts part way through the first copy. Past that, a new copy only repeats an alignment already tried.',
  inspect: 'One more copy of the base string is appended and the joined text is searched for the target. The target may cross the seam between two copies, so the search looks at the whole text, not each copy on its own.',
  update: 'The target now sits inside the joined text. Since the copies were added one at a time, this is the first count that works, so it is the fewest copies.',
  done: 'The loop has ended. Either a count was found, or every count up to the limit was tried without finding the target, so the answer is -1.',
}

// One beat per trace frame in the scene. The narration joins the scene's text with the frame's explanation.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = SCENE_FILTERS[scene.id]
  const text = SCENE_TEXT[scene.id]
  if (!filter || !text) return []
  return run.frames.filter(filter).map(frame => ({
    title: scene.title,
    narration: `${text} ${frame.why}`,
    frame,
  }))
}

const cell = (copy, inMatch) => ({
  minWidth: 22, textAlign: 'center', fontFamily: 'monospace', padding: '4px 2px',
  borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)',
  background: inMatch ? 'var(--primary)' : copy % 2 ? 'var(--surface2)' : 'var(--surface)',
  color: inMatch ? 'var(--on-primary, #fff)' : 'var(--text)', fontWeight: inMatch ? 700 : 400,
})

// The joined text, letter by letter. Copies alternate shading with a thick seam between them; the match is filled.
function CopiesStrip({ text, base, at, length }) {
  if (!text) return <p aria-label="Repeated text"><em>No copies yet.</em></p>
  const letters = [...text]
  return <figure aria-label="Repeated text" style={{ margin: '8px 0', maxWidth: '100%', overflowX: 'auto' }}>
    <div style={{ display: 'flex' }}>
      {letters.map((ch, i) => {
        const copy = Math.floor(i / base.length)
        const inMatch = at >= 0 && i >= at && i < at + length
        return <div key={i} style={{ ...cell(copy, inMatch), borderLeft: i % base.length === 0 ? '3px solid var(--text)' : '1px solid var(--border)' }}>
          <small style={{ display: 'block', opacity: 0.6, fontSize: '0.65em' }}>{i}</small>{ch}
        </div>
      })}
    </div>
    <figcaption>Thick lines mark where each copy of a begins.{at >= 0 ? ` The filled letters are b, starting at index ${at}.` : ''}</figcaption>
  </figure>
}

// Copies used so far against the limit, as a row of slots.
function CopyMeter({ count, limit }) {
  return <div aria-label="Copies used" style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
    <span>Copies:</span>
    {Array.from({ length: limit }, (_, k) => <span key={k} style={{
      width: 18, height: 18, borderRadius: 4, border: '1px solid var(--border)',
      background: k < count ? 'var(--primary)' : 'var(--surface2)',
    }} />)}
    <output>{`${Math.max(count, 0)} of ${limit}`}</output>
  </div>
}

function Beat({ item, input }) {
  const { frame } = item
  const used = frame.phase === 'done' ? frame.text.length / input.a.length : frame.count
  return <section style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{item.title}</strong></p>
    <p>{item.narration}</p>
    <p style={{ fontFamily: 'monospace' }}>{`a = "${input.a}"   b = "${input.b}"`}</p>
    <CopyMeter count={used} limit={frame.limit} />
    <CopiesStrip text={frame.text} base={input.a} at={frame.at} length={frame.matchLength ?? input.b.length} />
    {frame.compare && <output aria-label="Loop check">{`${frame.compare.left.label} ${frame.compare.left.value} ${frame.compare.op} ${frame.compare.right.label} ${frame.compare.right.value}. ${frame.compare.verdict}`}</output>}
    {frame.phase === 'done' && <output aria-label="Answer">{`Answer: ${frame.result}`}</output>}
  </section>
}

export default function LearningScenes({ scene, beat, run }) {
  if (!run) return <p>Run the input to see this scene.</p>
  const list = beat ? [beat] : getLearningSteps({ scene, run })
  if (!list.length) return <p>This scene does not run for the current input.</p>
  return <>{list.map((item, index) => <Beat key={index} item={item} input={run.input} />)}</>
}
