// Guided-story scenes for Problem 87. Each picture is drawn from one frame of the same run
// the walkthrough uses: the pair under test, its split point, the orientation, and the memo table.
const TEXT = {
  'input-output': 'The input is an object with two equal-length lowercase strings, s1 and s2. The output is true when s2 can be made from s1 by repeatedly splitting a string into two non-empty parts and swapping those parts.',
  'question-pair': 'Each call asks one question: can the first string become the second? The question is about a pair of substrings, so the same pair can come back many times.',
  'base-equal': 'When both substrings are identical, no rearranging is needed. That pair is a scramble of itself, so the answer is true straight away.',
  'letter-check': 'Scrambles only move letters around, so both substrings must hold the same letters. Sorting each one and comparing the results rules out a mismatch before any split is tried.',
  'split-choose': 'Try every split point i. The first string is cut after i letters, and the second string is compared with that same cut or with a swapped cut.',
  'split-keep': 'With the orientation kept, the first i letters of the first string must match the first i letters of the second, and the rest must match the rest. Both halves are checked as smaller questions.',
  'split-swap': 'If the kept order fails, the halves may have been swapped. The first half must then match the last i letters of the second string, and the second half must match the first letters that remain.',
  'memo-reuse': 'This pair was already answered earlier in the run. The stored answer is reused, so no half of it is solved again.',
  'no-split': 'Every split point failed in both orientations. This pair cannot be a scramble, so false is stored for it and returned.',
  'answer': 'The full strings have been decided. The stored answer for the whole pair is the result the problem asks for.',
}

const COLOURS = {
  s1: { background: '#dbeafe', border: '#0284c7', color: '#0c4a6e' },
  s2: { background: '#fee2e2', border: '#dc2626', color: '#991b1b' },
  yes: { background: '#ecfdf5', border: '#10b981', color: '#047857' },
  no: { background: '#fef2f2', border: '#ef4444', color: '#991b1b' },
}

const CHIP = { display: 'inline-block', padding: '3px 7px', margin: '0 2px', borderRadius: 4, border: '1px solid', fontFamily: 'monospace', fontWeight: 700 }

// Frame filters: each scene shows the frames of one kind of decision.
const FILTERS = {
  'question-pair': frame => frame.phase === 'check',
  'base-equal': frame => frame.phase === 'base',
  'letter-check': frame => frame.phase === 'char_check',
  'split-choose': frame => frame.phase === 'recurse' && frame.branch == null && frame.splitIndex != null,
  'split-keep': frame => frame.phase === 'recurse' && frame.branch === 'keep',
  'split-swap': frame => frame.phase === 'recurse' && frame.branch === 'swap',
  'memo-reuse': frame => frame.phase === 'memo',
  'no-split': frame => frame.phase === 'not_found',
  'answer': frame => frame.phase === 'done',
}

// Story beats for one scene. A scene with no matching frame in this run gives no beats,
// so the walkthrough shows the default text for it.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

// A word split into two chips at the cut. With no cut, the whole word is one chip.
function Halves({ text, cut, tone }) {
  if (cut == null) return <span style={{ ...CHIP, ...COLOURS[tone] }}>{text || '∅'}</span>
  return <span>
    <span style={{ ...CHIP, ...COLOURS[tone] }}>{text.slice(0, cut) || '∅'}</span>
    <span style={{ color: '#b45309', fontWeight: 900 }}>|</span>
    <span style={{ ...CHIP, ...COLOURS[tone] }}>{text.slice(cut) || '∅'}</span>
  </span>
}

// The pair under test, with the chosen split and orientation shown as the two sub-questions.
function PairQuestion({ frame, n }) {
  const split = frame.splitIndex
  const swapped = frame.branch === 'swap'
  if (split == null) {
    return <>
      <p>Pair: <Halves text={frame.a} tone="s1" /> to <Halves text={frame.b} tone="s2" /></p>
    </>
  }
  const targetLeft = swapped ? frame.b.slice(n - split) : frame.b.slice(0, split)
  const targetRight = swapped ? frame.b.slice(0, n - split) : frame.b.slice(split)
  return <>
    <p>Split a after {split}: <Halves text={frame.a} cut={split} tone="s1" /></p>
    <p>{swapped ? 'Swapped' : 'Kept'} orientation against b: <Halves text={frame.b} cut={swapped ? n - split : split} tone="s2" /></p>
    <p>Sub-question 1: <span style={{ ...CHIP, ...COLOURS.s1 }}>{frame.a.slice(0, split)}</span> to <span style={{ ...CHIP, ...COLOURS.s2 }}>{targetLeft}</span></p>
    <p>Sub-question 2: <span style={{ ...CHIP, ...COLOURS.s1 }}>{frame.a.slice(split)}</span> to <span style={{ ...CHIP, ...COLOURS.s2 }}>{targetRight}</span></p>
  </>
}

// Memo table: the most recent entries, coloured by stored answer.
function MemoTable({ memo }) {
  const tail = memo.slice(-8)
  if (!tail.length) return <p><em>Memo table is empty.</em></p>
  return <div aria-label="Memo table" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    <small>Memo ({memo.length} stored):</small>
    {tail.map(entry => <span key={entry.key} style={{ ...CHIP, fontSize: 12, ...(entry.value ? COLOURS.yes : COLOURS.no) }}>
      {entry.key.replace('|', ' to ')} = {String(entry.value)}
    </span>)}
  </div>
}

function Result({ value }) {
  if (value == null) return null
  const colours = value ? COLOURS.yes : COLOURS.no
  return <div role="status" style={{ padding: 10, borderRadius: 6, border: '2px solid', textAlign: 'center', fontWeight: 800, fontFamily: 'monospace', ...colours }}>
    {value ? 'True: scramble' : 'False: not a scramble'}
  </div>
}

// Renders the frame of the current beat. Text-only scenes have no frame and show the narration.
export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame
  const n = run?.input?.s1?.length ?? 0
  return <section aria-label={`${scene.title} picture`} style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: 4 }}>
    <div>
      <strong>Input</strong>
      <div style={{ margin: '4px 0' }}>
        <Halves text={run?.input?.s1 ?? ''} tone="s1" /> and <Halves text={run?.input?.s2 ?? ''} tone="s2" />
      </div>
    </div>
    {frame && <>
      <p>Depth {frame.depth}. {frame.message}</p>
      {scene.id === 'split-choose' || scene.id === 'split-keep' || scene.id === 'split-swap'
        ? <PairQuestion frame={frame} n={n} />
        : <PairQuestion frame={{ ...frame, splitIndex: null, branch: null }} n={n} />}
      {scene.id === 'letter-check' && <p>Sorted a: <span style={CHIP}>{[...frame.a].sort().join('')}</span> Sorted b: <span style={CHIP}>{[...frame.b].sort().join('')}</span></p>}
      <MemoTable memo={frame.memo} />
      <Result value={frame.result} />
    </>}
    {!frame && <p>{TEXT[scene.id]}</p>}
  </section>
}
