// Scenes for the guided story of Problem 482. Every picture is drawn from the frames of the same run
// the walkthrough uses, so the boxes on screen match the pseudocode line being read.
import { buildTrace, parseInput } from './algorithm.js'

const SCENE_TEXT = {
  'input-output': 'The input is a key of letters, digits and dashes, plus a group size k on the second line. The output is the same letters with dashes removed, uppercased, and regrouped into blocks of k joined by dashes.',
  'req-clean': 'Every dash is removed, and every other character is uppercased. The order of the remaining characters never changes. Only the grouping step decides where dashes go.',
  'req-groups': 'Each block holds exactly k characters, except possibly the leftmost block, which may be shorter. The shorter block is the one that remains after the full blocks are cut from the right.',
  'expected-answer': 'The answer is the cleaned characters split into blocks, joined with dashes. If no character survives cleaning, the answer is the empty string.',
  'edge-empty-cleaned': 'A key made only of dashes leaves nothing to group. The check on the cleaned list stops the work and returns the empty string.',
  'edge-short-first': 'Here 5 characters are split with k = 2. Cutting from the right gives full blocks and one short block on the left, which is exactly the required shape.',
  'edge-exact-multiple': 'When the length is a multiple of k, every block is full and no shorter block appears. The loop still ends the same way, at a boundary of 0.',
  'edge-k-larger': 'When k is larger than the cleaned list, one window covers everything. The loop forms a single group and then stops.',
  'impl-clean': 'Each character is read once. A dash is skipped, and any other character is appended in uppercase to the cleaned list.',
  'impl-check': 'The check asks whether any characters survived. The grouping loop starts only when the cleaned list is not empty, and the boundary starts at its end.',
  'impl-window': 'The loop repeats while characters remain left of the boundary. The window is the last k characters before the boundary, or fewer when the start of the list is reached.',
  'impl-prepend': 'The group is put in front of the groups already formed, and the boundary moves to where that group began. This keeps the blocks in their original order.',
  'impl-join': 'Once the boundary reaches 0, every character belongs to a group. Joining the groups with dashes gives the answer.',
  'intuition-right-to-left': 'Groups are cut from the right because the short block must be the leftmost one. Cutting from the left would leave the short block on the right instead.',
  'alt-left-chunks': 'Cutting from the left is a natural first idea. It gives a different answer when the length is not a multiple of k, because the short block ends up on the right. The required shape needs the right-to-left cut.',
  'chosen-strategy': 'The solution cleans the key in one pass, then cuts groups from the right in one more pass. Each character is handled a constant number of times, so the total time is O(n) and the space is O(n).',
}

// Frame filters for the implementation scenes. Each scene shows the frames for one part of the code.
const FILTERS = {
  'impl-clean': frame => frame.phase === 'skip' || frame.phase === 'keep',
  'impl-check': frame => frame.phase === 'check' || frame.phase === 'groups',
  'impl-window': frame => frame.phase === 'loop' || frame.phase === 'window',
  'impl-prepend': frame => frame.phase === 'prepend' || frame.phase === 'advance',
  'impl-join': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-clean': 'Read the next character of the key.',
  'impl-check': 'Check whether anything survived cleaning.',
  'impl-window': 'Take the window of up to k characters before the boundary.',
  'impl-prepend': 'Place the group at the front and move the boundary.',
  'impl-join': 'Join the groups with dashes.',
}

const EDGE_EXAMPLES = [
  { sceneId: 'edge-empty-cleaned', label: 'Only dashes', s: '--', k: 3 },
  { sceneId: 'edge-short-first', label: 'Short block on the left', s: 'a-bc-d-e', k: 2 },
  { sceneId: 'edge-exact-multiple', label: 'Length is a multiple of k', s: 'abcd', k: 2 },
  { sceneId: 'edge-k-larger', label: 'k is larger than the key', s: 'ab', k: 5 },
]

// Splits from the left, so the short block would fall on the right. Used for the contrast scene.
function chunkFromLeft(text, k) {
  const out = []
  for (let i = 0; i < text.length; i += k) out.push(text.slice(i, i + k))
  return out.join('-')
}

const CELL = {
  base: { minWidth: 28, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-block' },
  plain: { background: 'var(--surface)', color: 'var(--text)' },
  current: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  window: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', opacity: 0.75, fontWeight: 700 },
  dash: { background: 'var(--surface)', color: 'var(--text-muted, #64748b)', textDecoration: 'line-through' },
}

function Row({ label, children }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center', margin: '6px 0' }}>{children}</div>
}

// The original key, with the character being read highlighted.
function KeyRow({ run, current }) {
  return <Row label="Original key">
    {[...run.input.s].map((ch, i) => <span key={i} style={{ ...CELL.base, ...(i === current ? CELL.current : ch === '-' ? CELL.dash : CELL.plain) }}>{ch}</span>)}
  </Row>
}

// The cleaned list, with the window highlighted when the frame has one.
function CleanedRow({ frame }) {
  if (!frame.cleaned.length) return <p><em>nothing kept yet</em></p>
  const hasWindow = frame.start != null && frame.end != null && (frame.phase === 'window' || frame.phase === 'prepend' || frame.phase === 'advance' || frame.phase === 'loop')
  return <Row label="Cleaned list">
    {frame.cleaned.map((ch, i) => {
      const inWindow = hasWindow && frame.phase !== 'loop' && i >= frame.start && i < frame.end
      const newest = frame.phase === 'keep' && i === frame.cleaned.length - 1
      return <span key={i} style={{ ...CELL.base, ...(inWindow ? CELL.window : newest ? CELL.current : CELL.plain) }}>{ch}</span>
    })}
  </Row>
}

// The groups formed so far, the newest one highlighted.
function GroupsRow({ frame }) {
  if (!frame.groups.length) return <p><em>no groups yet</em></p>
  return <Row label="Groups so far">
    {frame.groups.map((group, i) => <span key={`${i}-${group}`} style={{ ...CELL.base, ...(i === 0 && frame.phase === 'prepend' ? CELL.current : CELL.plain) }}>{group}</span>)}
  </Row>
}

// The frame's own explanation, plus the comparison when the frame has one.
function FrameNote({ frame }) {
  return <>
    <p>{frame.why}</p>
    {frame.compare && <p><output>{frame.compare.verdict}</output></p>}
  </>
}

function FrameList({ run, filter, text }) {
  const frames = run.frames.filter(filter)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <>
    <p>{text}</p>
    <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      {frame.i != null && <KeyRow run={run} current={frame.i} />}
      <CleanedRow frame={frame} />
      <GroupsRow frame={frame} />
      <FrameNote frame={frame} />
    </li>)}</ol>
  </>
}

function FinalOutcome({ run }) {
  const last = run.frames.at(-1)
  return <>
    <KeyRow run={run} current={null} />
    <CleanedRow frame={last} />
    <GroupsRow frame={last} />
    <p>Result for the current input: <output>{run.result === '' ? '(empty string)' : run.result}</output></p>
  </>
}

function EdgeExample({ sceneId }) {
  const example = EDGE_EXAMPLES.find(item => item.sceneId === sceneId)
  if (!example) return null
  const sample = buildTrace({ s: example.s, k: example.k })
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong>: key <code>{example.s}</code>, k = {example.k}</p>
    <FinalOutcome run={sample} />
  </section>
}

// Two cut directions side by side on the same cleaned characters.
function DirectionContrast({ run }) {
  const cleaned = run.input.s.replace(/-/g, '').toUpperCase()
  const k = run.input.k
  const rightFirst = run.result || '(empty)'
  const leftFirst = cleaned ? chunkFromLeft(cleaned, k) : '(empty)'
  return <>
    <p>Cleaned characters: <code>{cleaned || '(none)'}</code>, k = {k}.</p>
    <Row label="Cut from the right (used)">
      <output>{rightFirst}</output>
    </Row>
    <Row label="Cut from the left (not used)">
      <output>{leftFirst}</output>
    </Row>
  </>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export function traceFor(text) {
  return buildTrace(parseInput(text))
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (FILTERS[id]) {
    return <FrameList run={run} filter={FILTERS[id]} text={SCENE_TEXT[id] ?? IMPLEMENTATION_TEXT[id]} />
  }

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample sceneId={id} />
  </>

  if (id === 'input-output' || id === 'expected-answer' || id === 'req-clean' || id === 'req-groups') return <>
    <p>{SCENE_TEXT[id]}</p>
    <FinalOutcome run={run} />
  </>

  if (id === 'intuition-right-to-left' || id === 'alt-left-chunks') return <>
    <p>{SCENE_TEXT[id]}</p>
    <DirectionContrast run={run} />
  </>

  if (id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <FinalOutcome run={run} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
