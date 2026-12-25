import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import authoredExamples from '../../config/examples/group-anagrams.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap, VISUAL_MAX_WORDS } from './algorithm';
import GroupAnagramsScene from './GroupAnagramsScene';
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases,
  code,
  python,
  pythonLineMap,
  number: '49',
  parse: parseInput,
  build: buildTrace,
  inputLabel: `Words (JSON array of lowercase strings, at most ${VISUAL_MAX_WORDS})`,
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.strs) })),
  complexity: 'Time is O(n × k log k) for n words of length k, from sorting each word. Space is O(n × k) for the map and its word lists.',
  question: 'Group words so that each group holds words that are anagrams of one another.',
  intuition: 'Two words are anagrams when their sorted letters match. Sorted letters make a shared key, so one map lookup finds the group.',
  approaches: [
    { name: 'Sorted-letter key', intuition: 'Sort the letters of each word. Words with the same sorted letters are anagrams, so they share a key and a group.', time: 'O(n × k log k)', space: 'O(n × k)' },
  ],
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <GroupAnagramsScene run={run} step={step} />

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { definition.parse(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function GroupAnagramsVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    {step.why && <p>{step.why}</p>}
  </>}
    />
  )
}
