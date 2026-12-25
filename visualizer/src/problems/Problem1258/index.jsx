import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import ChoiceColumnsView from './ChoiceColumnsView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  number: '1258',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with synonyms ([a, b] pairs) and text (single-space sentence)',
  url: 'https://leetcode.com/problems/synonymous-sentences/description/',
  complexity: 'O(p α(w) + S * n) time for p pairs, w words, S distinct sentences of n words, plus sorting. The visualization caps pairs at 10, words at 8, and combinations at 64; the draft does not state an exact official bound.',
  question: "Generate all sentences formed by replacing words with their synonyms, where synonymy is transitive.",
  approaches: [
    { name: "Union-find and combinations", intuition: "Group synonyms with union-find, then enumerate every choice of one word per position.", time: "O(p + S x n)", space: "O(p + S x n)" },
  ],
  examples: [
    { label: 'Two groups', input: '{"synonyms":[["cold","chilly"],["chilly","frosty"],["warm","hot"]],"text":"the cold room is warm"}' },
    { label: 'One pair', input: '{"synonyms":[["big","large"]],"text":"big house"}' },
    { label: 'No synonyms', input: '{"synonyms":[],"text":"plain text"}' },
    { label: 'Single word', input: '{"synonyms":[],"text":"hello"}' },
    { label: 'Equal synonym words', input: '{"synonyms":[["fast","quick"],["quick","rapid"]],"text":"fast fast"}' },
    { label: 'Largest sentence', input: '{"synonyms":[["big","large"],["large","huge"]],"text":"big big big"}' },
  ],
}

export default function Problem1258SynonymousSentences() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      renderVisual={({ run, step }) => <ChoiceColumnsView run={run} step={step} />}
      renderReasoning={() => (
        <p>Synonym pairs are merged into groups first, so transitive links such as happy–joy and joy–cheerful share one group. Each word then chooses one member of its group, and every combination is a candidate sentence.</p>
      )}
    />
  )
}
