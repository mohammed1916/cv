// Scenes for the guided story of Problem 721. Every picture is drawn from real frames produced by buildTrace,
// so the code line, the union-find parents and the gathered groups always match one actual step.
import AccountsMergeScene from './AccountsMergeScene'
import { buildTrace } from './algorithm'

// Phases of the trace that each scene follows, one beat per matching frame.
const SCENE_FILTERS = {
  'init': frame => frame.phase === 'init',
  'pair': frame => frame.phase === 'pair',
  'union': frame => frame.phase === 'union',
  'same': frame => frame.phase === 'same',
  'collect': frame => frame.phase === 'collect',
  'done': frame => frame.phase === 'done',
  // A chain: the pair's second email already had a different root than itself, so a whole set moves at once.
  'intuition-transitive': frame => frame.phase === 'pair' && frame.compare?.op === '≠'
    && frame.compare.right.value !== frame.pair[1],
}

// Small invented inputs for edge scenes. They are independently authored, not statement examples.
const EDGE_INPUTS = {
  'edge-same-name': [['Rae', 'rae@one.io'], ['Rae', 'rae@two.io']],
  'edge-single-email': [['Kit', 'kit@solo.io']],
  'edge-chain': [['Lu', 'a@q.io', 'b@q.io'], ['Lu', 'c@q.io', 'b@q.io'], ['Lu', 'd@q.io', 'c@q.io']],
}

const SCENE_TEXT = {
  'input-output': 'Each account is a name followed by one or more emails. The answer lists one entry per real person: the name, then every email that person owns, sorted.',
  'expected-answer': 'Two accounts describe the same person exactly when a path of shared emails connects them. A matching name is not enough; only a shared email links accounts.',
  'init': 'Every distinct email gets its own set and remembers the name of the first account that mentioned it. Nothing is linked yet.',
  'pair': 'Inside one account, every email belongs with the first email. The code finds the root of each and compares the two roots.',
  'union': 'The roots differ, so the root of the second email is attached under the root of the first. Every email in that set now follows the new root.',
  'same': 'The roots already match, because an earlier account linked these emails. Joining again would change nothing, so the step is skipped.',
  'collect': 'After all accounts are read, each email walks up to its final root and is added to that root\'s list. Each list becomes one merged person.',
  'done': 'Each group is returned as its owner name followed by its emails in sorted order.',
  'intuition-transitive': 'Here the second email already follows another root, so one union moves an entire earlier set. That is how accounts that never share an email directly still end up merged through a chain.',
  'edge-same-name': 'Two accounts share a name but no email. No union ever happens, so they stay as two separate people.',
  'edge-single-email': 'An account with one email has no pairs to compare. It passes straight to the collect stage as a group of one.',
  'edge-chain': 'Each account overlaps only the previous one, yet the unions chain together and all four emails end in one group.',
}

// One beat per frame that matches the scene filter.
export function getLearningSteps({ scene, run }) {
  const id = scene?.id
  const text = SCENE_TEXT[id]
  const filter = SCENE_FILTERS[id]
  if (filter && run?.frames) {
    return run.frames.filter(filter).map(frame => ({
      title: scene.title,
      narration: `${text} ${frame.message}`,
      frame,
    }))
  }
  if (id in EDGE_INPUTS) {
    const sample = buildTrace(EDGE_INPUTS[id])
    return [{ title: scene.title, narration: text, frame: sample.frames.at(-1) }]
  }
  return text ? [{ title: scene.title, narration: text }] : []
}

function ResultList({ result = [] }) {
  if (!result.length) return <p><em>No merged accounts.</em></p>
  return <ol aria-label="Merged accounts" style={{ margin: '8px 0', paddingLeft: 20, fontFamily: 'monospace', overflowWrap: 'anywhere' }}>
    {result.map((entry, index) => <li key={index}>{entry[0]}: {entry.slice(1).join(', ')}</li>)}
  </ol>
}

function CompareLine({ frame }) {
  const c = frame.compare
  if (!c) return null
  return <p style={{ fontFamily: 'monospace', overflowWrap: 'anywhere' }}>
    {c.left.label} = {c.left.value} {c.op} {c.right.label} = {c.right.value}. {c.verdict}
  </p>
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene?.id
  const text = SCENE_TEXT[id] ?? scene?.title ?? ''

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{text}</p>
    <ResultList result={run?.result} />
  </>

  if (id in EDGE_INPUTS) {
    const sample = buildTrace(EDGE_INPUTS[id])
    return <>
      <p>{text}</p>
      <AccountsMergeScene run={sample} step={sample.frames.at(-1)} />
      <ResultList result={sample.result} />
    </>
  }

  const filter = SCENE_FILTERS[id]
  if (filter) {
    const frame = beat?.frame ?? run?.frames?.find(filter)
    if (!frame) return <p>{text} This step does not happen for the current input.</p>
    return <>
      <p>{text}</p>
      <AccountsMergeScene run={run} step={frame} />
      <CompareLine frame={frame} />
      <p>{frame.message}</p>
      {frame.phase === 'done' && <ResultList result={run.result} />}
    </>
  }

  return <p>{text}</p>
}
