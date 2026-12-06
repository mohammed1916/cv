// Scenes for the guided story. Every fence and count is drawn from the trace frames of the current run, or from an authored sample.
import { buildTrace } from './algorithm.js'

export const LEARNING_SCENES = [
  { id: 'input-output', title: 'Input and output' },
  { id: 'expected-answer', title: 'Expected answer' },
  { id: 'rule-no-three-in-row', title: 'No three in a row' },
  { id: 'rule-same-or-different', title: 'Same or different' },
  { id: 'edge-one-post', title: 'One post' },
  { id: 'edge-one-colour', title: 'One colour' },
  { id: 'impl-init', title: 'Setup' },
  { id: 'impl-extend', title: 'Extend the fence' },
  { id: 'impl-done', title: 'Result' },
]

// Authored teaching text. Written for this page, not copied from any problem statement.
const TEXT = {
  'input-output': 'The input is two numbers: how many posts stand in a row, and how many colours are available. The output is how many ways the whole fence can be painted under the rule below.',
  'expected-answer': 'For the current input, the answer is the count shown below. The steps that follow show how the running counts reach that number.',
  'rule-no-three-in-row': 'The rule forbids three neighbouring posts that share one colour. Two equal posts side by side are allowed. The two fences below are compared: the first obeys the rule, the second does not.',
  'rule-same-or-different': 'Each new post either repeats the colour of the post before it, or takes a different colour. The two kinds are counted separately, and every valid fence falls into exactly one of them.',
  'edge-one-post': 'With one post there is nothing to compare, so any of the colours may be used. The answer is simply the number of colours.',
  'edge-one-colour': 'With one colour, every post repeats the one before it. Three posts in a row would then share a colour, so a fence of three or more posts has no valid painting and the answer is 0.',
  'impl-init': 'Start with the first post. It has no neighbour yet, so every colour is open. Nothing repeats yet, so the same count is zero.',
  'impl-extend': 'Add the next post. Repeating the previous colour reuses the old different count. A new colour uses the total so far, times one less than the number of colours.',
  'impl-done': 'Every post has been added, so the two running counts cover every valid painting of the fence. Their sum is the answer.',
}

const IMPLEMENTATION_PHASE = {
  'impl-init': 'init',
  'impl-extend': 'extend',
  'impl-done': 'done',
}

// Small authored inputs for the edge scenes. Each is traced once, using the same solver.
const EDGE_INPUT = {
  'edge-one-post': { n: 1, k: 4 },
  'edge-one-colour': { n: 3, k: 1 },
}

// Authored colour fences for the rule scene. Colours are named, so the picture can show them.
const RULE_VALID = ['red', 'red', 'blue', 'red']
const RULE_INVALID = ['red', 'red', 'red', 'blue']
const COLOUR_FILL = { red: '#fca5a5', blue: '#93c5fd', green: '#86efac' }

const hasTriple = fence => fence.some((colour, i) => i >= 2 && colour === fence[i - 1] && colour === fence[i - 2])

const POST_BASE = { width: 34, height: 44, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border)', borderRadius: 6, fontFamily: 'monospace', fontSize: 12 }

// A row of posts. Each post may carry a fill colour, a highlight, or a faded look for posts not yet added.
function PostRow({ label, posts }) {
  if (!posts.length) return <p><em>no posts</em></p>
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {posts.map((post, i) => <span key={i} style={{
      ...POST_BASE,
      background: post.fill ?? 'var(--surface)',
      color: 'var(--text)',
      fontWeight: post.current ? 700 : 400,
      outline: post.current ? '2px solid var(--primary)' : 'none',
      opacity: post.future ? 0.4 : 1,
      flexDirection: 'column',
    }}>
      <span>{post.number ?? i + 1}</span>
      {post.caption && <small style={{ fontSize: '0.7em' }}>{post.caption}</small>}
    </span>)}
  </div>
}

// Two bars for the running counts. The widths are shares of their sum, so the split is easy to see.
function CountBars({ same, different }) {
  const total = same + different
  const share = total === 0 ? 0 : Math.round((same / total) * 100)
  return <div aria-label="Running counts" style={{ display: 'grid', gap: 6, margin: '8px 0', fontSize: 13 }}>
    <div style={{ display: 'grid', gridTemplateColumns: '90px 1fr 48px', gap: 6, alignItems: 'center' }}>
      <span>same</span>
      <div style={{ height: 14, width: `${share}%`, minWidth: same > 0 ? 2 : 0, background: '#a78bfa', borderRadius: 3 }} />
      <b>{same}</b>
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: '90px 1fr 48px', gap: 6, alignItems: 'center' }}>
      <span>different</span>
      <div style={{ height: 14, width: `${100 - share}%`, minWidth: different > 0 ? 2 : 0, background: '#34d399', borderRadius: 3 }} />
      <b>{different}</b>
    </div>
  </div>
}

// The fence for the current frame: posts up to the current one are filled, later posts are faded.
function FenceOfFrame({ n, post }) {
  const posts = Array.from({ length: n }, (_, i) => {
    const number = i + 1
    return { number, current: number === post, future: number > post, fill: number <= post ? 'var(--surface)' : undefined }
  })
  return <PostRow label="Fence" posts={posts} />
}

function Outcome({ run }) {
  const { n, k } = run.input
  const result = run.result
  return <>
    <p>Posts: <output>{n}</output>, colours: <output>{k}</output>.</p>
    <p>Result for the current input: <output>{result}</output></p>
  </>
}

// Shows one authored fence and whether it has three neighbours in a row that share a colour.
function RuleFence({ label, fence }) {
  const bad = hasTriple(fence)
  const posts = fence.map((colour, i) => {
    const inTriple = i >= 2 && fence[i] === fence[i - 1] && fence[i] === fence[i - 2]
    || i >= 1 && i + 1 < fence.length && fence[i] === fence[i - 1] && fence[i] === fence[i + 1]
    || i + 2 < fence.length && fence[i] === fence[i + 1] && fence[i] === fence[i + 2]
    return { number: i + 1, fill: COLOUR_FILL[colour], caption: colour, current: inTriple }
  })
  return <figure style={{ margin: '8px 0' }}>
    <PostRow label={label} posts={posts} />
    <figcaption>{label}: {bad ? 'three neighbours share a colour, so it breaks the rule' : 'no three neighbours share a colour, so it follows the rule'}.</figcaption>
  </figure>
}

// Next post after a red post: repeating red is one choice, any other colour is k - 1 choices.
function NextPostChoice({ k }) {
  return <>
    <PostRow label="Previous post" posts={[{ number: 1, fill: COLOUR_FILL.red, caption: 'red' }]} />
    <ul>
      <li>Same: the next post is red again. That is 1 way.</li>
      <li>Different: the next post is another colour. That is {k - 1} ways, one for each other colour.</li>
    </ul>
  </>
}

// One frame of an implementation step, with the counts before and after it.
function ExtendBeat({ run, frame }) {
  const index = run.frames.indexOf(frame)
  const prior = index > 0 ? run.frames[index - 1] : null
  const { k } = run.input
  return <>
    <FenceOfFrame n={run.input.n} post={frame.post} />
    {prior && <p>Before: same = {prior.same}, different = {prior.different}, total = {prior.same + prior.different}.</p>}
    <CountBars same={frame.same} different={frame.different} />
    {frame.previous !== null && frame.previous !== undefined && <p>
      same ← old different = {frame.same}; different ← previous total {frame.previous} × ({k} − 1) = {frame.different}.
    </p>}
  </>
}

function InitBeat({ run, frame }) {
  const { k } = run.input
  return <>
    <FenceOfFrame n={run.input.n} post={frame.post} />
    <CountBars same={frame.same} different={frame.different} />
    <p>Post {frame.post} can take any of the {k} colours, so different = {k} and same = 0.</p>
  </>
}

function DoneBeat({ run, frame }) {
  return <>
    <FenceOfFrame n={run.input.n} post={run.input.n} />
    <CountBars same={frame.same} different={frame.different} />
    <p>Ways = same + different = {frame.same} + {frame.different} = <output>{frame.output ?? run.result}</output></p>
  </>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id

  if (IMPLEMENTATION_PHASE[id]) {
    if (!beat?.frame) return <p>This step does not run for the current input.</p>
    const frame = beat.frame
    return <>
      <p>{beat.narration}</p>
      {id === 'impl-init' && <InitBeat run={run} frame={frame} />}
      {id === 'impl-extend' && <ExtendBeat run={run} frame={frame} />}
      {id === 'impl-done' && <DoneBeat run={run} frame={frame} />}
    </>
  }

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'rule-no-three-in-row') return <>
    <p>{TEXT[id]}</p>
    <RuleFence label="First fence" fence={RULE_VALID} />
    <RuleFence label="Second fence" fence={RULE_INVALID} />
  </>

  if (id === 'rule-same-or-different') return <>
    <p>{TEXT[id]}</p>
    <NextPostChoice k={run?.input?.k ?? 3} />
  </>

  if (id === 'edge-one-post' || id === 'edge-one-colour') {
    const sample = buildTrace(EDGE_INPUT[id])
    return <>
      <p>{TEXT[id]}</p>
      <p>Example with {sample.input.n} post{sample.input.n === 1 ? '' : 's'} and {sample.input.k} colour{sample.input.k === 1 ? '' : 's'}: the answer is <output>{sample.result}</output>.</p>
    </>
  }

  return <p>{TEXT[id] ?? scene.title}</p>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = IMPLEMENTATION_PHASE[scene.id]
  if (phase) {
    const frames = run.frames.filter(frame => frame.phase === phase)
    return frames.map(frame => ({
      title: scene.title,
      narration: `${frame.why ?? ''} ${frame.message ?? ''}`.trim(),
      frame,
    }))
  }
  if (EDGE_INPUT[scene.id]) {
    const sample = buildTrace(EDGE_INPUT[scene.id])
    return [{ title: scene.title, narration: TEXT[scene.id], sample: { n: sample.input.n, k: sample.input.k, result: sample.result } }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
