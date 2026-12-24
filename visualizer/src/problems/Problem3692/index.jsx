import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with an empty count for every letter.' },
    { id: 'count', label: 'Count', description: 'Tally each letter in the string.' },
    { id: 'group', label: 'Groups', description: 'Compare the frequency groups by distinct letters, then by frequency.' },
    { id: 'done', label: 'Complete', description: 'Report the letters of the majority group.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'A JSON string of 1 to 40 lowercase letters, for example "pfpfgi"',
  url: 'https://leetcode.com/problems/majority-frequency-characters/',
  complexity: 'O(n + d log d) time for n letters and d distinct frequencies. The visualization caps the string at 40 letters.',
  question: "Return the characters whose frequency is the most common frequency in the string.",
  approaches: [
    { name: "Count then group", intuition: "Count letters, group them by frequency, and return the letters in the most common group.", time: "O(n + d log d)", space: "O(n)" },
  ],
  examples: [
    { label: 'Six letters, all distinct', input: '"quartz"' },
    { label: 'Repeats at both ends', input: '"zzzaa"' },
    { label: 'Lone letter m', input: '"m"' },
    { label: 'Single letter', input: '"q"' },
    { label: 'Equal frequencies tie', input: '"aabbcc"' },
    { label: 'Longest allowed', input: '"abcdefghijklmnopqrstuvwxyzabcdefghijklmn"' },
    { label: 'Long run: 40 letters', input: '"ccdeedcdceebddaddadbcedbdbcdebeacabaacdd"' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="s" length={run.input.length} valueAt={index => run.input[index]}
      active={step.letter === null ? -1 : run.input.indexOf(step.letter)} />
    <output aria-label="Majority group">{step.result === null ? `Best frequency so far: ${step.best ?? 'none'}` : `Majority group: ${step.result}`}</output>
  </>

const renderReasoning = () => <>
    <p>Each letter's frequency is its count. Letters with the same frequency form a group, and the group size is the number of distinct letters in it.</p>
    <p>The majority group has the most letters. On a tie, the larger frequency wins.</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function MajorityFrequencyCharacters() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
}
