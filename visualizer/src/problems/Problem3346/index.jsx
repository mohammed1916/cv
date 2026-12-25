import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Candidates', description: 'List the target values within k of some number.' },
    { id: 'candidate', label: 'Target', description: 'Count equal and nearby numbers for this target.' },
    { id: 'done', label: 'Complete', description: 'Report the best frequency.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object: nums (1-30 each), k (0-10) and numOperations',
  url: 'https://leetcode.com/problems/maximum-frequency-of-an-element-after-performing-operations-i/',
  complexity: 'O(c * n) time for c candidate targets. The visualization caps input at 10 numbers.',
  question: "Find the largest frequency of any value after adding at most k to each number, using each number's adjustment at most once.",
  approaches: [
    { name: "Try candidate targets", intuition: "For each candidate target value, count how many numbers can reach it within the allowed range.", time: "O(c * n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Invented spread', input: '{"nums":[2,6,7],"k":1,"numOperations":2}' },
    { label: 'Equal values', input: '{"nums":[2,2,9,9,9],"k":3,"numOperations":0}' },
    { label: 'Single value, no operations', input: '{"nums":[1],"k":0,"numOperations":0}' },
    { label: 'Equal values, every element changed', input: '{"nums":[5,5,5],"k":0,"numOperations":3}' },
    { label: 'Largest list and k', input: '{"nums":[30,1,30,1,30,1,30,1,30,1],"k":10,"numOperations":10}' },
    { label: 'Long run: 10 values', input: '{"nums":[9,17,19,21,4,5,14,17,18,15],"k":5,"numOperations":6}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <table aria-label="Candidate targets">
      <thead><tr><th>Target</th><th>Equal</th><th>Within k</th><th>Frequency</th></tr></thead>
      <tbody>{run.candidates.map(v => <tr key={v} data-role={step.value === v ? 'active' : undefined}>
        <td>{v}</td><td>{step.value === v ? step.eq : '-'}</td><td>{step.value === v ? step.near : '-'}</td><td>{step.value === v ? step.freq : '-'}</td>
      </tr>)}</tbody>
    </table>
    <output aria-label="Best frequency">{`Best so far: ${step.best}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MaxFrequencyAfterOperations() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>For a target v, numbers equal to v cost nothing, and up to numOperations of the other numbers within k can be moved onto v.</p>
  </>} />
}
