import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import ExpansionStackView from './ExpansionStackView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  number: '3481',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with text and replacements ([key, value] pairs; use %key% for references)',
  url: 'https://leetcode.com/problems/apply-substitutions/',
  complexity: 'O(L + V) time and space, where L is the text length and V the total length of the replacement values: each key is expanded once and its result is memoised. The visualization caps the text at 40 characters and six keys.',
  question: "Expand references inside a text where each key is replaced by its value, without cycles.",
  approaches: [
    { name: "Memoized expansion", intuition: "Split text into literals and references, then expand each key once and cache its result.", time: "O(L + V)", space: "O(L + V)" },
  ],
  examples: [
    { label: 'Two levels', input: '{"text":"a%bc%d","replacements":[["bc","x%y%"],["y","zz"]]}' },
    { label: 'Shared key', input: '{"text":"%q%-%q%","replacements":[["q","ab"]]}' },
    { label: 'Plain text', input: '{"text":"nothing here","replacements":[["k","v"]]}' },
    { label: 'Single key with plain text', input: '{"text":"x","replacements":[["a","b"]]}' },
    { label: 'Chained references', input: '{"text":"%ab%-%cd%","replacements":[["ab","%cd%"],["cd","go"]]}' },
    { label: 'Equal values for two keys', input: '{"text":"%p% and %q%","replacements":[["p","run"],["q","run"]]}' },
    { label: 'Largest text and six keys', input: '{"text":"%aa% %bb% %cc% %dd% %ee% %ff%","replacements":[["aa","one two"],["bb","three"],["cc","four"],["dd","five"],["ee","six"],["ff","seven eight nine"]]}' },
    { label: 'Long run: six-step chain', input: '{"text":"%ka% then %kc%","replacements":[["ka","%kb%"],["kb","%kc%"],["kc","%kd%"],["kd","%ke%"],["ke","%kf%"],["kf","end"]]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <ExpansionStackView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function ApplySubstitutionsVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisualStep}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
