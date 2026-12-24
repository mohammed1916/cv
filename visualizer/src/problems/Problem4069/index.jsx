import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import TradeTimelineView from "./TradeTimelineView";
import { code, python, parseInput, buildTrace, phases } from "./algorithm.js";
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: "4069",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with prices, costs (one fee per holding length) and cooldown',
  url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown-ii/",
  complexity: "O(n^2) time and O(n) space: each sale day scans every earlier buy day. A buy and sale on the same day is never chosen here, because the holding fee is not negative. The visualization caps the timeline at 12 days; the official bounds are not verified in this draft.",
  question: "Find the maximum profit from buying and selling a stock with a cooldown after each sale and a holding fee per day.",
  approaches: [
    { name: "Day-by-day state DP", intuition: "For each sale day, take the best buy that is still available after the cooldown, subtract the holding fee, and keep the best total.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: "Rising prices", input: '{"prices":[1,2,3],"costs":[0,0,0],"cooldown":0}' },
    { label: "Cooldown blocks a second trade", input: '{"prices":[1,5,2,8],"costs":[0,1,0,1],"cooldown":1}' },
    { label: "Fee too high", input: '{"prices":[4,3,2],"costs":[0,5,5],"cooldown":0}' },
    { label: "One day", input: "{\"prices\":[5],\"costs\":[0],\"cooldown\":0}" },
    { label: "Equal prices", input: "{\"prices\":[4,4,4],\"costs\":[1,1,1],\"cooldown\":1}" },
    { label: "Largest prices and costs", input: "{\"prices\":[100,0,100,0,100],\"costs\":[0,100,0,100,0],\"cooldown\":5}" },
    { label: "Long run: twelve days", input: "{\"prices\":[9,100,91,97,61,85,44,50,77,35,37,22],\"costs\":[1,2,10,3,0,20,20,2,19,12,1,1],\"cooldown\":2}" },
  ],
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <TradeTimelineView run={run} step={step} />

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function Problem4069Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} Each sale day keeps the best profit so far that finished early enough for a purchase to start, so the cooldown is a single lookback.</p>}
    />
  );
}
