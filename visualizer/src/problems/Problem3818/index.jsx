import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import PrefixRemovalView from './PrefixRemovalView'
import { buildTrace, parseInput, code, python } from './algorithm'
import IndexedSequence from '../../components/shared/IndexedSequence'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with the last element as the suffix.' },
    { id: 'compare', label: 'Compare', description: 'Check the pair left of the suffix start.' },
    { id: 'extend', label: 'Extend', description: 'The pair is increasing, so the suffix grows left.' },
    { id: 'done', label: 'Result', description: 'Report how many elements were removed.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON array of integers',
  url: 'https://leetcode.com/problems/minimum-prefix-removal-to-make-array-strictly-increasing/',
  complexity: 'O(n) time and O(1) extra space. The scan walks left once from the end.',
  question: "Remove the shortest prefix so that the remaining suffix is strictly increasing.",
  approaches: [
    { name: "Backward scan", intuition: "Walk from the end while values keep increasing; the removed prefix is what remains before that point.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example', input: '[1, 3, 2, 4]' },
    { label: 'Already increasing', input: '[1, 2, 3]' },
    { label: 'Decreasing', input: '[5, 4, 3]' },
    { label: 'Equal at boundary', input: '[1, 2, 2, 3]' },
    { label: 'One value', input: '[7]' },
    { label: 'Equal values', input: '[2,2,2]' },
    { label: 'Extremes alternate', input: '[-1000,1000,-1000,1000,-1000,1000]' },
    { label: 'Long run: 20 values', input: '[-425,-895,-952,242,-937,-526,992,-361,770,-447,-934,12,678,-580,-910,-415,-802,-307,-186,-130]' },
  ],
}

const renderVisualStep = ({ run, step }) => <><IndexedSequence label="nums" length={run.input.nums.length} valueAt={i => run.input.nums[i]} roleAt={i => i === step.left ? 'l' : i === step.right ? 'r' : ''} /><PrefixRemovalView run={run} step={step} /></>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumPrefixRemoval() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>The retained suffix must be strictly increasing. Starting at the end and moving left, the suffix grows while each pair is strictly increasing: nums[k-1] &lt; nums[k].</p>
    <p>The first pair that is not strictly increasing (including equal values) stops the scan. Its right side becomes the suffix start, and everything before it is the removed prefix. Before the scan finishes, that count is provisional.</p>
  </>} />
}
