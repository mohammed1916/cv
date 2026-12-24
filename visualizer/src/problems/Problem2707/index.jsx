import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Empty prefix', description: 'An empty prefix has no extra characters.' },
    { id: 'end', label: 'Extend prefix', description: 'Leave the last character extra, or end a dictionary word here.' },
    { id: 'done', label: 'Complete', description: 'Report the fewest extra characters for the whole string.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with s and dictionary (JSON)',
  url: 'https://leetcode.com/problems/extra-characters-in-a-string/',
  complexity: 'O(n^2) substring checks for a string of length n, with a set lookup each. The visualization caps s at 16 characters.',
  question: "Given a string and a dictionary of words, split the string to leave the fewest unused characters.",
  approaches: [
    { name: "DP over prefixes", intuition: "Track the fewest extra characters for each prefix, and extend it with a dictionary word or a skipped character.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Two words split exactly', input: '{"s":"bakerycake","dictionary":["bakery","cake"]}' },
    { label: 'Overlapping choices', input: '{"s":"stopsigns","dictionary":["stop","sign","signs","tops"]}' },
    { label: 'One letter, no match', input: '{"s":"a","dictionary":["b"]}' },
    { label: 'Repeated letters', input: '{"s":"aaaa","dictionary":["a","aa"]}' },
    { label: 'Long run: 16 letters', input: '{"s":"abababababababab","dictionary":["ab","ba","aab","bb"]}' },
    { label: 'Full string as word', input: '{"s":"abcdabcd","dictionary":["abcd","abcdabcd","a","d"]}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="String" length={run.input.s.length} valueAt={i => run.input.s[i]}
      active={step.end - 1} roleAt={i => (i < step.end ? `extra ${step.best[i + 1]}` : '')} />
    <output aria-label="Prefix">{`Prefix of ${step.end} characters: ${step.best[step.end]} extra`}</output>
  </>

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function ExtraCharacters() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>Each prefix either ends with an extra character, or ends with a dictionary word that starts at some earlier point.</p>
    <p>Taking the smallest count over those choices gives the answer for the whole string.</p>
  </>} />
}
