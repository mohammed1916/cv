import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import IndexedSequence from '../../components/shared/IndexedSequence'
import OperationLog from '../../components/shared/OperationLog'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2102',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Operations as JSON, e.g. [["add","bob",5],["get"]]',
  url: 'https://leetcode.com/problems/sequentially-ordinal-rank-tracker/',
  complexity: 'Each add is O(log n) to find the slot plus an insertion shift; each get is O(1). The visualization keeps every ranking snapshot for scrubbing.',
  question: "Build a ranking tracker where locations are added with scores and each get call returns the next best location by score, then name.",
  approaches: [
    { name: "Sorted insertion with a read pointer", intuition: "Keep the list sorted by binary search on every add, and let a counter point at the entry the next get should return.", time: "O(n) per add", space: "O(n)" },
  ],
  examples: [
    { label: 'Tie on score', input: '[["add","bob",5],["add","ann",7],["get"],["add","cy",7],["get"],["get"]]' },
    { label: 'Insert above the answer', input: '[["add","zed",3],["get"],["add","amy",9],["get"],["add","kit",3],["get"]]' }, { label: "Single location", input: "[[\"add\",\"a\",1],[\"get\"]]" }, { label: "Equal scores", input: "[[\"add\",\"bob\",5],[\"add\",\"ann\",5],[\"get\"]]" }, { label: "Largest score", input: "[[\"add\",\"max\",100000],[\"add\",\"min\",1],[\"get\"],[\"get\"]]" }, { label: "Long run: 40 operations", input: "[[\"add\",\"aa\",12441],[\"add\",\"ba\",82370],[\"add\",\"ca\",30285],[\"add\",\"da\",11768],[\"add\",\"ea\",60655],[\"add\",\"fa\",89046],[\"add\",\"ga\",82497],[\"add\",\"ha\",26769],[\"add\",\"ia\",28103],[\"add\",\"ja\",60617],[\"add\",\"ka\",21665],[\"add\",\"la\",90313],[\"add\",\"ma\",78003],[\"add\",\"na\",80258],[\"add\",\"oa\",83035],[\"add\",\"pa\",93723],[\"add\",\"qa\",34634],[\"add\",\"ra\",27109],[\"add\",\"sa\",77358],[\"add\",\"ta\",72996],[\"get\"],[\"get\"],[\"get\"],[\"get\"],[\"get\"],[\"get\"],[\"get\"],[\"get\"],[\"get\"],[\"get\"],[\"get\"],[\"get\"],[\"get\"],[\"get\"],[\"get\"],[\"get\"],[\"get\"],[\"get\"],[\"get\"],[\"get\"]]" },
  ],
}


// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => (
        <>
          <IndexedSequence label="Ranking best to worst" length={step.items.length} valueAt={i => `${step.items[i].name} (${step.items[i].score})`} active={step.mid ?? step.lo ?? -1} roleAt={i => step.marks[i] ?? (i === step.lo ? 'lo' : i === step.hi ? 'hi' : '')} />
          <OperationLog title="Operations so far" ops={run.input.ops.map(op => ({ name: op[0] === 'add' ? 'add' : 'get', args: op.slice(1), returned: undefined }))} current={step.opIndex} through={Math.max(0, step.opIndex)} />
        </>
      )

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function Problem2102Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} {"Keep the list sorted by binary search on every add, and let a counter point at the entry the next get should return."}</p>}
    />
  );
}
