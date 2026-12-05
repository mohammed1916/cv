// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are written for this page, not copied from any problem statement.
export const edgeExamples = {
  shortest: '1+9',
  longest: '9876+54321',
  oneDigitSide: '7+321',
  outsideFactors: '23+6',
  tie: '67+5',
  severalRightCuts: '5+13',
}

const TEXT = {
  'input-output': 'The input is a JSON object with one string, expression, shaped like num1+num2. Both numbers are made of digits 1 to 9, with one plus sign between them. The output is the same expression with one pair of parentheses added around the plus sign.',
  'expected-answer': 'The answer is the expression string with one pair of parentheses inserted. Its value must be the smallest that any legal placement can reach. When two placements reach the same smallest value, either string is accepted.',
  'placement-rule': 'The left parenthesis must sit somewhere to the left of the plus sign, and the right parenthesis somewhere to its right. The enclosed part always contains the plus sign, so that sum is computed first. Digits outside the pair multiply the result.',
  'edge-shortest-input': 'The shortest legal expression has three characters: one digit, the plus sign, and one digit. The only placement wraps the whole expression. The value is simply the sum.',
  'edge-longest-input': 'The longest legal expression has ten characters. Each side can be cut in many places, so there are many candidates to compare. The enumeration still visits each one exactly once.',
  'edge-one-digit-side': 'When one side has a single digit, that side has only one possible cut. The other side offers several cuts, and every one of them must be tried. The one-digit side only affects the outside factor.',
  'edge-equal-length-operands': 'Equal lengths do not give a shortcut. With one digit on each side the only group is the whole expression, so the result is the plain sum. Nothing is saved by treating the two sides symmetrically.',
  'edge-no-outside-left': 'When the left parenthesis sits right before the first digit, nothing is multiplied on the left. The missing left factor counts as 1. The right side still decides the remaining factor.',
  'edge-no-outside-right': 'When the right parenthesis sits right after the last digit, nothing is multiplied on the right. The missing right factor counts as 1. The left side still decides the remaining factor.',
  'edge-tie': 'Two different placements can reach the same smallest value. Here the whole-expression group and the group that leaves 6 outside both give 72. Returning either one is correct, so the first best candidate is kept.',
  'edge-several-right-cuts': 'When the right side has several digits, the right parenthesis can close after each of them. Each cut changes the sum and the trailing factor. The enumeration compares all of these cuts.',
  'placement-intuition': 'The plus sign must stay inside the group, so the first step is to split the expression there. Each side then offers its own set of cut positions. Everything else follows from those cuts.',
  'outside-factors': 'A cut on the left turns some leading digits into a multiplier. A cut on the right turns trailing digits into another multiplier. The value is the product of both multipliers with the enclosed sum.',
  'sum-in-middle': 'The enclosed sum is always a sum of two numbers, one from each side of the plus sign. Moving a cut changes that sum and the factors together. Both effects must be compared before choosing.',
  'try-every-placement': 'Trying every placement is the direct method. For each left cut and each right cut, compute the value and keep the smallest. The number of placements is small because each side has at most eight digits.',
  'scan-left-then-right': 'Another ordering fixes the left cut and then scans every right cut. This visits the same placements in a different order. The cost is the same, so the choice is about clarity.',
  'local-guess': 'Choosing only the cut next to the plus sign looks tempting but can miss the best value. A wider group changes both the outside factors and the enclosed sum, so a local guess can miss the best value. The rule is to compare every cut instead of guessing one.',
  'chosen-enumeration': 'The chosen method enumerates every left and right cut, computes each value, and keeps the smallest. With at most eight digits on each side, this is a short and reliable search.',
  'split-plus': 'Start by finding the plus sign. Its position divides the expression into a left number and a right number. Every placement is built from these two pieces.',
  'try-placements': 'Each candidate is built from one left cut and one right cut. Its value is the outside product times the enclosed sum. The smallest value seen so far is kept along with its text.',
  'return-best': 'After every candidate has been tried, the best one is returned. Its value is the smallest that any legal placement can reach. That is the answer for this expression.',
}

const SCENE_STEP = {
  'split-plus': ['setup'],
  'try-placements': ['try'],
  'return-best': ['done'],
}

// Edge scenes use one authored example, traced once, and narrate its outcome.
const EDGE_EXAMPLE = {
  'edge-shortest-input': 'shortest',
  'edge-longest-input': 'longest',
  'edge-one-digit-side': 'oneDigitSide',
  'edge-equal-length-operands': 'shortest',
  'edge-no-outside-left': 'outsideFactors',
  'edge-no-outside-right': 'outsideFactors',
  'edge-tie': 'tie',
  'edge-several-right-cuts': 'severalRightCuts',
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phases = SCENE_STEP[scene.id]
  if (phases) {
    if (!run) return []
    const steps = run.frames.filter(frame => phases.includes(frame.phase))
    return steps.map(step => ({ title: scene.title, narration: `${TEXT[scene.id]} ${step.message}`, step }))
  }
  const example = EDGE_EXAMPLE[scene.id]
  if (example) {
    const traced = buildTrace({ expression: edgeExamples[example] })
    const best = traced.frames.at(-1)
    return [{ title: scene.title, narration: `${TEXT[scene.id]} For ${edgeExamples[example]}, the smallest value is ${best.value}, from ${traced.result}.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
