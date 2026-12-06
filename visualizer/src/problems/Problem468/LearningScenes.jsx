// Scenes for the guided story. Every picture is drawn from the same trace the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

const RULES = {
  IPv4: 'Four groups, each 1 to 3 decimal digits, no leading zero, value at most 255.',
  IPv6: 'Eight groups, each 1 to 4 hexadecimal digits.',
}

// Authored inputs for the edge scenes. They are our own examples, not statement examples.
const EDGE_EXAMPLES = [
  { sceneId: 'edge-ipv4-valid', label: 'A plain dotted address', input: '10.0.0.255' },
  { sceneId: 'edge-group-count', label: 'Too few dotted groups', input: '1.2.3' },
  { sceneId: 'edge-leading-zero', label: 'A group with a leading zero', input: '10.01.0.1' },
  { sceneId: 'edge-ipv4-range', label: 'A group above 255', input: '10.0.0.256' },
  { sceneId: 'edge-ipv6-valid', label: 'Eight full colon groups', input: '1:2:3:4:5:6:7:8' },
  { sceneId: 'edge-no-shortcut', label: 'A double colon is not a shortcut', input: '2001:db8::1' },
  { sceneId: 'edge-no-separator', label: 'No dot and no colon', input: 'abc123' },
  { sceneId: 'edge-empty-query', label: 'Empty query', input: '' },
]

// Implementation scenes: one per trace phase. Each shows the frames of that phase.
const IMPLEMENTATION_PHASES = {
  'impl-start': 'start',
  'impl-family': 'family',
  'impl-split': 'split',
  'impl-group': 'group',
  'impl-verdict': 'verdict',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Read the whole query first. Nothing has been judged yet.',
  'impl-family': 'Look for a dot or a colon. A dot selects IPv4, a colon selects IPv6, and if neither is present the answer is Neither.',
  'impl-split': 'Split on the chosen separator and compare the number of groups with the required count: 4 for IPv4, 8 for IPv6.',
  'impl-group': 'Check each group in order against that family\'s rule. The first group that fails decides the answer.',
  'impl-verdict': 'Return the family name when every check passed, otherwise return Neither.',
}

export const SCENE_TEXT = {
  'input-output': 'The input is one query string. The output is "IPv4", "IPv6" or "Neither". Only the query text matters, so the check is a pure string test.',
  'expected-answer': 'An address is valid only when it matches one complete family pattern. A partly correct string is still Neither.',
  'req-family-separator': 'The separator decides which family is tested. IPv4 uses dots and IPv6 uses colons, so a string never needs both rules at once.',
  'req-group-rules': 'Each family checks its groups differently. IPv4 groups are decimal numbers in range, while IPv6 groups are short hexadecimal blocks.',
  'edge-ipv4-valid': 'A string with three dots and four small decimal groups passes every IPv4 rule, so the answer is IPv4.',
  'edge-group-count': 'Three groups after splitting on dots is one short of four. The count check stops the check before any group is read.',
  'edge-leading-zero': 'The group 01 has a digit after a leading zero. The rule rejects it even though its value is small.',
  'edge-ipv4-range': 'The group 256 has the right number of digits but its value is above 255, so the address is Neither.',
  'edge-ipv6-valid': 'Eight groups with one to four hexadecimal digits each pass every IPv6 rule, so the answer is IPv6.',
  'edge-no-shortcut': 'The double colon leaves an empty group, and the count is not eight. The shortcut is not allowed here, so the answer is Neither.',
  'edge-no-separator': 'With no dot and no colon, neither family can apply. The check never splits the string.',
  'edge-empty-query': 'An empty query has no separator, so the answer is Neither. The code still returns a value and does not fail.',
  ...IMPLEMENTATION_TEXT,
}

// Group states drawn from one frame. A group is ok when it was passed, bad when it failed, and current when it is being checked.
function groupStates(frame) {
  const count = frame.groups?.length ?? 0
  const states = Array(count).fill('todo')
  if (frame.phase === 'group') {
    for (let i = 0; i < frame.groupIndex; i++) states[i] = 'ok'
    states[frame.groupIndex] = frame.groupOk === false ? 'bad' : 'current'
  } else if (frame.phase === 'verdict' && frame.groupIndex !== undefined) {
    for (let i = 0; i < frame.groupIndex; i++) states[i] = 'ok'
    states[frame.groupIndex] = 'bad'
  } else if (frame.phase === 'verdict' && frame.result !== 'Neither') {
    states.fill('ok')
  }
  return states
}

const CHIP_STYLE = {
  todo: { background: 'var(--surface)', color: 'var(--text)' },
  current: { background: '#fef08a', borderColor: '#eab308', color: '#854d0e' },
  ok: { background: '#d1fae5', borderColor: '#10b981', color: '#047857' },
  bad: { background: '#fee2e2', borderColor: '#dc2626', color: '#991b1b' },
}

// The query split into groups, one chip per group. Chip colour is the group state.
function GroupChips({ frame }) {
  const groups = frame.groups ?? []
  if (!groups.length) return <small>No groups were made, because the separator check stopped first.</small>
  const states = groupStates(frame)
  return <div aria-label="Groups" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {groups.map((group, index) => <span key={index} style={{
      display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 40, padding: '4px 6px',
      border: '2px solid var(--border)', borderRadius: 6, fontFamily: 'monospace', fontWeight: 700, wordBreak: 'break-all',
      ...CHIP_STYLE[states[index]],
    }}>
      <small style={{ fontSize: '0.7em', fontWeight: 400 }}>{index}</small>
      {group === '' ? '(empty)' : group}
    </span>)}
  </div>
}

// The two family tests side by side. The family the trace chose is highlighted.
function FamilyChoice({ family }) {
  const options = [
    { key: 'IPv4', text: "contains '.', so test IPv4" },
    { key: 'IPv6', text: "contains ':', so test IPv6" },
  ]
  return <ul aria-label="Family choice" style={{ listStyle: 'none', padding: 0, margin: '8px 0', display: 'grid', gap: 6 }}>
    {options.map(option => <li key={option.key} style={{
      padding: 8, borderRadius: 6, border: '1px solid var(--border)',
      background: family === option.key ? 'var(--primary)' : 'var(--surface)',
      color: family === option.key ? 'var(--on-primary, #fff)' : 'var(--text)',
      fontWeight: family === option.key ? 700 : 400,
    }}>{option.text}</li>)}
    <li style={{ padding: 8, borderRadius: 6, border: '1px solid var(--border)', background: family === null ? 'var(--primary)' : 'var(--surface)', color: family === null ? 'var(--on-primary, #fff)' : 'var(--text)' }}>
      neither separator is present, so the answer is Neither
    </li>
  </ul>
}

function Outcome({ run }) {
  const shown = run.input === '' ? 'empty query' : run.input
  return <>
    <p>Query: <output>{shown}</output></p>
    <p>Result for the current query: <output>{run.result}</output></p>
  </>
}

// Runs the same trace for an authored example and shows its final groups and result.
function EdgeExample({ sceneId }) {
  const example = EDGE_EXAMPLES.find(item => item.sceneId === sceneId)
  if (!example) return null
  const sample = buildTrace(parseInput(example.input))
  const last = sample.frames[sample.frames.length - 1]
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong>: query <output>{example.input === '' ? 'empty' : example.input}</output></p>
    <GroupChips frame={last} />
    <p>Result for this example: <output>{sample.result}</output></p>
  </section>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_PHASES[id]) {
    const frames = run.frames.filter(frame => frame.phase === IMPLEMENTATION_PHASES[id])
    if (!frames.length) return <p>This step does not run for the current query.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      {id === 'impl-family' && <FamilyChoice family={frame.family} />}
      {id === 'impl-split' && frame.compare && <p>{frame.compare.left.label}: <output>{frame.compare.left.value}</output>, {frame.compare.right.label.toLowerCase()}: <output>{frame.compare.right.value}</output>. {frame.compare.verdict}</p>}
      {(id === 'impl-split' || id === 'impl-group' || id === 'impl-verdict') && <GroupChips frame={frame} />}
      {id === 'impl-group' && frame.family && <p><small>{RULES[frame.family]}</small></p>}
    </li>)}</ol>
  }

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample sceneId={id} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-family-separator') return <>
    <p>{SCENE_TEXT[id]}</p>
    <FamilyChoice family={null} />
  </>

  if (id === 'req-group-rules') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ul>
      <li><strong>IPv4:</strong> {RULES.IPv4}</li>
      <li><strong>IPv6:</strong> {RULES.IPv6}</li>
    </ul>
  </>

  return <p>{SCENE_TEXT[id] ?? scene.description ?? ''}</p>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = IMPLEMENTATION_PHASES[scene.id]
  if (phase) {
    const frames = run.frames.filter(frame => frame.phase === phase)
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}
