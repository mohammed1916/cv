import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import FrequencyComparison from '../../components/shared/FrequencyComparison'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'count', label: 'Count', description: 'Count how often each letter appears.' },
    { id: 'try', label: 'Try a removal', description: 'Remove one copy of a letter and check the remaining counts.' },
    { id: 'done', label: 'Complete', description: 'Report whether one removal is enough.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Lowercase word as a JSON string',
  url: 'https://leetcode.com/problems/remove-letter-to-equalize-frequency/',
  complexity: 'O(n * 26) time and O(26) space.',
  question: "Decide whether removing exactly one letter can make the letter counts of a string equal.",
  approaches: [
    { name: "Try removing each letter", intuition: "Remove one occurrence of each letter in turn and test whether all remaining counts match.", time: "O(n * 26)", space: "O(26)" },
  ],
  examples: [
    { label: 'Seven letters', input: '"moonlit"' },
    { label: 'Five letters', input: '"ziggy"' },
    { label: 'Shortest word', input: '"ab"' },
    { label: 'Equal letters', input: '"aabb"' },
    { label: 'Longest word', input: '"zyxwvutsrqpo"' },
    { label: 'Long run: 12 letters', input: '"dvqxruyepgeu"' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Word" length={run.input.length} valueAt={i => run.input[i]} roleAt={i => (step.letter === run.input[i] ? 'tried' : '')} />
    <FrequencyComparison leftTitle="Counts now" rightTitle="Counts before" left={step.counts} right={run.frames[0].counts} />
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function RemoveLetterToEqualizeFrequency() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Removing one letter only changes that letter&apos;s count by one, so trying each distinct letter once is enough.</p>
    <p>Letters whose count drops to zero are no longer present, so they are ignored when comparing.</p>
  </>} />
}
