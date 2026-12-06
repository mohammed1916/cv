// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// Narration for the non-implementation scenes. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is an object with two fields, s and t, each a string of up to 30 lowercase letters. The output is true when exactly one insert, delete or replace turns one string into the other, and false otherwise.',
  'expected-answer': 'Two equal strings are not one edit apart, because zero edits is not exactly one. The answer is true only when the strings differ in exactly one place (same length) or when one string is the other with exactly one extra character inserted.',
  'req-length-gap': 'One edit changes the length by at most one. So if the lengths differ by two or more, the answer is false straight away, and the strings are never scanned.',
  'req-one-edit': 'With equal lengths the one edit must be a replace at the first mismatch. With lengths differing by one, the one edit must be an insert into the shorter string at the first mismatch, which is the same as a delete from the longer one. Swapping makes s the shorter string, so only one direction needs handling.',
  'edge-empty': 'Two empty strings are equal, so they are not one edit apart and the answer is false. An empty string and a single letter are one insert apart, so the answer is true. The scan handles both without special code.',
  'edge-equal': 'Equal strings have no mismatch, so the scan reaches the end of s with the same length. The length check then requires one extra character in t, which fails, so the answer is false.',
  'edge-prefix-insert': 'When s is a prefix of t, the scan reaches the end of s with no mismatch. The one edit is then an extra character at the end of t, so the answer is true only if t is exactly one character longer.',
  'edge-replace': 'With equal lengths and one differing position, the first mismatch is also the only mismatch. The tails after it match, so the one replace fixes the pair and the answer is true.',
  'edge-swap-order': 'The swap lets the scan treat the shorter string as s, so the insert case is always handled the same way. Here the first input is longer, so the strings are swapped before the scan.',
}

// Implementation scenes show the trace frames of one phase of the code.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'start',
  'impl-length': frame => frame.phase === 'length',
  'impl-scan': frame => frame.phase === 'scan',
  'impl-mismatch': frame => frame.phase === 'mismatch',
  'impl-tail': frame => frame.phase === 'tail',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Read both strings and their lengths. Nothing has been scanned yet.',
  'impl-length': 'Check the length gap first. If it is more than one, one edit cannot fix it. Otherwise swap when needed so s is the shorter string.',
  'impl-scan': 'Advance i while s[i] and t[i] are equal. Each equal index needs no edit, so the scan keeps going.',
  'impl-mismatch': 'The loop stopped at a mismatch. The one allowed edit must happen at this index.',
  'impl-tail': 'Compare what remains after the one edit. The tails must match exactly, with no further edits allowed.',
  'impl-done': 'The function returns the result found by the length check, the prefix check, or the tail comparison.',
}

// Authored sample inputs for the edge scenes. Each one is tied to a scene so the scene can show it.
export const edgeExamples = [
  { sceneId: 'edge-empty', label: 'Empty and one letter', input: '{"s":"","t":"q"}' },
  { sceneId: 'edge-equal', label: 'Equal strings', input: '{"s":"tide","t":"tide"}' },
  { sceneId: 'edge-prefix-insert', label: 'Prefix with one extra letter', input: '{"s":"pine","t":"pines"}' },
  { sceneId: 'edge-replace', label: 'One replaced letter', input: '{"s":"lantern","t":"lantorn"}' },
  { sceneId: 'edge-swap-order', label: 'Longer string given first', input: '{"s":"cart","t":"cat"}' },
]

export function traceFor(input) {
  return buildTrace(parseInput(input))
}

// The story beats for one scene. Implementation scenes emit one beat per matching frame.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    const frames = run.frames.filter(filter)
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

function Row({ label, text, cellClass }) {
  return <div className="lt161-row">
    <span className="lt161-label">{label}</span>
    {text.length === 0 ? <span className="lt161-empty">empty string</span> : [...text].map((ch, i) => (
      <span key={i} className={`lt161-cell ${cellClass(i)}`} title={`index ${i}`}>{ch}</span>
    ))}
  </div>
}

// Both strings at one moment. Matched prefix is green, the first difference red, the tail amber.
function StringGrid({ s, t, i, mismatch }) {
  const scanned = i ?? 0
  const cellClass = index => {
    if (mismatch !== null && mismatch !== undefined && index === mismatch) return 'lt161-cell--mismatch'
    if (index < scanned) return 'lt161-cell--match'
    if (mismatch !== null && mismatch !== undefined && index > mismatch) return 'lt161-cell--tail'
    return ''
  }
  const longer = Math.max(s.length, t.length, 1)
  return <div className="lt161-grid" style={{ '--lt161-cols': longer }}>
    <Row label="s" text={s} cellClass={cellClass} />
    <Row label="t" text={t} cellClass={cellClass} />
  </div>
}

// The two tails that the code compares after the one edit, read from the frame's own comparison.
function TailCompare({ compare }) {
  if (!compare?.left || !compare?.right) return null
  return <div className="lt161-tails" aria-label="Tails compared">
    <p><strong>{compare.left.label}</strong>: <output>{compare.left.value || 'empty string'}</output></p>
    <p><strong>{compare.right.label}</strong>: <output>{compare.right.value || 'empty string'}</output></p>
    <p>{compare.verdict}</p>
  </div>
}

// Length gap: the two numbers the length check compares.
function LengthGap({ compare }) {
  if (!compare?.left || !compare?.right) return null
  return <p className="lt161-note">{compare.left.label} = {compare.left.value}, {compare.right.label} = {compare.right.value}. {compare.verdict}</p>
}

function Outcome({ run }) {
  const { frames } = run
  const last = frames[frames.length - 1] || {}
  return <>
    <StringGrid s={run.input.s} t={run.input.t} i={null} mismatch={null} />
    <p className="lt161-note">Result for the current input: <output>{String(run.result)}</output>. {last.message}</p>
  </>
}

function EdgeExample({ scene }) {
  const example = edgeExamples.find(item => item.sceneId === scene.id)
  if (!example) return null
  const sample = traceFor(example.input)
  const last = sample.frames[sample.frames.length - 1] || {}
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <StringGrid s={sample.input.s} t={sample.input.t} i={null} mismatch={null} />
    <p className="lt161-note">Result for this example: <output>{String(sample.result)}</output>. {last.message}</p>
  </section>
}

function ImplementationBeats({ run, id }) {
  const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    <StringGrid s={frame.s} t={frame.t} i={frame.i} mismatch={frame.mismatch} />
    {id === 'impl-tail' && <TailCompare compare={frame.compare} />}
    {id === 'impl-length' && <LengthGap compare={frame.compare} />}
  </li>)}</ol>
}

function EditNeeded({ run }) {
  const frame = run.frames.find(f => f.mismatch !== null && f.mismatch !== undefined)
  if (!frame) return <p className="lt161-note">No mismatch was reached, so no edit was needed inside the strings.</p>
  const same = frame.s.length === frame.t.length
  return <p className="lt161-note">
    {same
      ? `Replace at index ${frame.mismatch}: change t's letter to match s, then compare what follows.`
      : `Insert one letter into s at index ${frame.mismatch} (equivalently, delete it from t), then compare what follows.`}
  </p>
}

function SceneBody({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) return <>
    <p>{IMPLEMENTATION_TEXT[id]}</p>
    <ImplementationBeats run={run} id={id} />
  </>

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-length-gap') return <>
    <p>{SCENE_TEXT[id]}</p>
    <LengthGap compare={run.frames.find(f => f.compare && f.phase === 'length')?.compare} />
  </>

  if (id === 'req-one-edit') return <>
    <p>{SCENE_TEXT[id]}</p>
    <EditNeeded run={run} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}

// Styles for the scenes, using the page's own colour variables.
const LEARNING_STYLE = `
  .lt161-grid{display:flex;flex-direction:column;gap:6px;margin:8px 0}
  .lt161-row{display:flex;flex-wrap:wrap;gap:4px;align-items:center;min-height:32px}
  .lt161-label{width:20px;font-weight:700;font-size:12px}
  .lt161-cell{display:inline-flex;align-items:center;justify-content:center;min-width:26px;height:28px;padding:0 4px;border:1px solid var(--border);border-radius:4px;font-family:monospace;font-size:13px}
  .lt161-cell--match{background:#dcfce7;border-color:#22c55e;color:#166534}
  .lt161-cell--mismatch{background:#fee2e2;border:2px solid #dc2626;color:#991b1b;font-weight:700}
  .lt161-cell--tail{background:#fef3c7;border-color:#d97706;color:#92400e}
  .lt161-note{margin:6px 0 0;font-size:12px;color:var(--text-muted)}
  .lt161-empty{color:var(--text-muted);font-size:12px}
`;

export default function LearningScenes({ scene, run }) {
  return <div className="lt161-scene">
    <SceneBody scene={scene} run={run} />
    <style>{LEARNING_STYLE}</style>
  </div>
}
