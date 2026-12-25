import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Shortest', description: 'The shared prefix cannot be longer than the shortest string.' },
    { id: 'match', label: 'Shared', description: 'All three strings hold the same letter here.' },
    { id: 'stop', label: 'Stop', description: 'The shared prefix ends at the first disagreement or the shortest end.' },
    { id: 'impossible', label: 'Impossible', description: 'No shared first letter means no meeting point.' },
    { id: 'done', label: 'Result', description: 'Count the letters that must be deleted.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with s1, s2 and s3, each lowercase letters',
  url: 'https://leetcode.com/problems/make-three-strings-equal/',
  complexity: 'O(min length) time and O(1) extra space. The visualization caps each string at 20 letters.',
  question: "Find the fewest deletions from the ends of three strings that make them equal, or report that it is impossible.",
  approaches: [
    { name: "Common prefix length", intuition: "Take the longest prefix shared by all three strings, since only deletions from the ends are allowed.", time: "O(min length)", space: "O(1)" },
  ],
  examples: [
    { label: 'Shared start', input: '{"s1":"xyzab","s2":"xyzq","s3":"xyz"}' },
    { label: 'No shared start', input: '{"s1":"ab","s2":"cd","s3":"ef"}' },
    { label: 'One letter each, equal', input: '{"s1":"a","s2":"a","s3":"a"}' },
    { label: 'Last letter differs', input: '{"s1":"abc","s2":"abc","s3":"abd"}' },
    { label: 'Length 20 strings', input: '{"s1":"abcdefghijklmnopqrst","s2":"abcdefghijklmnopqrsu","s3":"abcdefghijklmnopqrst"}' },
    { label: 'Long run: 20 letters', input: '{"s1":"jupmpuknwuvzbtkuvabk","s2":"jupmpuknwuvzjlfltsnt","s3":"jupmpuknwuvzbjflbnur"}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="s1" length={run.input.s1.length} valueAt={i => run.input.s1[i]} active={step.at >= 0 ? step.at : step.prefix - 1}
      roleAt={i => (i < step.prefix ? 'window' : '')} />
    <output aria-label="Shared prefix">{`shared prefix ${step.prefix}, result ${step.phase === 'done' || step.phase === 'impossible' ? run.result : 'pending'}`}</output>
  </>

// Only cases whose inputExample parses with this folder's parseInput become edge cases.
const usableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = usableCases.length ? {
  requirements: usableCases.filter(item => item.origin === 'requirements'),
  strategy: usableCases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags.filter(tag => usableCases.some(item => item.tag === tag)),
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
} : undefined

export default function MakeThreeStringsEqual() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Deleting only removes the last letter, so each string keeps a prefix of itself. All three strings can meet only on a prefix they already share.</p>
    <p>The best meeting point is the longest shared prefix, and every letter beyond it must be deleted.</p>
  </>} />
}
