import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
  {
    "id": "shift",
    "label": "Shift",
    "description": "Add 5 so that ties round up."
  },
  {
    "id": "round",
    "label": "Round",
    "description": "Round down to a multiple of 10."
  },
  {
    "id": "done",
    "label": "Result",
    "description": "Return the balance."
  }
],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: "Object with purchaseAmount (JSON), e.g. {\"purchaseAmount\":37}",
  url: "https://leetcode.com/problems/account-balance-after-rounded-purchase/",
  complexity: "O(1) time and O(1) space. The input is a single integer from 0 to 100.",
  question: "Given a purchase amount, find the account balance left after rounding the purchase to the nearest multiple of ten, starting from 100.",
  approaches: [
    { name: "Shift then floor", intuition: "Add 5 so that halves round up, floor to the nearest ten, and subtract from 100.", time: "O(1)", space: "O(1)" },
    { name: "Compare candidates", intuition: "Check the two neighbouring multiples of ten and pick the closer one.", time: "O(1)", space: "O(1)" },
  ],
  examples: [
  {
    "label": "Round down",
    "input": "{\"purchaseAmount\":23}"
  },
  {
    "label": "Tie rounds up",
    "input": "{\"purchaseAmount\":55}"
  },
  {
    "label": "Full amount",
    "input": "{\"purchaseAmount\":100}"
  },
    { label: "Zero purchase", input: "{\"purchaseAmount\":0}" },
    { label: "Tie at five rounds up", input: "{\"purchaseAmount\":5}" },
    { label: "Just below tie rounds down", input: "{\"purchaseAmount\":54}" },
    { label: "Tie at 95 rounds up", input: "{\"purchaseAmount\":95}" },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="Multiples of 10 from 0 to 100" length={11} valueAt={i => i * 10}
      active={step.rounded === null ? -1 : step.rounded / 10} roleAt={i => (step.rounded !== null && i === step.rounded / 10 ? 'window' : '')} />
    <output aria-label="Balance">{`Purchase ${step.purchase}, rounded ${step.rounded ?? '-'}`}</output>
  </>

// Edge cases: only the cases whose input parses with this problem's parser are shown.
const parsesInput = text => { try { definition.parse(text); return true } catch { return false } }
const edgeCaseList = edgeCaseData.cases.filter(item => parsesInput(item.inputExample))
const edgeCases = {
  requirements: edgeCaseList.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseList.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function AccountBalanceAfterRoundedPurchaseVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={({ step }) => <p>{step.message}</p>} />
}
