import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin at instruction 0 with score 0.' },
    { id: 'add', label: 'Add', description: 'Add the value to the score and move on by one.' },
    { id: 'jump', label: 'Jump', description: 'Move by the value, without changing the score.' },
    { id: 'stop', label: 'Stop', description: 'Out of range or already executed.' },
    { id: 'done', label: 'Complete', description: 'Report the score.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with instructions ("add" or "jump") and values',
  url: 'https://leetcode.com/problems/calculate-score-after-performing-instructions/',
  complexity: 'O(n) time and O(n) space, since each instruction runs at most once. The visualization caps the list at 20.',
  question: "Run a list of instructions that move through a sequence, scoring each step, until an instruction repeats.",
  approaches: [
    { name: "Simulate with visited set", intuition: "Follow the instructions once each, adding scores until a repeat.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Three steps, mixed', input: '{"instructions":["jump","add","jump"],"values":[2,-3,4]}' },
    { label: 'Example 2', input: '{"instructions":["add","jump","add","add"],"values":[3,-2,5,1]}' },
    { label: 'Single add', input: '{"instructions":["add"],"values":[5]}' },
    { label: 'Single jump, negative value', input: '{"instructions":["jump"],"values":[-3]}' },
    { label: 'Equal values', input: '{"instructions":["add","add","jump"],"values":[2,2,2]}' },
    { label: 'Long run: 20 steps', input: '{"instructions":["jump","add","add","jump","add","jump","add","add","add","jump","add","add","jump","add","jump","jump","add","jump","add","jump"],"values":[9,-4,-7,10,-8,9,-2,2,-2,-7,-1,-3,-10,10,2,-7,-7,-3,-2,9]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Instructions" length={run.input.instructions.length}
      valueAt={i => `${run.input.instructions[i]} ${run.input.values[i]}`} active={step.i}
      roleAt={i => (step.executed.includes(i) ? 'executed' : '')} />
    <output aria-label="Score">{`Score ${step.score}, next index ${step.i}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function CalculateScore() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>The walk is deterministic, so the first repeated instruction is where it must stop. Each instruction runs at most once.</p>
    <p>Jumps never change the score; only add instructions do.</p>
  </>} />
}
