import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import DifferByOneView from './DifferByOneView'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  number: '1554',
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with an empty set of wildcard keys.' },
    { id: 'word', label: 'Word', description: 'Take the next word from the list.' },
    { id: 'mask', label: 'Mask', description: 'Replace one position with a star to form a key.' },
    { id: 'store', label: 'Store', description: 'Remember the key for later words.' },
    { id: 'hit', label: 'Match', description: 'A key was already stored, so two words differ only there.' },
    { id: 'done', label: 'Result', description: 'Report whether such a pair exists.' },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON array of distinct equal-length lowercase words (e.g. ["abc","adc","xyz"])',
  url: 'https://leetcode.com/problems/strings-differ-by-one-character/',
  complexity: 'O(n * m) expected time for n words of length m, using a hash set of wildcard keys. Each key has length m, so the set holds up to n * m keys of length m. The visualization caps the list at 12 words of up to 8 letters.',
  question: "Decide whether there are two words that differ in exactly one position.",
  approaches: [
    { name: "Wildcard key set", intuition: "Replace each position with a star to form keys; a repeated key means a match.", time: "O(n * m) expected", space: "O(n * m)" },
  ],
  examples: [
    { label: 'Pair at position 2', input: '["abcd","abce","axyz"]' },
    { label: 'No single-letter pair', input: '["aaa","bbb","abc","cab"]' },
    { label: 'Pair found last', input: '["hello","world","hellp","pearl"]' },
    { label: 'Two words', input: '["ab","cd"]' },
    { label: 'One letter apart', input: '["abc","xbc"]' },
    { label: 'No one-letter pair', input: '["aaa","bbb","ccc"]' },
    { label: 'Long run: 12 words', input: '["oqihyiiy","sdvuegfl","oecafado","cindhyeq","jsavcdcj","zdvxhnly","raubabqg","zmyasslg","koyxkpfm","hppzytgp","zneewfut","sivrnuhe"]' },
  ],
}

const renderVisualStep = ({ run, step }) => <DifferByOneView run={run} step={step} />;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function StringsDifferByOne() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Two words differ in exactly one position precisely when replacing that position with a wildcard gives the same key for both, so one set lookup per position finds the pair.</p>
  </>} />
}
