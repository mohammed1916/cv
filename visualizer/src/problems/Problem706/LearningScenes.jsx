// Guided-story scenes for Design HashMap. Every picture is drawn from a frame of buildTrace,
// so the highlighted bucket, the scanned keys and the returned values match the solver exactly.
import { buildTrace } from './algorithm.js'

// Scene ids. This folder has no storyGuide.json yet, so the ids are declared here and exported.
export const SCENES = [
  { id: 'problem-goal', title: 'What the map must do' },
  { id: 'intuition-buckets', title: 'Why ten chained buckets work' },
  { id: 'build-start', title: 'Start with ten empty buckets' },
  { id: 'build-put', title: 'put: overwrite or append' },
  { id: 'build-get', title: 'get: scan one chain' },
  { id: 'build-remove', title: 'remove: cut the pair out' },
  { id: 'done', title: 'Return the collected get results' },
  { id: 'edge-collision', title: 'Two keys sharing one bucket' },
  { id: 'edge-overwrite', title: 'A second put replaces, never duplicates' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

const TEXT = {
  'problem-goal': 'We are building our own lookup table from whole-number keys to whole-number values, without any built-in map. It must store or replace a value for a key, report the value for a key (or -1 when the key was never stored or has been deleted), and forget a key on request.',
  'intuition-buckets': 'Reason first: checking every stored pair on each request would be slow. If we split pairs into ten bins by the last digit of the key (key mod 10), any request only has to look inside one bin. Different keys can land in the same bin, so each bin keeps a short chain of [key, value] pairs and we compare keys along that chain.',
}

// Authored edge inputs (not from the problem statement). Each expected result is checked against the solver.
const EDGE_CASES = {
  'edge-collision': { input: [['put', 4, 40], ['put', 24, 70], ['get', 24], ['remove', 4], ['get', 24], ['get', 4]], answer: [70, 70, -1] },
  'edge-overwrite': { input: [['put', 9, 1], ['put', 9, 5], ['get', 9]], answer: [5] },
}

function sceneTitle(scene) {
  return SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
}

function scanText(frame) {
  const keys = frame.scanned ?? []
  if (!keys.length) return `Bucket ${frame.bucket} is empty, so there is nothing to compare.`
  return `Scanning bucket ${frame.bucket} compares stored keys ${keys.join(', ')} against ${frame.key}.`
}

// Narration for one operation frame, built only from fields the trace records.
function opNarration(frame) {
  const head = `Key ${frame.key} leaves remainder ${frame.bucket} when divided by 10, so only bucket ${frame.bucket} is examined. ${scanText(frame)}`
  if (frame.phase === 'put') {
    return frame.found
      ? `${head} The key is already present, so its stored value is replaced: ${frame.oldValue} becomes ${frame.value}. No new pair is added.`
      : `${head} The key is not there, so the pair [${frame.key}, ${frame.value}] is attached to the end of that chain.`
  }
  if (frame.phase === 'remove') {
    return frame.found
      ? `${head} The matching pair is found and taken out of the chain; the other pairs keep their order.`
      : `${head} No pair matches, so the chain stays exactly as it was.`
  }
  return frame.found
    ? `${head} A match is found, so its value ${frame.returned} is reported and added to the results list.`
    : `${head} No pair matches, so -1 is reported and added to the results list.`
}

function narration(frame) {
  if (frame.phase === 'start') return 'Ten empty buckets, numbered 0 to 9, are created. Each will hold a chain of [key, value] pairs whose key ends in that digit. The results list starts empty.'
  if (frame.phase === 'done') {
    const results = (frame.log ?? []).filter(x => x.name === 'get').map(x => x.returned)
    return `Every operation has been applied, so the loop ends. The get answers gathered along the way, [${results.join(', ')}], are returned.`
  }
  return opNarration(frame)
}

function walkBeats(frames, title) {
  return frames.map(frame => ({ title, narration: narration(frame), frame }))
}

const PHASE_SCENES = { 'build-start': 'start', 'build-put': 'put', 'build-get': 'get', 'build-remove': 'remove', done: 'done' }

// Pure beat list. Frames always come from buildTrace: the current run, or a checked authored edge input.
export function getLearningSteps({ scene, run }) {
  const id = scene?.id
  const title = sceneTitle(scene ?? {})
  if (TEXT[id]) return [{ title, narration: TEXT[id], frame: null }]
  if (EDGE_CASES[id]) {
    const { input, answer } = EDGE_CASES[id]
    const trace = buildTrace(input)
    if (JSON.stringify(trace.result) !== JSON.stringify(answer)) throw new Error(`Edge scene ${id} expects ${JSON.stringify(answer)}, solver gives ${JSON.stringify(trace.result)}`)
    return walkBeats(trace.frames, title).map(beat => ({ ...beat, run: trace }))
  }
  const frames = run?.frames ?? []
  if (PHASE_SCENES[id]) return walkBeats(frames.filter(f => f.phase === PHASE_SCENES[id]), title)
  // Unknown scene id: show the whole run so the scene is never empty.
  return walkBeats(frames, title)
}

function BucketsPicture({ frame }) {
  const current = frame.bucket ?? -1
  const scanned = new Set(frame.scanned ?? [])
  return <div role="list" aria-label="Hash buckets" style={{ display: 'grid', gridTemplateColumns: 'repeat(10, minmax(0, 1fr))', gap: 4 }}>
    {frame.buckets.map((chain, i) => {
      const now = i === current
      return <div role="listitem" key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, padding: '4px 2px', minHeight: 70, borderRadius: 6, border: now ? '2px solid var(--primary, #0369a1)' : '1px solid var(--border, #ccc)', background: now ? 'color-mix(in srgb, var(--primary, #0369a1) 12%, transparent)' : 'transparent' }}>
        <span style={{ fontSize: 11, fontWeight: 700, opacity: 0.7 }}>{i}</span>
        {chain.length ? chain.map((item, j) => {
          const k = Number(String(item).split(':')[0])
          const hit = now && k === frame.key
          const checked = now && scanned.has(k)
          return <span key={`${item}-${j}`} style={{ width: '100%', textAlign: 'center', fontSize: 11, fontWeight: 600, borderRadius: 4, padding: '2px 0', overflowWrap: 'anywhere', border: `1px solid ${hit ? '#2e7d32' : checked ? '#b45309' : 'var(--border, #ccc)'}`, background: hit ? '#2e7d32' : 'transparent', color: hit ? '#fff' : 'inherit' }}>{item}</span>
        }) : <span style={{ opacity: 0.5 }}>·</span>}
      </div>
    })}
  </div>
}

function BeatView({ beat }) {
  const { frame } = beat
  const results = (frame.log ?? []).filter(x => x.name === 'get').map(x => x.returned)
  return <li style={{ marginBottom: 12 }}>
    <p><strong>{frame.message}</strong></p>
    <BucketsPicture frame={frame} />
    <p>Results so far: <output>[{results.join(', ')}]</output></p>
    <p>{beat.narration}</p>
  </li>
}

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  if (!beats.length) return <p>{run ? 'This step does not occur for the current input.' : 'No valid input.'}</p>
  const pictured = beats.filter(beat => beat.frame)
  if (!pictured.length) return <>{beats.map((beat, index) => <p key={index}>{beat.narration}</p>)}</>
  return <>
    <h3>{beats[0].title}</h3>
    {beats[0].run && <p><em>This scene uses a separate authored input so the case can be seen on its own.</em></p>}
    <ol>{pictured.map((beat, index) => <BeatView key={index} beat={beat} />)}</ol>
  </>
}
