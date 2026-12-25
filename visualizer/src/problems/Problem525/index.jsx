import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/contiguous-array.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ContiguousArrayScene from './ContiguousArrayScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '525',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'nums (JSON array of 0s and 1s)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Time is O(n) with one pass and hash-map lookups. Space is O(n) for the first-seen balances.',
  question: 'Given a binary array, find the longest contiguous window that holds equally many 0s and 1s.',
  approaches: [
    { name: 'Balance walk with first-seen map', intuition: 'Turn 1 into +1 and 0 into -1. Equal prefix balances at two indices bound a balanced window, so keep the earliest index for each balance.', time: 'O(n)', space: 'O(n)' },
  ],
}

function ContiguousArrayVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderReasoning={() => <p>{"Treat zeros as minus one so equal prefix balances delimit equal-count subarrays; keep the earliest index for maximum length."}</p>} renderVisual={({ run, step }) => <ContiguousArrayScene run={run} step={step} />} />
}

export default ContiguousArrayVisualizer;
