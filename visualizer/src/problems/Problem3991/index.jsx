import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import PrefixReversalView from './PrefixReversalView'
import { buildTrace, parseInput, code, python, alternatives } from './algorithm'
import { template } from './templates'
import OverviewVisual from './OverviewVisual'

const phases = [
  { id: 'start', label: 'Start', description: 'Begin from the given arrangement.' },
  { id: 'pop', label: 'Expand', description: 'Take the next arrangement from the queue.' },
  { id: 'new', label: 'New', description: 'A reversal reaches an unseen arrangement.' },
  { id: 'seen', label: 'Seen', description: 'This arrangement was already reached.' },
  { id: 'found', label: 'Found', description: 'The sorted arrangement is reached.' },
  { id: 'done', label: 'Result', description: 'Report the move count or -1.' },
]

const definition = {
  number: '3991',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with nums (a permutation) and pre (allowed prefix lengths)',
  url: 'https://leetcode.com/problems/sort-array-using-prefix-reversals/',
  complexity: 'O(n! * |pre| * n) time and O(n!) space for a breadth-first search over arrangements. The visualization caps nums at 6 entries, so at most 720 arrangements are explored.',
  question: "Sort a permutation by reversing prefixes of allowed lengths, using the fewest reversals.",
  approaches: [
    { name: "Breadth-first search over arrangements", intuition: "Explore arrangements level by level until the sorted order is reached.", time: "O(n! x |pre| x n)", space: "O(n!)" },
    ...alternatives.map(({ name, intuition, time, space }) => ({ name, intuition, time, space })),
  ],
  examples: [
    { label: 'Two swap', input: '{"nums":[1,0,2,3],"pre":[2,4]}' },
    { label: 'Two steps', input: '{"nums":[2,0,1],"pre":[2,3]}' },
    { label: 'Unreachable', input: '{"nums":[1,2,0],"pre":[2]}' },
    { label: "Single element", input: '{"nums":[0],"pre":[1]}' },
    { label: "Full prefix of six", input: '{"nums":[0,1,2,3,4,5],"pre":[6]}' },
    { label: "Reversed with longest prefix", input: '{"nums":[5,4,3,2,1,0],"pre":[1,6]}' },
    { label: "Long run: six items", input: '{"nums":[2,0,3,5,1,4],"pre":[3,5,6]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <PrefixReversalView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function SortArrayUsingPrefixReversals() {
  return (
    <>
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} template={template} alternatives={alternatives}
      definition={definition}
      renderVisual={renderVisualStep}
      renderReasoning={({ run, step }) => (
        <p>
          {step.message} {run ? `Result: ${run.result}.` : ''}
        </p>
      )}
    />
    </>
  )
}
