import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with empty letter sums.' },
    { id: 'add', label: 'Add cost', description: 'Add this character cost to its letter sum.' },
    { id: 'done', label: 'Complete', description: 'Delete everything except the most expensive letter.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Letters and costs (JSON object with s and cost)',
  url: 'https://leetcode.com/problems/minimum-deletion-cost-to-make-all-characters-equal/',
  complexity: 'O(n) time and O(1) extra space for 26 letters. The visualization caps n at 20.',
  question: "Delete characters so that all remaining characters are equal, minimising the total deletion cost.",
  approaches: [
    { name: "Keep the most costly letter", intuition: "Keep the letter whose total deletion cost is largest and delete every other character.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Descending letters', input: '{"s":"dcba","cost":[2,9,4,1]}' },
    { label: 'Alternating letters', input: '{"s":"abab","cost":[5,5,1,1]}' },
    { label: "Single letter", input: "{\"s\":\"a\",\"cost\":[5]}" },
    { label: "Equal letters", input: "{\"s\":\"aaaa\",\"cost\":[3,3,3,3]}" },
    { label: "Largest costs, alternating", input: "{\"s\":\"abababababababababab\",\"cost\":[100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1]}" },
    { label: "Long run: 20 letters", input: "{\"s\":\"cbbbaabaccbcaccbbabc\",\"cost\":[47,9,83,100,33,87,34,91,86,25,87,40,4,49,43,82,34,13,57,81]}" },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const { s, cost } = run.input
    return <IndexedSequence label="Characters" length={s.length} valueAt={i => s[i]} active={step.index}
      roleAt={i => `cost ${cost[i]}`} />
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumDeletionCostEqualCharacters() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Keeping every copy of one letter costs nothing extra, so the deletion cost is the total minus the best letter sum.</p>
  </>} />
}
