import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { DPTable } from '../../components/shared/AlgorithmStatePrimitives'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'No rolls', description: 'Start from the empty sequence, with no last or earlier roll.' },
    { id: 'step', label: 'Add a roll', description: 'Each state adds a roll that is coprime with the last and not within two rolls of a repeat.' },
    { id: 'done', label: 'Complete', description: 'Sum the counts of every state.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n, the number of rolls (JSON)',
  url: 'https://leetcode.com/problems/number-of-distinct-roll-sequences/',
  complexity: 'O(n * 6 * 49) time and O(49) space in this trace; the answer is kept modulo 1000000007. The visualization caps n at 10.',
  question: "Count the distinct sequences of n dice rolls that obey rules about which values can follow each other.",
  approaches: [
    { name: "DP over last two rolls", intuition: "Track counts by the last roll and the roll before it, adding allowed transitions each step.", time: "O(n * 6 * 49)", space: "O(49)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"n":1}' },
    { label: 'Own: six positions', input: '{"n":6}' },
    { label: 'Own: seven positions', input: '{"n":7}' },
    { label: 'Three rolls', input: '{"n":3}' },
    { label: 'Five rolls', input: '{"n":5}' },
    { label: 'Long run: 10 rolls', input: '{"n":10}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <DPTable title="Sequences by last roll (rows) and roll before it (columns); 0 means none"
      values={step.table} />
    <output aria-label="Step">{`After ${step.step} of ${run.input.n} rolls`}</output>
  </>;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function NumberOfDistinctRollSequences() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Two adjacent rolls must have a greatest common divisor of 1, and equal rolls must be more than two apart.</p>
    <p>Only the last two rolls matter for the next roll, so the table tracks those two values and counts the sequences that end that way.</p>
  </>} />
}
