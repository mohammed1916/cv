import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2490',
  phases: [
    { id: 'setup', label: 'Split', description: 'Split the sentence into words.' },
    { id: 'compare', label: 'Compare', description: 'Check one link of the circle.' },
    { id: 'fail', label: 'Fail', description: 'A link does not match.' },
    { id: 'done', label: 'Result', description: 'Every link matches.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"sentence": "tree eel lab bat"}',
  url: 'https://leetcode.com/problems/circular-sentence/',
  complexity: 'O(n) time and O(n) extra space for a sentence of n characters. The visualization caps sentences at 200 characters.',
  question: "Check whether each word's last letter matches the next word's first letter, including the wrap from the last word to the first.",
  approaches: [
    { name: "Boundary comparison", intuition: "Split the sentence and compare each boundary letter with the next word's first letter.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Circular', input: '{"sentence":"tree eel lab bat"}' },
    { label: 'Broken link', input: '{"sentence":"tree eel lab cat"}' },
    { label: 'Single word', input: '{"sentence":"abc"}' },
    { label: 'Repeated words', input: '{"sentence":"aba aba"}' },
    { label: 'Longest sentence, 200 characters', input: '{"sentence":"ab ba ab ba ab ba ab ba ab ba ab ba ab ba ab ba ab ba ab ba ab ba ab ba ab ba ab ba ab ba ab ba ab ba ab ba ab ba ab ba ab ba ab ba ab ba ab ba ab ba ab ba ab ba ab ba ab ba ab ba ab ba ab ba ab ba ab"}' },
    { label: 'Long run: random words', input: '{"sentence":"ojp cev tvl jgqq d srb nmen qm vdq pr y vylc cec rmh adkm om vd nbn wzgb q lr rj xa yuru ift rou jwg ugq d ql xc zzh ac id egb c p uc j ouy h crv xg abte ubti g l qqty fxo yxz cqx rwfr sjoq k fahc"}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
  <IndexedSequence label="words" length={step.words.length} valueAt={i => step.words[i]} active={step.at}
    roleAt={i => (step.next !== null && step.next !== undefined && i === step.next ? 'next' : '')} />
  <output aria-label="Circular check">{step.result === null ? 'checking' : step.result ? 'circular' : 'not circular'}</output>
  <p role="status">{step.message}</p>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function CircularSentence() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A sentence is circular when the last letter of each word matches the first letter of the next word, and the last word's last letter matches the first word's first letter.</p>
    <p>Checking each word against its successor, with the successor wrapping around to the first word, covers every link once.</p>
  </>} />
}
