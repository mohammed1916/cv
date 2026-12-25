import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from "../../components/shared/IndexedSequence";
import { code, python, parseInput, buildTrace } from "./algorithm";
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: "2938",
  phases: [
    { id: "setup", label: "Setup", description: "Start with no black balls seen and no swaps." },
    { id: "scan", label: "Scan", description: "Read each ball; a white ball adds one swap per black ball before it." },
    { id: "result", label: "Result", description: "Report the total number of swaps." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object with key s (e.g. {"s": "101"})',
  url: "https://leetcode.com/problems/separate-black-and-white-balls/",
  complexity: "O(n) time and O(1) extra space for string length n. The visualization caps s at 50 characters.",
  question: "Given a binary string, find the minimum number of adjacent swaps that gather all ones on the right.",
  approaches: [
    { name: "Count ones before each zero", intuition: "Scan left to right, and for every zero add the number of ones seen so far.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: "Example 1", input: '{"s": "101"}' },
    { label: "Example 2", input: '{"s": "100"}' },
    { label: "Example 3", input: '{"s": "0111"}' },
    { label: 'Single zero', input: '{"s":"0"}' },
    { label: 'All ones', input: '{"s":"1111"}' },
    { label: 'Upper length', input: '{"s":"11111111111111111111111110000000000000000000000000"}' },
    { label: 'Long run: 48 cells', input: '{"s":"011110010001000011011000001000011010001011000101"}' },
  ],
};

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ step }) => <>
      <IndexedSequence label="balls" length={step.values.length} valueAt={i => (step.values[i] === '1' ? 'black' : 'white')}
        active={step.active} roleAt={i => step.marks[i] || ""} />
      <p>{step.summary}</p>
    </>

// Only cases whose inputExample parses with this folder's parseInput become edge cases.
const usableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = usableCases.length ? {
  requirements: usableCases.filter(item => item.origin === 'requirements'),
  strategy: usableCases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags.filter(tag => usableCases.some(item => item.tag === tag)),
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
} : undefined

export default function Problem2938() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
    definition={definition}
    renderVisual={renderStep} edgeCases={edgeCases}
    renderReasoning={({ step }) => <p>{step.message}</p>} />;
}
