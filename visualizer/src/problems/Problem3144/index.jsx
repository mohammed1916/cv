import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Empty prefix', description: 'The empty prefix needs zero pieces.' },
    { id: 'end', label: 'Prefix', description: 'Find the fewest pieces for the prefix ending here.' },
    { id: 'done', label: 'Complete', description: 'Report the fewest pieces for the whole string.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Lowercase string as a JSON string',
  url: 'https://leetcode.com/problems/minimum-substring-partition-of-equal-character-frequency/',
  complexity: 'O(n^3) with a direct balance check per piece. The visualization caps input at 16 characters.',
  question: "Partition a string into the fewest substrings where each substring has balanced letter frequencies.",
  approaches: [
    { name: "Dynamic programming over prefixes", intuition: "The best partition of a prefix ends with a balanced piece that follows the best partition of an earlier prefix.", time: "O(n^3)", space: "O(n)" },
  ],
  examples: [
    { label: 'Repeated pair then a new letter', input: '"qwqwrt"' },
    { label: 'Doubled letter pairs', input: '"mmnnoopp"' },
    { label: "Single letter", input: "\"a\"" },
    { label: "Repeating pair", input: "\"abab\"" },
    { label: "Longest allowed string", input: "\"aaaabbbbccccdddd\"" },
    { label: "Long run: 16 letters", input: "\"bbbcaaabacaaaaab\"" },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const [from, to] = step.piece ?? [-1, -1]
    return <>
      <IndexedSequence label="String" length={run.input.length} valueAt={i => run.input[i]} active={step.end - 1} roleAt={i => (i >= from && i < to ? 'piece' : '')} />
      <output aria-label="Best pieces so far">{`Prefix length ${step.end}: ${Number.isFinite(step.best) ? step.best : 'unset'} pieces`}</output>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumSubstringPartition() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A partition is optimal for a prefix if its last piece is balanced and the part before that piece is optimal too.</p>
    <p>Single letters are always balanced, so every prefix can be reached and the table never stays unset.</p>
  </>} />
}
