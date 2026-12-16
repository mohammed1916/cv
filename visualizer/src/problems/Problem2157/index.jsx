import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import RecordStateTable from '../../components/shared/RecordStateTable'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '2157',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Words as a JSON array',
  url: 'https://leetcode.com/problems/groups-of-strings/',
  complexity: 'O(n * 26 * 26) mask operations with union-find; O(n) space.',
  question: "Group words that are one edit away from each other, where an edit adds, removes, or replaces one letter, and count the groups.",
  approaches: [
    { name: "Bitmask graph with union find", intuition: "Represent each word as a letter mask, connect words whose masks differ by one letter, and union the connected words.", time: "O(n * 26)", space: "O(n)" },
  ],
  examples: [
    { label: 'Two groups', input: '["abc","ab","bcd","xyz","yz"]' },
    { label: 'Replace joins', input: '["ab","cd","ac","bd"]' },
    { label: 'Single word', input: '["a"]' },
    { label: 'Anagrams form one group', input: '["ab","ba"]' },
    { label: 'Two separate groups', input: '["abc","xyz"]' },
    { label: 'Twelve full-length words', input: '["abcdefgh","bcdefghi","cdefghij","defghijk","efghijkl","fghijklm","ghijklmn","hijklmno","ijklmnop","jklmnopq","klmnopqr","lmnopqrs"]' },
    { label: 'Long run: 12 words', input: '["lkeyx","arhmd","jiubcdgh","okythz","mnkfhb","m","zb","bjmwkolf","zn","afizetkn","qvifsb","vrm"]' },
  ],
}

export default function Problem2157Visualizer() {
  return (
    <GuidedProblemWorkspace
      definition={definition}
      storyguide={storyguide}
      getLearningSteps={getLearningSteps}
      renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
      renderVisual={({ step }) => (
        <RecordStateTable label="Words, letter sets and group" columns={['word', 'letters', 'group']} rows={step.rows} activeRow={-1} />
      )}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
