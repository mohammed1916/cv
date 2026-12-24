import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Set count and pending to zero.' },
    { id: 'bar', label: 'Bar', description: 'A bar opens or closes a pair.' },
    { id: 'star', label: 'Asterisk', description: 'Count it only outside a pair.' },
    { id: 'done', label: 'Complete', description: 'Return the count.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with "s" (lowercase letters, "*" and "|"), JSON',
  url: 'https://leetcode.com/problems/count-asterisks/',
  complexity: 'O(n) time and O(1) extra space. The visualization caps s at 30 characters.',
  question: "Count the asterisks in a string that are not between a pair of vertical bars.",
  approaches: [
    { name: "Toggle inside flag", intuition: "Scan the string and toggle a flag at each bar, counting asterisks only when the flag is off.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Own: short starred string', input: '{"s":"ab*c|d*|e"}' },
    { label: 'No bars', input: '{"s":"iamprogrammer"}' },
    { label: 'Unpaired bar', input: '{"s":"a*|b*c"}' },
    { label: 'Single letter', input: '{"s":"a"}' },
    { label: 'Stars with no bars', input: '{"s":"***"}' },
    { label: 'Stars between bars and after', input: '{"s":"a|*|b*"}' },
    { label: 'Longest input, 30 characters', input: '{"s":"*|*|*|*|*|*|*|*|*|*|*|*|*|*|*|"}' },
    { label: 'Long run: 30 characters', input: '{"s":"ab|bbcacacaaabccbc*cbc|b*acbbb"}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label='Characters of s' length={run.items.length} valueAt={i => String(run.items[i])} active={step.active} roleAt={i => step.roles?.[i] ?? ''} />
    <output aria-label="State">{Object.entries(step.state ?? {}).map(([key, value]) => `${key}: ${Array.isArray(value) ? value.join(', ') : String(value)}`).join(' · ')}</output>
  </>;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function CountAsterisks() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Bars pair up from left to right, so a single flag tracks whether the scan is inside a pair.</p>
    <p>A trailing unpaired bar opens nothing that closes, so the asterisks after it still count.</p>
  </>} />
}
