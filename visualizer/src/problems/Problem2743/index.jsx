import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import WindowCountView from "./WindowCountView";
import { code, python, parseInput, buildTrace, pythonLineMap, phases } from "./algorithm.js";

const definition = {
  number: "2743",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  inputLabel: 'String, e.g. "abcab" (JSON string or raw text)',
  url: "https://leetcode.com/problems/count-substrings-without-repeating-character/",
  complexity: "O(n) time with a last-seen map, O(alphabet) extra space for the window. The visualization caps the string at 16 characters.",
  question: "Given a string, count the substrings that contain no repeated characters.",
  approaches: [
    { name: "Sliding window with last positions", intuition: "Move the left edge past any repeated character and add the window length at each step.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: "abcab", input: JSON.stringify("abcab") },
    { label: "aaaa", input: JSON.stringify("aaaa") },
    { label: "abc", input: JSON.stringify("abc") },
    { label: 'Single letter', input: '"z"' },
    { label: 'Equal letters', input: '"zzzz"' },
    { label: 'Alphabet order', input: '"abcdefghijklmnop"' },
    { label: 'Long run: 16 letters', input: '"cccaacabccbbcacb"' },
  ],
};

const renderVisual = ({ run, step }) => <WindowCountView run={run} step={step} />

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

export default function Problem2743Visualizer() {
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
