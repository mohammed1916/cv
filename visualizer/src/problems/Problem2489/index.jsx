import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import FixedRatioView from './FixedRatioView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2489',
  phases: [
    { id: 'start', label: 'Start', description: 'Count the empty prefix once.' },
    { id: 'step', label: 'Read', description: 'Move the running key with one character.' },
    { id: 'count', label: 'Count', description: 'Add the earlier prefixes with the same key.' },
    { id: 'store', label: 'Store', description: 'Record this key for later positions.' },
    { id: 'done', label: 'Result', description: 'Report the number of substrings.' },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with s, num1 and num2 (binary s, positive ratio parts)',
  url: 'https://leetcode.com/problems/number-of-substrings-with-fixed-ratio/',
  complexity: 'O(n) expected time and O(n) space for a binary string of length n, using a hash map of prefix keys. The visualization caps s at 40 characters and each ratio part at 9; the official limits are larger. The statement is taken as zeros : ones = num1 : num2.',
  question: "Count substrings of a binary string whose ones and zeros are in a fixed ratio.",
  approaches: [
    { name: "Prefix keys in a hash map", intuition: "Turn each prefix into a key that two prefixes share when the substring between them has the right ratio.", time: "O(n) expected", space: "O(n)" },
  ],
  examples: [
    { label: 'Two zeros per one', input: '{"s":"1001101","num1":2,"num2":1}' },
    { label: 'Balanced pairs', input: '{"s":"0011101","num1":2,"num2":3}' },
    { label: 'No zeros', input: '{"s":"1111","num1":1,"num2":1}' },
    { label: 'Single character', input: '{"s":"1","num1":1,"num2":1}' },
    { label: 'Equal ratio counts', input: '{"s":"0101","num1":1,"num2":1}' },
    { label: 'Longest string, extreme ratio', input: '{"s":"0000000000000000000000000000000000000000","num1":9,"num2":1}' },
    { label: 'Long run: 40 characters', input: '{"s":"1100010100001100110001010111010000101010","num1":3,"num2":2}' },
  ],
}

const renderVisualStep = ({ run, step }) => <FixedRatioView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function NumberOfSubstringsWithFixedRatio() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      edgeCases={edgeCases}
      renderVisual={renderVisualStep}
      renderReasoning={({ step }) => <p>{step.message} Two prefixes with the same key enclose a substring whose zeros and ones keep the ratio.</p>}
    />
  )
}
