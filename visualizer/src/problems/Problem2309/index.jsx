import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Prepare two empty sets.' },
    { id: 'collect', label: 'Collect', description: 'Sort each letter by case.' },
    { id: 'check', label: 'Check letter', description: 'Test from Z down to A.' },
    { id: 'done', label: 'Complete', description: 'Return the letter or an empty string.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with "s" (English letters), JSON',
  url: 'https://leetcode.com/problems/greatest-english-letter-in-upper-and-lower-case/',
  complexity: 'O(n + 26) time and O(1) extra space. The visualization caps s at 30 letters.',
  question: "Return the greatest letter that appears in both upper and lower case in a string.",
  approaches: [
    { name: "Seen set", intuition: "Record each letter, then check from z down to a for a letter whose two cases are both seen.", time: "O(n + 26)", space: "O(1)" },
  ],
  examples: [
    { label: 'Own: mixed case word', input: '{"s":"HeLLoWorld"}' },
    { label: 'Own: capitals then lower', input: '{"s":"ABCdef"}' },
    { label: 'None', input: '{"s":"AbCdEfGhIjK"}' },
    { label: 'Single letter', input: '{"s":"q"}' },
    { label: 'Two letters, both cases', input: '{"s":"aA"}' },
    { label: 'No letter in both cases', input: '{"s":"abcXYZ"}' },
    { label: 'Longest input, 30 letters', input: '{"s":"ZzZzZzZzZzZzZzZzZzZzZzZzZzZzZz"}' },
    { label: 'Long run: 30 letters', input: '{"s":"sDcAfzqskFcVkUnfNGewGYCPcmgyZd"}' },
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

export default function GreatestEnglishLetterInUpperAndLowerCase() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Scanning the alphabet from Z downward finds the greatest qualifying letter first, so the scan can stop at the first match.</p>
    <p>Storing the two cases in separate sets turns each check into a membership test.</p>
  </>} />
}
