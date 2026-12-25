import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Split', description: 'Split the caption into words.' },
    { id: 'word', label: 'Add word', description: 'Lowercase the first word, then capitalize each later word.' },
    { id: 'done', label: 'Complete', description: 'Add the hashtag and keep 100 characters.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Caption (JSON object with caption)',
  url: 'https://leetcode.com/problems/generate-tag-for-video-caption/',
  complexity: 'O(n) time and O(n) space. The visualization caps the caption at 150 characters.',
  question: "Turn a video caption into a hashtag: take its words, capitalize each one after the first, and join them with a leading hash.",
  approaches: [
    { name: "Single pass build", intuition: "Split the caption into words and append each one with its first letter capitalized when it is not the first word.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Two words', input: '{"caption":"Keep Going"}' },
    { label: 'Empty', input: '{"caption":""}' },
    { label: 'Long', input: '{"caption":"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"}' },
    { label: 'Single letter', input: '{"caption":"A"}' },
    { label: 'Repeated words', input: '{"caption":"aa aa"}' },
    { label: 'Only spaces', input: '{"caption":"   "}' },
    { label: 'Long run: 150 characters', input: '{"caption":"LcZPzpDf pqCPTZ bgZzngX Pzdjgu KF Nhe WglcnJ delf TW K sOZu Ta l   kPx  j Gfl  MBiW TiHXiwGy WlOK wIqElGX vtnhUlP jaTqJ ap ctBGMglaEUGeW aeocgUZSQgmA "}' },
  ],
}

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ run, step }) => <>
  {(() => { const words = run.input.caption.trim().split(/\s+/).filter(Boolean); return <IndexedSequence label="Words of the caption" length={words.length}
    valueAt={index => words[index]} active={step.index} roleAt={index => index < step.index ? 'read' : ''} /> })()}
  <output aria-label="Tag so far">{`Tag so far: #${step.tag || ''}`}</output>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStateVisual({ run, step: run.frames.at(-1) }),
}

export default function GenerateTagForVideoCaption() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderStateVisual} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>The first word stays lowercase, and every later word starts with a capital letter. The hashtag is cut to 100 characters.</p>
  </>} />
}
