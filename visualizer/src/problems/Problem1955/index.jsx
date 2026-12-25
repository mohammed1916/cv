import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import storyGuide from './storyGuide.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1955',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON array of 0, 1 and 2 (e.g. [0,1,2,2])',
  url: 'https://leetcode.com/problems/count-number-of-special-subsequences/',
  complexity: 'O(n) time and O(1) extra space: three running counts, one per stage.',
  question: "Count special subsequences that consist of zeros followed by ones followed by twos, of any length.",
  intuition: 'Track how many subsequences end in each stage. Each new value either skips a subsequence or extends one that ends at the stage before it.',
  approaches: [
    { name: "Three-stage DP", intuition: "Track how many subsequences end in each stage, and extend the stage before each new value.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Doubled zeros, triple twos', input: '[0,0,1,2,2,2]' },
    { label: 'Mixed', input: '[0,2,1,1,2,0,2]' },
    { label: 'Single two', input: '[2]' },
    { label: 'All twos', input: '[2,2,2,2,2,2,2,2,2,2,2,2]' },
    { label: 'Long run: twelve values', input: '[2,1,1,0,2,2,1,2,2,0,1,1]' },
  ],
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <>
      <IndexedSequence label="Values" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.i} roleAt={i => (i === step.i ? 'l' : '')} />
      <table aria-label="Stage counts" style={{ borderCollapse: 'collapse' }}>
        <thead><tr><th>Stage</th><th>Ways ending here</th></tr></thead>
        <tbody>
          <tr><td>0s</td><td>{step.zero}</td></tr>
          <tr><td>0s then 1s</td><td>{step.one}</td></tr>
          <tr><td>0s, 1s, then 2s</td><td>{step.two}</td></tr>
        </tbody>
      </table>
    </>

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

export default function Problem1955Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <>
        <p>{step.message}</p>
        <p>{storyGuide.strategy}</p>
      </>}
    />
  )
}
