import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { template } from './templates'
import { buildTrace, parseInput, code, python } from './algorithm'
import PairGrid from './PairGrid'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'No pairs counted yet.' },
    { id: 'pair', label: 'Check pair', description: 'Test whether words[i] is both a prefix and a suffix of words[j].' },
    { id: 'done', label: 'Complete', description: 'Report the count.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with words (JSON list of lowercase strings)',
  url: 'https://leetcode.com/problems/count-prefix-and-suffix-pairs-i/',
  complexity: 'O(n^2 * L) time for n words of length up to L. The visualization caps input at 6 words.',
  question: "Count the pairs where the earlier word is both a prefix and a suffix of the later word.",
  approaches: [
    { name: "Pairwise prefix and suffix check", intuition: "For each earlier word, test whether each later word starts and ends with it.", time: "O(n^2\u00b7L)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"words":["c","cc","cbc","ccc"]}' },
    { label: 'Example 2', input: '{"words":["ab","abab","ab","b"]}' },
    { label: 'Single word', input: '{"words":["a"]}' },
    { label: 'Equal words', input: '{"words":["ab","ab","ab"]}' },
    { label: 'Six-letter words', input: '{"words":["abcdef","abcdef","ff"]}' },
    { label: 'Long run: 6 words', input: '{"words":["b","ababab","babab","abab","bab","ab"]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <table aria-label="Words">
      <thead><tr><th>Index</th><th>Word</th></tr></thead>
      <tbody>{run.input.words.map((w, i) => <tr key={i} className={i === step.i || i === step.j ? 'is-active' : ''}><td>{i}</td><td>{w}</td></tr>)}</tbody>
    </table>
    <PairGrid words={run.input.words} run={run} step={step} />
    <output aria-label="Pair check">{`${step.message} Count ${step.count}.`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function CountPrefixSuffixPairsI() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} template={template} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A word is a prefix and suffix of another word exactly when both startsWith and endsWith hold for the pair.</p>
    <p>Checking each earlier word against each later word covers every pair once.</p>
  </>} />
}
