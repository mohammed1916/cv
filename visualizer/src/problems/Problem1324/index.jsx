import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import IndexedSequence from "../../components/shared/IndexedSequence";
import { code, python, pythonLineMap, parseInput, buildTrace } from "./algorithm";
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: "split", label: "Split", description: "Split the sentence into words." },
    { id: "measure", label: "Measure", description: "Find the longest word, which sets the number of rows." },
    { id: "row", label: "Build row", description: "Read one character from each word for this row." },
    { id: "trim", label: "Trim", description: "Remove trailing spaces and add the row to the answer." },
    { id: "done", label: "Result", description: "Return the rows." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  inputLabel: 'Sentence s (e.g. {"s":"A BRIGHT TEA"})',
  url: "https://leetcode.com/problems/print-words-vertically/",
  complexity: "O(n) time and O(n) space for the 200-character limit, where n is the length of s.",
  question: "Print the words of a sentence read down the columns, with trailing spaces removed.",
  approaches: [
    { name: "Column buckets", intuition: "Place the letters of each word into columns, padding shorter rows with spaces.", time: "O(total letters)", space: "O(total letters)" },
  ],
  examples: [
    { label: "Three words", input: '{"s":"CAT AND DOG"}' },
    { label: "Uneven word lengths", input: '{"s":"GO TO SCHOOL"}' },
    { label: "Single word", input: "{\"s\":\"HI\"}" },
    { label: "Equal-length words", input: "{\"s\":\"ONE TWO\"}" },
    { label: "One word of 200 letters", input: "{\"s\":\"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA\"}" },
    { label: "Long run: words up to 200 characters", input: "{\"s\":\"K KXTSYRPS NQKZ OELGI IZ Y G UB DFEWXFMN RWPL UM QOADBISYC OMZ V DXRTE WXCZQR Q RYYVK ABDVXGAF RN SXGRNCIA NYF SFNYUI MLD GWP QMJ AMAYLYSZ KJIM HYL WMCF IRNR WVJNLTVQK DJAK JIDISUIVE TZFIVFKAT\"}" },
  ],
};

export default function PrintWordsVerticallyWorkspace() {
  return (
    <GuidedProblemWorkspace
      definition={definition}
      renderOverview={() => <OverviewVisual />}
      renderVisual={({ step }) => <>
        <IndexedSequence label={step.row === undefined ? "Words" : `Characters for row ${step.row}`}
          length={step.words.length}
          valueAt={index => step.words[index]}
          roleAt={index => (step.chars ? `'${step.chars[index]}'` : "")} />
        <ol aria-label="Rows built so far">{step.result.map((row, index) => <li key={index}><code>{row}</code></li>)}</ol>
      </>}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  );
}
