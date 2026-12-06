// Scenes for the guided story. Every picture is drawn from the trace frames of the run the walkthrough uses.

const SCENE_PHASE = { 'impl-setup': 'start', 'impl-group': 'add', 'impl-return': 'done' }

const SCENE_TEXT = {
  'impl-setup': 'Start with an empty map from file content to the list of paths that hold that content. Nothing has been read yet, so no bucket exists.',
  'impl-group': 'Read each file in turn. Its content is the key, and its full path, the directory joined to the file name, is added to that key\'s bucket.',
  'impl-return': 'Keep only the buckets with two or more paths. A bucket with one path has no duplicate, so it is dropped.',
}

// The bucket that holds the current path in a frame, as [content, paths], or null.
function bucketOf(frame) {
  return frame.groups.find(([, paths]) => paths.includes(frame.current)) ?? null
}

function beatsFor(scene, run) {
  const phase = SCENE_PHASE[scene.id]
  if (!run || !phase) return []
  const frames = run.frames.filter(frame => frame.phase === phase)
  if (phase === 'add') {
    return frames.map(frame => {
      const [content, paths] = bucketOf(frame)
      const count = paths.length
      const joins = count === 1
        ? `It is the first path with content "${content}", so it opens a new bucket.`
        : `Another path with content "${content}" is already stored, so this one joins it. The bucket now holds ${count} paths.`
      return { title: scene.title, narration: `Reading ${frame.current}. ${joins}`, frame }
    })
  }
  if (phase === 'done') {
    return frames.map(frame => {
      const kept = frame.result.length
      return {
        title: scene.title,
        narration: `${kept} bucket${kept === 1 ? '' : 's'} hold two or more paths. ${kept === 1 ? 'That one is' : 'Those are'} the duplicate groups in the answer.`,
        frame,
      }
    })
  }
  return frames.map(frame => ({ title: scene.title, narration: SCENE_TEXT[scene.id], frame }))
}

export function getLearningSteps({ scene, run }) {
  return beatsFor(scene, run)
}

const CURRENT = 'color-mix(in srgb, var(--success) 35%, var(--surface2))'
const DUPLICATE = 'color-mix(in srgb, var(--accent, #0891b2) 18%, var(--surface2))'

// One frame as buckets: each content value is a box listing its paths. The path just read is green,
// and in the final frame every bucket that holds two or more paths is tinted.
function BucketBoard({ frame, final }) {
  if (!frame.groups.length) return <p>No file has been read yet, so there are no buckets.</p>
  return <div role="img" aria-label="Content buckets" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
    {frame.groups.map(([content, paths]) => {
      const duplicate = final && paths.length > 1
      return <div key={content} style={{ minWidth: 150, padding: 8, boxSizing: 'border-box', border: '1px solid var(--border)', background: duplicate ? DUPLICATE : 'var(--surface)', color: 'var(--text)' }}>
        <div style={{ fontFamily: 'monospace', fontWeight: 700 }}>"{content}"</div>
        <ul style={{ margin: '4px 0 0', paddingLeft: 18, fontFamily: 'monospace', fontSize: 13 }}>
          {paths.map(path => <li key={path} style={{ background: path === frame.current ? CURRENT : 'transparent' }}>{path}</li>)}
        </ul>
      </div>
    })}
  </div>
}

export default function LearningScenes({ scene, run }) {
  const beats = beatsFor(scene, run)
  if (!beats.length) return <p>This step does not run for the current input.</p>
  const final = SCENE_PHASE[scene.id] === 'done'
  return <ol>{beats.map((beat, index) => <li key={index}>
    <BucketBoard frame={beat.frame} final={final} />
    <p>{beat.narration}</p>
  </li>)}</ol>
}
