import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json';
import ServerLedgerView from "./ServerLedgerView";
import { code, python, parseInput, buildTrace } from "./algorithm.js";

const phases = [
  { id: "start", label: "Read", description: "Read every data center." },
  { id: "center", label: "Center", description: "Start a center with the most upgrades." },
  { id: "check", label: "Check", description: "Test one upgrade count against the funds." },
  { id: "found", label: "Affordable", description: "This upgrade count is affordable." },
  { id: "store", label: "Store", description: "Save the answer for this center." },
  { id: "done", label: "Result", description: "Report every center." },
];

const definition = {
  number: "3155",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: "List of [servers, money, sell, cost] per center",
  url: "https://leetcode.com/problems/maximum-number-of-upgradable-servers/",
  complexity: "O(n) checks per center with n servers, so O(total servers) time and O(1) extra space per center. The visualization accepts up to 6 centers, 20 servers and values up to 200; the bounds shown are this visualization's own limits. A closed-form formula exists but is not traced.",
  question: "For each data centre, choose how many servers to sell and how many to upgrade so the total money is maximised.",
  approaches: [
    { name: "Greedy per data centre", intuition: "Sell or upgrade servers in the order that gives the most money per step while the budget allows.", time: "O(n) per centre", space: "O(1)" },
  ],
  examples: [
    { label: "Sell to fund", input: "[[6,4,3,4]]" },
    { label: "Empty purse", input: "[[4,0,2,3]]" },
    { label: "Mixed centers", input: "[[5,10,0,5],[3,0,0,0],[2,1,5,100]]" },
    { label: "No servers", input: "[[0,50,10,5]]" },
    { label: "Largest servers and values", input: "[[20,200,200,200]]" },
    { label: "Equal sell and cost", input: "[[3,40,10,10],[2,40,10,10]]" },
    { label: "Long run: six centers", input: "[[7,120,35,14],[11,88,60,9],[4,200,5,199],[15,63,40,22],[9,150,77,31],[18,25,12,6]]" },
  ],
};

const renderVisualStep = ({ run, step }) => <ServerLedgerView run={run} step={step} />;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function MaximumUpgradableServersVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisualStep}
      renderReasoning={({ run }) => (
        <p>
          Trying the most upgrades first means the first affordable count is the best one for that center. The results for this input are [{run.result.join(", ")}].
        </p>
      )}
    />
  );
}
