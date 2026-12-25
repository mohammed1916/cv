import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Check each coupon against the rules.' },
    { id: 'keep', label: 'Keep', description: 'The code, business line and active flag all pass.' },
    { id: 'drop', label: 'Drop', description: 'A rule fails, so the coupon is not kept.' },
    { id: 'done', label: 'Complete', description: 'Report the kept codes in order.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with code, business_line and is_active arrays of equal length (1 to 8 coupons)',
  url: 'https://leetcode.com/problems/coupon-code-validator/',
  complexity: 'O(n log n) time for n coupons. The visualization caps coupons at 8.',
  question: "Given coupon records with codes, business lines and activity flags, return the valid coupon codes in order.",
  approaches: [
    { name: "Filter then sort", intuition: "Keep only coupons that pass the code and business rules, then sort the survivors by business line and code.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"code":["SAVE20","","PHARMA5","SAVE@20"],"business_line":["restaurant","grocery","pharmacy","restaurant"],"is_active":[true,true,true,true]}' },
    { label: 'Example 2', input: '{"code":["GROCERY15","ELECTRONICS_50","DISCOUNT10"],"business_line":["grocery","electronics","invalid"],"is_active":[false,true,true]}' },
    { label: 'Single code', input: '{"code":["A"],"business_line":["grocery"],"is_active":[true]}' },
    { label: 'Duplicate codes', input: '{"code":["SAVE10","SAVE10"],"business_line":["grocery","grocery"],"is_active":[true,true]}' },
    { label: 'Longest code and line', input: '{"code":["ABCDEFGH"],"business_line":["restaurant_franchise"],"is_active":[false]}' },
    { label: 'Long run: 8 codes', input: '{"code":["BA9OBPA","NS14_1","519FH84Q","MMYWOO7E","LTEOY8P","PP","3_IS","A"],"business_line":["grocery","grocery","restaurant","restaurant","electronics","restaurant","pharmacy","grocery"],"is_active":[true,false,true,true,true,false,false,true]}' },
  ],
}

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ run, step }) => <>
  <IndexedSequence label="Coupons" length={run.input.code.length} valueAt={index => `${run.input.code[index] || '(empty)'} · ${run.input.business_line[index]}`} active={step.index} roleAt={index => (index === step.index ? (step.phase === 'keep' ? 'kept' : step.phase === 'drop' ? 'rejected' : '') : '')} />
  <output aria-label="Kept">{`Kept so far: ${step.kept}`}</output>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStateVisual({ run, step: run.frames.at(-1) }),
}

export default function CouponValidator() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderStateVisual} renderReasoning={() => <>
    <p>Each coupon is judged on three independent rules: a non-empty code of letters, digits and underscores; a known business line; and an active flag.</p>
    <p>The kept coupons are then sorted by the fixed business order, and by code inside each group.</p>
  </>} />
}
