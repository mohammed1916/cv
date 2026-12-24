import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import edgeCaseData from './edgeCaseData.json'
import Problem1634View from "./Problem1634View";
import { code, python, parseInput, buildTrace, phases } from "./algorithm.js";

const definition = {
  number: "1634",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with poly1 and poly2, each a list of [coefficient, power] in descending power order',
  url: "https://leetcode.com/problems/add-two-polynomials-represented-as-linked-lists/",
  complexity: "O(m + n) time and O(m + n) output space for lists of length m and n. The visualization caps each polynomial at 8 terms.",
  question: "Add two polynomials stored as sorted linked lists of terms, merging terms that share a power.",
  approaches: [
    { name: "Two-pointer merge", intuition: "Walk both term lists by power, adding coefficients when the powers match.", time: "O(m + n)", space: "O(m + n)" },
  ],
  examples: [
    { label: "Merge and cancel", input: '{"poly1":[[1,3],[2,1]],"poly2":[[4,3],[-2,0]]}' },
    { label: "One side longer", input: '{"poly1":[[5,3],[1,0]],"poly2":[[2,2]]}' },
    { label: "Single term each", input: "{\"poly1\":[[3,2]],\"poly2\":[[3,2]]}" },
    { label: "Cancels to zero", input: "{\"poly1\":[[1,1],[-1,0]],\"poly2\":[[-1,1],[1,0]]}" },
    { label: "Six terms each, sparse powers", input: "{\"poly1\":[[9,11],[7,9],[5,7],[3,5],[1,3],[1,1]],\"poly2\":[[-9,11],[2,10],[6,8],[-3,5],[4,4],[8,0]]}" },
    { label: "Long run: six terms each", input: "{\"poly1\":[[4,9],[-6,7],[2,5],[8,3],[-1,2],[5,0]],\"poly2\":[[3,8],[6,6],[-2,4],[7,2],[1,1],[-9,0]]}" },
  ],
};

const renderVisualStep = ({ run, step }) => <Problem1634View run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function Problem1634() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      renderVisual={renderVisualStep} edgeCases={edgeCases}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  );
}
