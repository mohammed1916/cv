import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Nothing is chosen yet.' },
    { id: 'take', label: 'Take', description: 'The candidate has no partner among the chosen values.' },
    { id: 'skip', label: 'Skip', description: 'The candidate would pair with a chosen value to make the target.' },
    { id: 'done', label: 'Complete', description: 'Report the minimum sum modulo 1000000007.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n and target (JSON), n from 1 to 20, target from 1 to 40',
  url: 'https://leetcode.com/problems/find-the-minimum-possible-sum-of-a-beautiful-array/',
  complexity: 'O(n * target) with the simple membership test. The visualization caps n at 20.',
  question: "Build a sorted array of distinct positive numbers of a given length with no two values summing to a target, and return the smallest possible sum.",
  approaches: [
    { name: "Greedy with membership test", intuition: "Take the smallest candidate whose partner is not yet chosen.", time: "O(n target)", space: "O(n)" },
    { name: "Closed-form pairing", intuition: "The smallest values come in pairs around half the target, so the sum has a formula.", time: "O(1)", space: "O(1)" },
  ],
  examples: [
    { label: 'Five items, target eight', input: '{"n":5,"target":8}' },
    { label: 'Seven items, larger target', input: '{"n":7,"target":20}' },
    { label: "Single term", input: "{\"n\":1,\"target\":1}" },
    { label: "Target equals n", input: "{\"n\":5,\"target\":5}" },
    { label: "Largest n and target", input: "{\"n\":20,\"target\":40}" },
    { label: "Long run: 20 terms, target 27", input: "{\"n\":20,\"target\":27}" },
  ],
}

// One recorded frame, drawn by the trace stage and by the edge-case stage.
const renderStep = ({ step }) => <>
    <IndexedSequence label="Chosen values" length={step.chosen.length} valueAt={i => step.chosen[i]} />
    <output aria-label="Candidate">{`Candidate ${step.candidate || '-'}, running sum ${step.sum}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
}

export default function BeautifulArraySum() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderStep} renderReasoning={() => <>
    <p>Smaller values always reduce the sum, so the array is built from 1 upward and a value is only skipped when its partner for the target is already chosen.</p>
    <p>Values are distinct, so the target divided by two can be used once.</p>
  </>} />
}
