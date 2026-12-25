import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with a total of zero.' },
    { id: 'add', label: 'Add letter', description: 'Score this letter by its reversed alphabet rank and its position.' },
    { id: 'done', label: 'Complete', description: 'Report the reverse degree.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'String (JSON object with s)',
  url: 'https://leetcode.com/problems/reverse-degree-of-a-string/',
  complexity: 'O(n) time and O(1) extra space. The visualization caps input at 50 letters.',
  question: "Compute a reversed-alphabet degree for a string, summing the position values of its letters.",
  approaches: [
    { name: "Map letters", intuition: "Map each letter to its reversed position and add the values.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"s":"abc"}' },
    { label: 'Example 2', input: '{"s":"zaza"}' },
    { label: 'Single letter', input: '{"s":"a"}' },
    { label: 'Repeated letters', input: '{"s":"aaaa"}' },
    { label: 'Longest alphabet run', input: '{"s":"abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwx"}' },
    { label: 'Long run: 50 letters', input: '{"s":"xpqnvtfsiamdlvhtdjidjfthsrriwqfzmogpsyhifdwbfkhkre"}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="String" length={run.input.s.length} valueAt={i => run.input.s[i]} active={step.position}
      roleAt={i => (i < step.position ? 'read' : '')} />
    <output aria-label="Running total">{`Rank ${step.rank || '-'}, total ${step.total}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function ReverseDegreeOfAString() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>The letter z has rank 1 and a has rank 26, so earlier letters with high ranks count the most when they sit near the start.</p>
  </>} />
}
