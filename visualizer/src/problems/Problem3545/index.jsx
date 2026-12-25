import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import FrequencyCountTable from '../../components/shared/FrequencyCountTable'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Read the string and the limit k.' },
    { id: 'count', label: 'Count letters', description: 'Tally each letter as it is read.' },
    { id: 'rank', label: 'Rank', description: 'Order the letters by frequency.' },
    { id: 'keep', label: 'Keep top k', description: 'Keep the k most frequent letters.' },
    { id: 'done', label: 'Complete', description: 'Report the deletions.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with string s and integer k',
  url: 'https://leetcode.com/problems/minimum-deletions-for-at-most-k-distinct-characters/',
  complexity: 'O(n + u log u) time, where u is the number of distinct letters. The visualization caps the string at 30 letters.',
  question: "Delete characters from a string so that at most k distinct letters remain, using the fewest deletions.",
  approaches: [
    { name: "Frequency sort", intuition: "Count letters, keep the k most frequent, and delete the rest.", time: "O(n + u log u)", space: "O(u)" },
  ],
  examples: [
    { label: 'Two pairs', input: '{"s":"aabbcc","k":1}' },
    { label: 'Already fits', input: '{"s":"abcabc","k":3}' },
    { label: 'One letter, k zero', input: '{"s":"a","k":0}' },
    { label: 'Equal letters', input: '{"s":"aaaa","k":2}' },
    { label: 'Largest k', input: '{"s":"zyxwvutsrqponmlkjihgfedcba","k":26}' },
    { label: 'Long run: 30 letters', input: '{"s":"frplizchduypxyjhyvdhnvmfwwrlvh","k":13}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const { s } = run.input
    const roleAt = i => {
      if (step.kept) return step.kept.includes(s[i]) ? 'kept' : 'deleted'
      return step.index >= 0 && i <= step.index ? 'seen' : ''
    }
    return <>
      <IndexedSequence label="String" length={s.length} valueAt={i => s[i]} active={step.index} roleAt={roleAt} />
      <FrequencyCountTable title="Letter counts" entries={step.counts} active={step.index >= 0 ? s[step.index] : null} />
      <output aria-label="Kept letters">{step.kept ? `Kept: ${step.kept.join(', ') || 'none'}.` : 'Kept letters are chosen after the counts are ranked.'}</output>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumDeletionsAtMostK() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Keeping the most frequent letters removes the fewest characters, so only the top k letter counts matter.</p>
    <p>Every occurrence of a letter that is not kept is deleted, so the answer is the length of the string minus the kept total.</p>
  </>} />
}
