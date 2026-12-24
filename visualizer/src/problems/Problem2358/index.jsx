import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Count the students still unassigned.' },
    { id: 'group', label: 'Form group', description: 'Form a group one student larger than the last, while enough students remain.' },
    { id: 'done', label: 'Complete', description: 'Report the number of groups.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with grades (1 to 12 positive integers, one per student)',
  url: 'https://leetcode.com/problems/maximum-number-of-groups-entering-a-competition/',
  complexity: 'O(sqrt(n)) time for the group sizes. The visualization caps input at 12 students.',
  question: "Form the largest number of groups where each group has more students than the previous one.",
  approaches: [
    { name: "Grow group sizes greedily", intuition: "Form groups of size one, two, three and so on, using the students available.", time: "O(sqrt(n))", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"grades":[10,6,12]}' },
    { label: 'Own: three grades', input: '{"grades":[15,4,9]}' },
    { label: 'One student', input: '{"grades":[5]}' },
    { label: 'Equal grades', input: '{"grades":[1,1,1,1,1,1]}' },
    { label: 'Largest input: 12 students', input: '{"grades":[8,16,24,32,40,48,56,64,72,80,88,96]}' },
    { label: 'Long run: 12 students', input: '{"grades":[15,16,37,96,92,73,73,93,6,5,69,53]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Students (grades, not yet placed)" length={run.input.grades.length} valueAt={i => run.input.grades[i]} active={run.input.grades.length - step.left} roleAt={i => (i >= run.input.grades.length - step.left ? '' : 'grouped')} />
    <output aria-label="Groups so far">{`Groups: ${step.groups}. Students left: ${step.left}. Next group needs ${step.size}.`}</output>
  </>;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function MaximumGroups() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each group must have strictly more students than the one before it, so the smallest possible sizes are 1, 2, 3 and so on.</p>
    <p>Using the smallest size that still fits each time leaves the most students for later groups, so the greedy count is the largest possible.</p>
  </>} />
}
