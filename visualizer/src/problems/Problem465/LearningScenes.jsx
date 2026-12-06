// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// The debt graph and debts[] state are reused from the normal view (Problem465Scene), fed one frame at a time.
import Problem465Scene from './Problem465Scene'

const SCENE_TEXT = {
  'input-output': 'The input is a list of transactions, each one a [from, to, amount] triple. The output is the fewest number of transfers that settle every debt. When every balance is already zero, the answer is 0.',
  'net-balances': 'Each transaction only changes two balances: the payer goes down by the amount and the payee goes up by the same amount. Netting first means that many small debts between the same people do not need separate transfers.',
  'non-zero-debts': 'A person with a net balance of 0 never needs a transfer, so only the non-zero balances go into the search. Positive means the person is owed money, negative means they owe money.',
  'settle-pair': 'One transfer can fully settle a person only when the partner has the opposite sign. The amount moves from the debtor to the creditor, and the settled person becomes 0. Two people with the same sign cannot be settled by one transfer between them.',
  'search-dfs': 'The search settles the first non-zero person in debts[] into each valid partner in turn, then recurses on the rest. It keeps the smallest count it finds, and it undoes each transfer before trying the next partner.',
  'done': 'The top-level search has tried every choice, so the smallest count it found is the answer. Each group of people who settle among themselves needs one fewer transfer than its size.',
}

// Trace phases each scene shows, one beat per frame.
const FRAME_PHASES = {
  'net-balances': ['tally_from', 'tally_to'],
  'non-zero-debts': ['debts'],
  'search-dfs': ['enter', 'skip', 'base', 'init_best', 'pair', 'recurse_best', 'undo', 'return'],
  'settle-pair': ['settle'],
  done: ['done'],
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phases = FRAME_PHASES[scene.id]
  if (phases) {
    return run.frames
      .filter(frame => phases.includes(frame.phase))
      .map(frame => ({ title: scene.title, narration: frame.why, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

// One frame of the search: the normal-view picture, plus the comparison the frame made, if any.
function FrameBeat({ run, frame }) {
  return <div>
    <Problem465Scene run={run} step={frame} />
    {frame.compare && <p>
      {frame.compare.verdict}
    </p>}
  </div>
}

export default function LearningScenes({ scene, run, beat }) {
  if (beat?.frame) return <>
    <p>{beat.narration}</p>
    <FrameBeat run={run} frame={beat.frame} />
  </>

  const text = SCENE_TEXT[scene.id] ?? scene.title
  if (scene.id === 'input-output') return <>
    <p>{text}</p>
    <p>Answer for the current input: <output>{run.result}</output></p>
  </>

  return <>
    <p>{text}</p>
    <Problem465Scene run={run} step={run.frames[run.frames.length - 1]} />
  </>
}
