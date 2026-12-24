import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import edgeCaseData from './edgeCaseData.json';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/basic-calculator.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import BasicCalculatorScene from './BasicCalculatorScene';
import OverviewVisual from './OverviewVisual';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '224',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Expression (digits, + - ( ) and spaces)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.s })),
  complexity: 'Time is O(n) for n characters: each character is read once. Space is O(d) for the parenthesis depth d, because each open parenthesis saves two values.',
  question: 'Evaluate an arithmetic expression made of non-negative integers, plus and minus signs (a leading minus is allowed), and parentheses, with no multiplication or division.',
  approaches: [
    { name: 'Single pass with a stack of saved totals', intuition: 'Keep a running total and the sign of the next number. At an open parenthesis, save both and start fresh; at a close parenthesis, fold the inner total into the saved one.', time: 'O(n)', space: 'O(d)' },
  ],
}

const renderVisual = ({ run, step }) => <BasicCalculatorScene run={run} step={step} />

// Edge cases whose example input builds a valid trace with this folder's parser; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { assertWorkspaceRun(algorithm, buildTrace(parseInput(item.inputExample))); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

function BasicCalculatorVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} renderVisual={renderVisual} />
}

export default BasicCalculatorVisualizer;

