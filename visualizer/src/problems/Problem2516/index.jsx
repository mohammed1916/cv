import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'count', label: 'Count', description: 'Count each letter and check that every letter can reach k.' },
    { id: 'extend', label: 'Extend', description: 'Add the next letter to the removed middle window.' },
    { id: 'shrink', label: 'Shrink', description: 'Move the window start forward until no letter is removed too many times.' },
    { id: 'record', label: 'Record', description: 'Keep the longest removable middle window.' },
    { id: 'done', label: 'Complete', description: 'Report the minutes needed.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with s (letters a, b, c) and k, for example {"s":"abc","k":1}',
  url: 'https://leetcode.com/problems/take-k-of-each-character-from-left-and-right/',
  complexity: 'O(n) time and O(1) extra space. The visualization caps s at 40 characters.',
  question: "Take characters from both ends of s so that each of a, b and c is taken at least k times, using the fewest characters.",
  approaches: [
    { name: "Sliding window over the middle", intuition: "Keep the middle part that is left behind as a window, growing it while the counts still allow it.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Own: seven letters, k 3', input: '{"s":"abcabca","k":3}' },
    { label: 'Impossible', input: '{"s":"a","k":1}' },
    { label: 'Zero needed', input: '{"s":"abc","k":0}' },
    { label: 'Equal letter counts', input: '{"s":"abcabc","k":2}' },
    { label: 'Largest string, k = 13', input: '{"s":"abcabcabcabcabcabcabcabcabcabcabcabcabc","k":13}' },
    { label: 'Long run: 40 letters', input: '{"s":"aaabcbccbccbbacabcabccabbacbcbaabcbaaaca","k":5}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Characters" length={run.input.s.length} valueAt={index => run.input.s[index]} active={step.right}
      roleAt={index => (step.left <= index && index <= step.right ? 'removed' : 'kept')} />
    <output aria-label="Removed window">{`Removed middle: ${step.right < step.left ? 'empty' : `positions ${step.left}–${step.right}`}, longest ${step.longest}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function TakeKOfEachCharacter() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Taking from the two ends is the same as keeping one contiguous middle block. Minimizing the minutes means maximizing the removed middle.</p>
    <p>The removed middle is valid while, for every letter, the removed part holds no more than total minus k of it.</p>
  </>} />
}
