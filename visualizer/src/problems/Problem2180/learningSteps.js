// Scene-to-beat mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored example inputs for the edge-case scenes. None of these is copied from a problem statement.
export const edgeExamples = {
  smallest: 1,
  firstEven: 2,
  nine: 9,
  powerOfTen: 10,
  twoDigitSum: 19,
  cap: 80,
}

// Digit sum of one integer, and whether it is even.
export function digitSum(x) {
  const digits = String(x).split('').map(Number)
  const total = digits.reduce((a, b) => a + b, 0)
  return { digits, total, even: total % 2 === 0 }
}

// Each integer from 1 to num with its digit sum. Used to show a small example by hand.
export function digitSumsUpTo(num) {
  return Array.from({ length: num }, (_, i) => ({ x: i + 1, ...digitSum(i + 1) }))
}

export function countEven(num) {
  return digitSumsUpTo(num).filter(row => row.even).length
}

// Phase-level reasons, spoken before the operation of each implementation beat.
const PHASE_WHY = {
  start: 'Before the scan, the count is zero because no integer has been checked yet.',
  scan: 'Each integer in order has its digits added, and only an even total increases the count.',
  done: 'The scan has visited every integer from 1 to num, so the count is final.',
}

const TEXT = {
  'input-output': 'The input is one positive integer num, at most 80 in this visualizer. The output is how many integers from 1 to num have an even digit sum.',
  'expected-answer': 'For the current input, the answer is the number of integers in that range whose digits add up to an even number. Each integer is judged on its own digits.',
  'digit-sum-rule': 'The digit sum of an integer is the sum of its decimal digits, so 19 gives 1 + 9 = 10. Only that sum is checked for evenness, not the integer itself.',
  'edge-smallest': 'With num equal to 1, the only integer is 1, and its digit sum is 1, which is odd. The answer is 0, so the count starts at zero and stays there.',
  'edge-first-even': 'With num equal to 2, the integer 2 has digit sum 2, which is even. It is the first integer that counts, and the answer is 1.',
  'edge-zero-excluded': 'Zero has digit sum 0, which is even, but the range starts at 1. Zero is never visited, so it is never counted.',
  'edge-power-of-ten': 'With num equal to 10, the integer 10 has digit sum 1, which is odd. Crossing a power of ten changes which digits are added, so the parity has to be recomputed.',
  'edge-two-digit-sum': 'With num equal to 19, the integer 19 has digit sum 10, which is even, even though 19 itself is odd. The rule is about the sum of the digits only.',
  'edge-cap': 'With num equal to 80, the visualizer walks all 80 integers and the answer is 40. This is the largest value the visualizer accepts.',
  'edge-invalid-low': 'The input 0 is rejected before any step runs. The range has to start at 1, so there is no integer to check.',
  'edge-invalid-high': 'The input 81 is rejected because the visualizer caps num at 80 to keep the trace inspectable. Larger values are outside what this page shows.',
  'digit-sum-first': 'Before deciding anything about an integer, its digit sum is computed. The digits are read one at a time and added together.',
  'parity-decides': 'Only whether the digit sum is even or odd matters. The exact sum does not change the count, so a sum of 4 and a sum of 10 both count.',
  'blocks-of-ten': 'Among ten consecutive integers that share the same leading digits, the last digit runs from 0 to 9. The digit sum alternates between even and odd, so exactly five of the ten are even.',
  'direct-walk': 'Walk every integer from 1 to num, add its digits, and count the even sums. This is simple and correct, and it takes about num times the digit count of work.',
  'block-shortcut': 'Whole blocks of ten each contribute exactly five matches, so the count can jump over them. Only the final partial block needs to be checked digit by digit.',
  'prefix-parity': 'In the final partial block, the parity of the prefix digit sum decides which last digits qualify. The count starts from 1 rather than 0, so zero, whose digit sum is even, is never added.',
  'chosen-strategy': 'The direct walk is chosen because the input is capped at 80. Checking each integer shows every digit sum directly, which is easiest to follow in the trace.',
}

const IMPLEMENTATION = new Set(['start', 'scan', 'done'])

// One beat per matching trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (IMPLEMENTATION.has(scene.id)) {
    const frames = (run?.frames ?? []).filter(frame => frame.kind === scene.id || frame.phase === scene.id)
    if (frames.length) return frames.map(step => ({ title: scene.title, narration: `${PHASE_WHY[scene.id]} ${step.message}`, step }))
    return [{ title: scene.title, narration: PHASE_WHY[scene.id] }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
