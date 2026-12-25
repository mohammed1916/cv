import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/longest-word-dictionary.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import LongestWordDictionaryScene from './LongestWordDictionaryScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '524',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Object with s and dictionary, e.g. {"s":"abpcplea","dictionary":["ale","apple"]}',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ s: example.s, dictionary: example.dictionary }) })),
  complexity: 'Time is O(d * (n + L)) for d words, s of length n and word length L, using a two-pointer subsequence test per word. Space is O(d * L) for the sorted copy.',
  question: 'Given a string s and a dictionary, return the longest dictionary word that can be formed by deleting some letters of s, breaking ties by the smaller word.',
  approaches: [
    { name: 'Sort then two-pointer test', intuition: 'Sort candidates longest first, alphabetical on ties. The first word that is a subsequence of s is the answer.', time: 'O(d * (n + L))', space: 'O(d * L)' },
  ],
}

function LongestWordDictionaryVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderReasoning={() => <p>{"Candidates must be subsequences, not substrings; equal maximum lengths use the stated lexicographic tie-break."}</p>} renderVisual={({ run, step }) => <LongestWordDictionaryScene run={run} step={step} />} />
}

export default LongestWordDictionaryVisualizer;
