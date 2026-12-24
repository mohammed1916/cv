import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'The starting binary string.' },
    { id: 'swap', label: 'Swap', description: 'Every 01 pair becomes 10 at the same time.' },
    { id: 'done', label: 'Complete', description: 'Report the number of seconds.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with s (binary string)',
  url: 'https://leetcode.com/problems/time-needed-to-rearrange-a-binary-string/',
  complexity: 'O(n * seconds) for the simulation; a running pass gives O(n). The visualization caps s at 30 characters.',
  question: "Given a binary string where each second every block of 01 becomes 10, count the seconds until no 01 remains.",
  approaches: [
    { name: "Simulate or track running count", intuition: "Each second moves the zeros ahead by one place, so track how many seconds each zero needs.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Own: 1010110', input: '{"s":"1010110"}' },
    { label: 'Own: 0001101', input: '{"s":"0001101"}' },
    { label: 'Single zero', input: '{"s":"0"}' },
    { label: 'All ones', input: '{"s":"1111"}' },
    { label: 'Longest string of 30', input: '{"s":"101010101010101010101010101010"}' },
    { label: 'Long run: 30 bits', input: '{"s":"100001110100010100011000000111"}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label={`String after ${step.seconds} second${step.seconds === 1 ? '' : 's'}`} length={step.s.length}
      valueAt={i => step.s[i]} active={-1} roleAt={i => (step.s.slice(i, i + 2) === '01' ? 'swap' : '')} />
    <output aria-label="Current string">{`Current: ${step.s} (started as ${run.input.s})`}</output>
  </>;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function RearrangeBinary() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Every 01 pair swaps at once. Two such pairs never share a character, so the swaps do not interfere.</p>
    <p>A 0 moves left one place per second while it has a 1 in front of it. The slowest zero to clear sets the total, which is what the running pass computes.</p>
  </>} />
}
