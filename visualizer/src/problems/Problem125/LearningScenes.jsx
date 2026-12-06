// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Scene ids are local to this folder; the walkthrough order is wired separately.

const CELL = {
  base: { minWidth: 28, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  kept: { background: 'var(--surface)', color: 'var(--text)' },
  pair: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  matched: { background: 'var(--surface)', color: 'var(--text)', fontWeight: 700, borderColor: 'var(--primary)' },
  removed: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.45, textDecoration: 'line-through' },
}

const SCENE_TEXT = {
  'input-output': 'The input is a string s of letters, digits and punctuation. The answer is true when s reads the same forwards and backwards once only letters and digits are kept, and case is ignored.',
  'req-filter': 'Characters that are not letters or digits do not take part in the check. Uppercase letters are read as lowercase, so the comparison ignores case. The kept characters form a new string that the two pointers will read.',
  'impl-init': 'The left pointer l starts at the first kept character and the right pointer r starts at the last one. Both point into the cleaned string, and the map back to the raw input is shown above it.',
  'impl-compare': 'While l is still left of r, the two pointed characters must match. If they differ, no reordering can fix it, so the function returns false at once.',
  'impl-advance': 'When the pair matches, both pointers move one step inward. The next pair is the next outer-to-inner pair of the cleaned string.',
  'impl-result': 'The loop ends when the pointers meet or cross. If no pair ever differed, every mirrored pair matched, so the answer is true.',
}

const STEP_TITLES = {
  'input-output': 'Input and output',
  'req-filter': 'Keep letters and digits',
  'impl-init': 'Place the pointers',
  'impl-compare': 'Compare the outer pair',
  'impl-advance': 'Move inward',
  'impl-result': 'Result',
}

const PHASE_FILTERS = {
  'impl-init': frame => frame.phase === 'init' && frame.l !== null && frame.l !== undefined,
  'impl-compare': frame => frame.phase === 'compare' && frame.compare,
  'impl-advance': frame => frame.phase === 'update',
  'impl-result': frame => frame.phase === 'done',
}

// Maps each cleaned index to its raw position, so pointers can be drawn on the original text.
function rawIndexOf(run, cleanIndex) {
  const hit = run.mapping ? run.mapping.find(m => m.cleanIndex === cleanIndex) : null
  return hit ? hit.rawIndex : -1
}

// The raw input, one cell per character. Dropped characters are struck through. Pointers show on the kept characters.
function RawStrip({ run, frame }) {
  const l = frame && typeof frame.l === 'number' ? frame.l : -1
  const r = frame && typeof frame.r === 'number' ? frame.r : -1
  const lRaw = l >= 0 ? rawIndexOf(run, l) : -1
  const rRaw = r >= 0 ? rawIndexOf(run, r) : -1
  const matched = new Set((frame?.matchedIndices ?? []).map(k => rawIndexOf(run, k)))
  const chars = run.rawChars ?? [...run.raw ?? ''].map((char, index) => ({ index, char, isKept: /[a-z0-9]/i.test(char) }))
  if (!chars.length) return <p><em>the input is empty</em></p>
  return <div aria-label="Raw input" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'flex-start', margin: '8px 0' }}>
    {chars.map(item => {
      const state = !item.isKept ? 'removed'
        : item.index === lRaw || item.index === rRaw ? 'pair'
        : matched.has(item.index) ? 'matched'
        : 'kept'
      const caption = item.index === lRaw ? 'l' : item.index === rRaw ? 'r' : item.isKept ? '' : 'dropped'
      return <span key={item.index} style={{ ...CELL.base, ...CELL[state] }}>
        <span>{item.char === ' ' ? ' ' : item.char}</span>
        <small style={{ fontSize: '0.7em', minHeight: '1em' }}>{caption}</small>
      </span>
    })}
  </div>
}

// The cleaned string the pointers actually walk over, with l and r marked.
function CleanedStrip({ frame }) {
  const text = frame?.cleaned ?? ''
  if (!text.length) return <p><em>the cleaned string is empty</em></p>
  return <div aria-label="Cleaned string" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {[...text].map((char, k) => {
      const state = k === frame.l || k === frame.r ? 'pair' : (frame.matchedIndices ?? []).includes(k) ? 'matched' : 'kept'
      const caption = k === frame.l ? 'l' : k === frame.r ? 'r' : ''
      return <span key={k} style={{ ...CELL.base, ...CELL[state] }}>
        <span>{char}</span>
        <small style={{ fontSize: '0.7em', minHeight: '1em' }}>{caption}</small>
      </span>
    })}
  </div>
}

function FilterScene({ run }) {
  const kept = (run.mapping ?? []).length
  const total = (run.raw ?? '').length
  return <>
    <RawStrip run={run} frame={null} />
    <CleanedStrip frame={{ cleaned: run.cleaned, l: -1, r: -1, matchedIndices: [] }} />
    <p>Kept <output>{kept}</output> of <output>{total}</output> characters. The comparison runs on the lowercase string <output>{run.cleaned || 'empty'}</output>.</p>
  </>
}

function StepFrame({ run, frame, title }) {
  return <section aria-label={title}>
    <RawStrip run={run} frame={frame} />
    <CleanedStrip frame={frame} />
    {frame.compare && <p>
      <output>{frame.compare.left.label}</output> is {frame.compare.left.value} and <output>{frame.compare.right.label}</output> is {frame.compare.right.value}. {frame.compare.verdict}
    </p>}
    <p>{frame.message}</p>
  </section>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  if (scene.id === 'input-output' || scene.id === 'req-filter') {
    return [{ title: scene.title ?? STEP_TITLES[scene.id], narration: SCENE_TEXT[scene.id] }]
  }
  const filter = PHASE_FILTERS[scene.id]
  if (!filter) return []
  const frames = run.frames.filter(filter)
  return frames.map(frame => ({ title: scene.title ?? STEP_TITLES[scene.id], narration: `${SCENE_TEXT[scene.id]} ${frame.message}`, frame }))
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const title = scene.title ?? STEP_TITLES[id]

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <RawStrip run={run} frame={null} />
    <p>Result for the current input: <output>{run.result === null || run.result === undefined ? 'not decided' : String(run.result)}</output></p>
  </>

  if (id === 'req-filter') return <>
    <p>{SCENE_TEXT[id]}</p>
    <FilterScene run={run} />
  </>

  const filter = PHASE_FILTERS[id]
  if (!filter) return <p>{SCENE_TEXT[id] ?? title}</p>
  const frames = run.frames.filter(filter)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <>
    <p>{SCENE_TEXT[id]}</p>
    <ol>{frames.map((frame, k) => <li key={k}><StepFrame run={run} frame={frame} title={title} /></li>)}</ol>
  </>
}
