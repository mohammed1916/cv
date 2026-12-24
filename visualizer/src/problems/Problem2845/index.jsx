import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Seed the table with the empty prefix.' },
    { id: 'scan', label: 'Scan', description: 'Update the prefix residue and count earlier prefixes that match.' },
    { id: 'done', label: 'Complete', description: 'Report the number of interesting subarrays.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'An object with nums (1 to 10 integers 0-20), modulo (2-6) and k (below modulo)',
  url: 'https://leetcode.com/problems/count-of-interesting-subarrays/',
  complexity: 'O(n + m) time and O(m) space for modulo m. The visualization caps nums at 10 entries.',
  question: "Count subarrays where the number of elements with a given remainder modulo m equals k, modulo m.",
  approaches: [
    { name: "Prefix counts modulo m", intuition: "Track the prefix count modulo m and store how many earlier prefixes had each residue, so each new prefix finds its matches in constant time.", time: "O(n + m)", space: "O(m)" },
    { name: "Check every subarray", intuition: "Count matches inside each subarray directly.", time: "O(n^2)", space: "O(1)" },
  ],
  examples: [
    { label: 'Four values, modulo four', input: '{"nums":[6,1,8,3],"modulo":4,"k":2}' },
    { label: 'Five values, modulo five', input: '{"nums":[9,0,5,7,12],"modulo":5,"k":3}' },
    { label: "Single number", input: "{\"nums\":[7],\"modulo\":2,\"k\":1}" },
    { label: "Equal values", input: "{\"nums\":[4,4,4,4],\"modulo\":4,\"k\":0}" },
    { label: "Largest values", input: "{\"nums\":[20,20,20,20,20,20,20,20,20,20],\"modulo\":6,\"k\":5}" },
    { label: "Long run: 10 seeded values", input: "{\"nums\":[15,16,12,13,8,3,19,4,0,15],\"modulo\":5,\"k\":2}" },
  ],
}

// One recorded frame, drawn by the trace stage and by the edge-case stage.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={index => run.input.nums[index]} active={step.index}
      roleAt={index => run.input.nums[index] % run.input.modulo === run.input.k ? 'counts' : ''} />
    <output aria-label="Prefix residues">{`Prefix residue ${step.cur}, interesting so far: ${step.count}`}</output>
    <output aria-label="Residue table">{`Residue counts: ${step.freq.join(', ')}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
}

export default function CountInterestingSubarrays() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderStep} renderReasoning={() => <>
    <p>Only the count of matching elements modulo the modulus matters, so prefixes can be tracked by residue.</p>
    <p>A subarray is interesting exactly when two prefix residues differ by k, so each step looks up how many earlier prefixes give the needed residue.</p>
  </>} />
}
