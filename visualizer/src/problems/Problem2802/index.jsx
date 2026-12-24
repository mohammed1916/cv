import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import LuckyBitsView from "./LuckyBitsView";
import { code, python, parseInput, buildTrace, pythonLineMap, phases } from "./algorithm.js";

const definition = {
  number: "2802",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  inputLabel: "k, a positive integer (e.g. 5)",
  url: "https://leetcode.com/problems/find-the-k-th-lucky-number/",
  complexity: "O(log k) time and O(log k) space: the answer has about log2(k) digits, returned as a digit string so it stays exact. The visualization caps k at 126 so every lucky number it shows fits on the page.",
  question: "Return the k-th positive integer whose decimal digits are only 4 and 7, in increasing order.",
  approaches: [
    { name: "Binary mapping", intuition: "Lucky numbers of length d correspond to binary patterns of length d, so k plus one in binary, minus its leading bit, gives the digits.", time: "O(log k)", space: "O(log k)" },
    { name: "Generate in order", intuition: "Build lucky numbers level by level and count until reaching k.", time: "O(k)", space: "O(k)" },
  ],
  examples: [
    { label: "k = 5 gives 74", input: "5" },
    { label: "k = 4 gives 47", input: "4" },
    { label: "k = 7 gives 444", input: "7" },
    { label: 'Smallest k', input: '1' },
    { label: 'Middle k', input: '20' },
    { label: 'Largest k allowed', input: '126' },
  ],
};

const renderVisual = ({ run, step }) => <LuckyBitsView run={run} step={step} />

// Edge cases: only the cases whose input parses with this problem's parser are shown.
const parsesInput = text => { try { definition.parse(text); return true } catch { return false } }
const edgeCaseList = edgeCaseData.cases.filter(item => parsesInput(item.inputExample))
const edgeCases = {
  requirements: edgeCaseList.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseList.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function Problem2802Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisual}
      renderReasoning={({ run, step }) => (
        <p>
          {step.message} {run ? `Answer: ${run.answer}.` : ""}
        </p>
      )}
    />
  );
}
