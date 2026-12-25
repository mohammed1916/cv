import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { template } from './templates'
import FrequencyComparison from '../../components/shared/FrequencyComparison'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'count', label: 'Count', description: 'Count how often each letter appears.' },
    { id: 'target', label: 'Try a target', description: 'Use the lowest allowed count and price the deletions.' },
    { id: 'done', label: 'Complete', description: 'Report the fewest deletions found.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object: { "word": lowercase string, "k": integer 0 to 5 }',
  url: 'https://leetcode.com/problems/minimum-deletions-to-make-string-k-special/',
  complexity: 'O(n + m * d) time where m is the largest count and d the number of distinct letters.',
  question: "Given a lowercase word and a limit k, find the fewest letters to delete so that the remaining letter counts all fit inside one window of width k.",
  approaches: [
    { name: "Try each target low count", intuition: "Pick the lowest kept count as a target, delete letters below it, and trim letters above low plus k down to that top.", time: "O(n + m * d)", space: "O(d)" },
    { name: "Count letters once", intuition: "Tally each letter so every target can be priced from the counts alone.", time: "O(n)", space: "O(d)" },
  ],
  examples: [
    { label: 'Five letters, k two', input: '{"word":"xyzzy","k":2}' },
    { label: 'Seven distinct letters', input: '{"word":"mnopqrs","k":4}' },
    { label: 'Two repeated blocks, k one', input: '{"word":"kkkmmm","k":1}' },
    { label: "Single letter", input: "{\"word\":\"a\",\"k\":0}" },
    { label: "Repeated pattern", input: "{\"word\":\"abab\",\"k\":2}" },
    { label: "Largest k with 20 letters", input: "{\"word\":\"aaaaaaaaaaaaaaaaaaaa\",\"k\":5}" },
    { label: "Long run: 20 letters", input: "{\"word\":\"cczabazczccbddbbacbz\",\"k\":3}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Word" length={run.input.word.length} valueAt={i => run.input.word[i]} />
    <FrequencyComparison leftTitle="Before" rightTitle="After this target" left={step.before} right={step.after} />
    <output aria-label="Fewest deletions so far">{`Target low: ${step.low ?? 'none yet'} · Fewest deletions: ${step.best}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumDeletionsKSpecial() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} template={template} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>In a k-special word every kept letter count lies in one window of width k, so choose the window&apos;s lowest count as the target.</p>
    <p>Letters below the target must be deleted entirely, and letters above the window are trimmed down to its top.</p>
  </>} />
}
