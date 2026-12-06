// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// Authored edge inputs, written for this site. Each one is tied to an edge scene.
export const edgeExamples = [
  { sceneId: 'edge-padding', label: 'Missing revisions count as 0', input: '{"version1":"7.0.0.0","version2":"7"}' },
  { sceneId: 'edge-longer-wins', label: 'Longer version with a zero-equal prefix', input: '{"version1":"4.9","version2":"4.9.1"}' },
  { sceneId: 'edge-numeric', label: 'Revisions are compared as numbers', input: '{"version1":"10.2","version2":"9.9"}' },
]

// Implementation scenes show the trace frames that match one part of the code.
export const IMPLEMENTATION_FILTERS = {
  'impl-split': frame => frame.phase === 'init' || frame.phase === 'split',
  'impl-compare': frame => frame.phase === 'compare',
  'impl-decide': frame => frame.phase === 'decide' || (frame.phase === 'done' && frame.result !== 0),
  'impl-equal': frame => frame.phase === 'done' && frame.result === 0,
}

const IMPLEMENTATION_TEXT = {
  'impl-split': 'Split both strings at the dots and read every revision as a whole number. The lengths tell us how many revisions each version has.',
  'impl-compare': 'For each index, read the revision from both versions. If one version has no revision at that index, use 0 instead.',
  'impl-decide': 'The first pair that differs decides the answer. A smaller revision returns -1 and a larger one returns 1, and nothing after it is read.',
  'impl-equal': 'The loop ends without a difference, so every revision matched, with missing ones counted as 0. Return 0.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is a JSON object with two strings, version1 and version2. Each string is dot-separated revisions such as 1.2.3. The output is -1, 0 or 1 for whether version1 is smaller, equal or larger.',
  'expected-answer': 'Versions are compared one revision at a time, from left to right. The first revision that differs decides the order. If every revision matches, the versions are equal.',
  'req-revision-order': 'Revisions are compared by position, not by the whole string. The first revision matters most, so later revisions are only read when the earlier ones match.',
  'req-numeric': 'Each revision is a number, so 10 is larger than 9 even though "10" comes before "9" as text. Comparing the text would give the wrong answer, so the revisions are read as whole numbers.',
  'req-missing-zero': 'When one version has more revisions, the shorter version is treated as having 0 at the missing positions. So 4.9 is the same as 4.9.0 and is smaller than 4.9.1.',
  'edge-padding': 'Trailing zeros do not change a version, so 7.0.0.0 equals 7. The missing revisions are read as 0 and every pair matches, which gives 0.',
  'edge-longer-wins': 'In 4.9 and 4.9.1, the first two revisions match. The first version then has an implied 0 where the second has 1, so the second version is larger and the answer is -1.',
  'edge-numeric': 'In 10.2 and 9.9, the first revisions are 10 and 9. Because 10 is larger, the answer is 1 and the second revisions are never read.',
  'intuition-first-difference': 'The first differing revision settles the comparison, because the earlier revisions are equal and the later ones only break ties. A loop that stops at the first difference therefore gives the answer.',
  'alt-string-compare': 'Comparing the strings as text is wrong, because "10" sorts before "9". Padding and comparing each revision with leading zeros removed gives the same answer, but it does more work than reading each revision as a number.',
  'chosen-strategy': 'Split both versions once, then walk the revisions together and stop at the first difference. The method takes O(m + n) time, and each revision is read once.',
}

// Scenes in the order the story presents them, grouped by stage.
export const SCENES = [
  { id: 'input-output', title: 'Input and output', stage: 'problem' },
  { id: 'expected-answer', title: 'Expected answer', stage: 'problem' },
  { id: 'req-revision-order', title: 'Compare left to right', stage: 'requirements' },
  { id: 'req-numeric', title: 'Numbers, not text', stage: 'requirements' },
  { id: 'req-missing-zero', title: 'Missing revisions', stage: 'requirements' },
  { id: 'impl-split', title: 'Split the versions', stage: 'implementation' },
  { id: 'impl-compare', title: 'Compare a revision', stage: 'implementation' },
  { id: 'impl-decide', title: 'First difference', stage: 'implementation' },
  { id: 'impl-equal', title: 'All equal', stage: 'implementation' },
  { id: 'edge-padding', title: 'Trailing zeros', stage: 'edge' },
  { id: 'edge-longer-wins', title: 'Longer version', stage: 'edge' },
  { id: 'edge-numeric', title: 'Numeric revisions', stage: 'edge' },
  { id: 'intuition-first-difference', title: 'Why stop early', stage: 'intuition' },
  { id: 'alt-string-compare', title: 'Text comparison', stage: 'alternatives' },
  { id: 'chosen-strategy', title: 'Chosen strategy', stage: 'strategy' },
]

const traceFor = input => buildTrace(parseInput(input))

const relation = (a, b) => (BigInt(a) < BigInt(b) ? '<' : BigInt(a) > BigInt(b) ? '>' : '=')

const CELL = {
  base: { minWidth: 52, textAlign: 'center', fontFamily: 'monospace', padding: '6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  plain: { background: 'var(--surface)', color: 'var(--text)' },
  implied: { background: 'transparent', color: 'var(--text)', borderStyle: 'dashed', opacity: 0.7 },
  current: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
}

// Two revision rails aligned by index. The current index is highlighted and missing revisions show as implied 0.
function RevisionRails({ run, index }) {
  const first = run.frames[0]
  const count = Math.max(first.rev1.length, first.rev2.length)
  // Raw revision text is shown so leading zeros stay visible, as they are in the input.
  const rail = (label, revisions) => <div aria-label={label} style={{ margin: '6px 0' }}>
    <strong>{label}</strong>
    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginTop: 4 }}>
      {Array.from({ length: count }, (_, k) => {
        const present = k < revisions.length
        const style = { ...CELL.base, ...(index === k ? CELL.current : present ? CELL.plain : CELL.implied) }
        return <span key={k} style={style}>
          <small>[{k}]</small>
          <b>{present ? revisions[k] : '0'}</b>
          {!present && <em style={{ fontSize: '0.7em', fontStyle: 'normal' }}>implied</em>}
        </span>
      })}
    </div>
  </div>
  return <>
    {rail(`version1: ${run.input.version1}`, first.rev1)}
    {rail(`version2: ${run.input.version2}`, first.rev2)}
  </>
}

// Shows one frame's comparison as a sentence and as the relation between the two numbers.
function ComparisonLine({ frame }) {
  if (frame.a == null || frame.b == null) return null
  return <p role="status" style={{ fontWeight: 700 }}>
    Revision {frame.i ?? '-'}: {frame.a} {relation(frame.a, frame.b)} {frame.b}
  </p>
}

function Outcome({ run }) {
  const final = run.frames[run.frames.length - 1]
  return <>
    <RevisionRails run={run} index={null} />
    <p>Result for the current input: <output>{run.result}</output></p>
    <p role="status">{final.message}</p>
  </>
}

function EdgeExample({ scene }) {
  const example = edgeExamples.find(item => item.sceneId === scene.id)
  if (!example) return null
  const sample = traceFor(example.input)
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <RevisionRails run={sample} index={null} />
    <p>Result for this example: <output>{sample.result}</output></p>
  </section>
}

// A small picture of the alignment rule: the two sides are the same length, and the missing side reads as 0.
function AlignmentNote() {
  return <p style={{ fontSize: 13 }}>Revisions line up by index. A missing revision on the shorter side is read as 0.</p>
}

// Shows the numeric and text ordering side by side for the same two revisions.
function NumericContrast() {
  return <figure aria-label="Numeric versus text order" style={{ margin: '8px 0' }}>
    <p>As text, "10" sorts before "9". As numbers, 10 is larger than 9, so the second version is smaller in the first revision.</p>
    <p>Result for 10.2 and 9.9: <output>{traceFor('{"version1":"10.2","version2":"9.9"}').result}</output></p>
  </figure>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.why || frame.message}</p>
      <ComparisonLine frame={frame} />
      <RevisionRails run={run} index={frame.i ?? null} />
    </li>)}</ol>
  }

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-numeric') return <>
    <p>{SCENE_TEXT[id]}</p>
    <NumericContrast />
  </>

  if (id === 'req-missing-zero') return <>
    <p>{SCENE_TEXT[id]}</p>
    <AlignmentNote />
    <RevisionRails run={traceFor('{"version1":"4.9","version2":"4.9.1"}')} index={2} />
  </>

  return <p>{SCENE_TEXT[id]}</p>
}

// Narration for one scene. Implementation scenes give one beat per matching frame, drawn from the run.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({
      title: scene.title,
      narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`,
      frame,
    }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}
