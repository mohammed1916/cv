import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import edgeCaseData from './edgeCaseData.json'
import authoredExamples from '../../config/examples/local--90.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SubsetsIIScene from './SubsetsIIScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '90',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON array of integers, e.g. [2,2,5,5,8] (walkthrough up to 8 values)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Time is O(n × 2^n) in the worst case, because there can be 2^n subsets and each one is copied. Space is O(n) for the recursion and path, plus the output.',
  question: 'Given a list of integers that may contain repeated values, list every distinct subset. The order of the subsets does not matter, and no subset may appear twice.',
  approaches: [
    { name: 'Sort and skip equal siblings', intuition: 'Sort the values. At each level, a value equal to the one just before it is skipped, because the subsets that begin with it were already produced.', time: 'O(n × 2^n)', space: 'O(n)' },
  ],
}

const renderVisual = ({ run, step }) => <SubsetsIIScene run={run} step={step} />

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

function SubsetsIIVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} />
}

export default SubsetsIIVisualizer;
