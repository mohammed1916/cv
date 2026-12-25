import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'No hours have been seen yet.' },
    { id: 'hour', label: 'Add hour', description: 'Count earlier hours whose remainder completes a day.' },
    { id: 'done', label: 'Complete', description: 'Report the number of complete-day pairs.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Hours as a JSON array of integers',
  url: 'https://leetcode.com/problems/count-pairs-that-form-a-complete-day-ii/',
  complexity: 'O(n) time and O(24) space.',
  question: "Count the pairs of hours whose sum is a multiple of 24, for larger inputs.",
  approaches: [
    { name: "Count remainders modulo 24", intuition: "Only each hour's remainder modulo 24 matters, so a 24-entry table of counts completes each pair in one pass.", time: "O(n)", space: "O(24)" },
  ],
  examples: [
    { label: 'Four entries, a repeated pair', input: '[17,6,6,21]' },
    { label: 'Five entries, mixed', input: '[40,12,29,29,3]' },
    { label: "Single entry", input: "[1]" },
    { label: "Largest hours, tied", input: "[1000, 1000]" },
    { label: "Long run: 24 entries", input: "[5, 12, 7, 3, 9, 14, 2, 11, 8, 6, 10, 4, 13, 1, 15, 16, 3, 7, 9, 12, 5, 8, 2, 6]" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Hours" length={run.input.length} valueAt={i => run.input[i]} active={step.index} roleAt={i => (i < step.index ? 'seen' : '')} />
    <output aria-label="Remainders seen">{`Remainders seen (remainder: count): ${Object.entries(step.seen).map(([r, c]) => `${r}: ${c}`).join(', ') || 'none'}`}</output>
    <output aria-label="Complete-day pairs">{`Complete-day pairs so far: ${step.total}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function CompleteDayPairsII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Only the remainder of each hour modulo 24 matters, since adding 24 does not change whether a sum is a multiple of 24.</p>
    <p>For each hour, the earlier hours that complete it are exactly those whose remainder is 24 minus this remainder, taken modulo 24.</p>
  </>} />
}
