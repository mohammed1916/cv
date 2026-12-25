import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/super-washing-machines.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SuperWashingMachinesScene from './SuperWashingMachinesScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '517',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Machines (JSON array of dress counts, e.g. [1,0,5])',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.machines) })),
  intuition: 'We track the running balance of dresses and repeat for each machine until all machines are scanned; the largest flow seen is the answer.',
  complexity: 'Time is O(n) for n machines: one pass with a running balance. Space is O(n) for the trace, or O(1) for the answer alone.',
  question: 'Given dress counts in a row of washing machines, find the fewest operations that leave every machine with the same count. One operation lets each machine pass one dress to a neighbour, all at once. Return -1 when that is impossible.',
  approaches: [
    { name: 'Prefix balance', intuition: 'The net flow across each boundary is the prefix sum of (count - average). Each boundary needs |prefix| moves, and a machine above average needs its surplus moved out, so the answer is the largest of those amounts.', time: 'O(n)', space: 'O(1)' },
    { name: 'Breadth-first search over states (small inputs only)', intuition: 'Explore every legal simultaneous move until the balanced state appears. It is exact but only practical for a handful of machines.', time: 'exponential in n', space: 'exponential in n' },
  ],
}

function SuperWashingMachinesVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderReasoning={() => <p>{"If total load is not divisible by machine count, balancing is impossible; both local surplus and cross-boundary flow constrain moves."}</p>} renderVisual={({ run, step }) => <SuperWashingMachinesScene run={run} step={step} />} />
}

export default SuperWashingMachinesVisualizer;
