// Guided-story scenes for Design Twitter. Every picture is drawn from the frame the walkthrough
// is showing, so the tweet lists, follow sets and feed match the pseudocode line being read.

const SCENE_PHASE = {
  'impl-start': 'start',
  'impl-post': 'post',
  'impl-follow': 'follow',
  'impl-unfollow': 'unfollow',
  'impl-gather': 'gather',
  'impl-feed': 'feed',
  'impl-done': 'done',
}

const SCENE_TEXT = {
  'impl-start': 'Start with no tweets, no follow sets and a clock at 0. Nothing has been posted yet, so every list is empty.',
  'impl-post': 'Posting moves the clock forward and stores the tweet with that time. Later tweets always get larger times, which is what lets the feed sort by recency.',
  'impl-follow': 'A follow is stored only when the two ids differ. The comparison comes first, so a user can never end up following themselves.',
  'impl-unfollow': 'Unfollow removes the followee from the follower set when it is there. If it is not there, nothing changes.',
  'impl-gather': 'A feed starts from the user and everyone they follow. Every tweet posted by those sources becomes a candidate.',
  'impl-feed': 'The candidates are ordered newest first, and only the first ten are returned. Anything older than the tenth is dropped.',
  'impl-done': 'Every operation has run, so the last feed returned is the answer to the problem.',
}

const chip = { padding: '3px 7px', borderRadius: 4, fontSize: 12, border: '1px solid var(--border)', display: 'inline-block', margin: '2px' }

// Finds the frame to draw: the beat's own frame when one is given, otherwise the first frame of the scene's phase.
function frameFor(scene, beat, run) {
  if (beat?.frame) return beat.frame
  const phase = SCENE_PHASE[scene?.id]
  return run?.frames?.find(frame => frame.phase === phase) ?? null
}

// Returns the narrated beats for a scene. Each beat carries the trace frame that it describes.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = SCENE_PHASE[scene.id]
  if (!phase) return []
  const frames = run.frames.filter(frame => frame.phase === phase)
  if (!frames.length) return [{ title: scene.title, narration: SCENE_TEXT[scene.id] }]
  return frames.map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.why}`, frame }))
}

// Shared visual: the operations queue with the current one highlighted, plus each user's tweets and follows.
function StateBoard({ frame }) {
  const users = [...new Set([...Object.keys(frame.tweets), ...Object.keys(frame.following)])].map(Number).sort((a, b) => a - b)
  return <div aria-label="Tweet state" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
    <div>
      {frame.ops.map((op, index) => <span key={`op-${index}`} style={{ ...chip, background: index === frame.opIndex ? '#fef08a' : 'var(--surface)', fontWeight: index === frame.opIndex ? 700 : 400 }}>{op}</span>)}
    </div>
    <div style={{ fontSize: 12 }}>clock = {frame.clock}</div>
    {users.length === 0 ? <small>no users yet</small> : users.map(user => <div key={`u-${user}`} style={{ display: 'grid', gridTemplateColumns: '72px 1fr 1fr', gap: 8, fontSize: 12 }}>
      <strong>user {user}</strong>
      <span>{(frame.tweets[user] ?? []).map(([time, id]) => `(${time}, ${id})`).join(' ') || 'no tweets'}</span>
      <span>follows: {(frame.following[user] ?? []).join(', ') || 'nobody'}</span>
    </div>)}
  </div>
}

function Compare({ compare }) {
  if (!compare) return null
  return <p style={{ fontSize: 13 }}>
    <code>{compare.left.label} {compare.left.value} {compare.op} {compare.right.label} {compare.right.value}</code>: {compare.verdict}
  </p>
}

function Candidates({ frame }) {
  if (!frame.candidates?.length) return <small>no candidate tweets</small>
  return <div aria-label="Candidates" style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
    {frame.candidates.map(c => <span key={`c-${c.author}-${c.time}`} style={{ ...chip, background: '#e0f2fe' }}>{c.id} (t{c.time}, user {c.author})</span>)}
  </div>
}

function Feed({ frame }) {
  if (!frame.feed) return <small>no feed requested yet</small>
  if (!frame.feed.length) return <small>empty feed</small>
  return <div aria-label="Feed" style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
    {frame.feed.map((id, index) => <span key={`f-${index}`} style={{ ...chip, background: '#dcfce7', borderColor: '#22c55e', color: '#15803d', fontWeight: 700 }}>{id}</span>)}
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = frameFor(scene, beat, run)
  if (!frame) return <p>{SCENE_TEXT[scene.id] ?? scene.title}</p>
  const id = scene.id

  if (id === 'impl-gather') return <>
    <p>{SCENE_TEXT[id]}</p>
    <StateBoard frame={frame} />
    <Candidates frame={frame} />
  </>

  if (id === 'impl-feed' || id === 'impl-done') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Compare compare={frame.compare} />
    <Candidates frame={frame} />
    <Feed frame={frame} />
  </>

  return <>
    <p>{SCENE_TEXT[id]}</p>
    <StateBoard frame={frame} />
    <Compare compare={frame.compare} />
  </>
}
