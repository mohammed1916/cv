// Solution flow for 1879 (minimum XOR sum by mask DP): states, arrows and one case per state.
// Layout is on a 650 x 320 grid; every state box is 170 x 32.

export const FLOW = {
  width: 650, height: 320,
  nodes: [
    { id: 'start', label: 'dp[0] = 0', title: 'Start', plain: 'The empty mask costs 0: no second-array position is used yet, so no pair has been made.', x: 10, y: 10 },
    { id: 'pick', label: 'pair nums1[k] with unused nums2[j]', title: 'Pick a candidate pair', plain: 'The mask has k bits set, so the next first-array value is nums1[k]. Each unused second-array position is a candidate.', x: 240, y: 110 },
    { id: 'improve', label: 'dp[next] = candidate', title: 'Candidate is cheaper', plain: 'The candidate cost, the old cost plus this XOR, beats the stored cost of the enlarged mask, so it replaces it.', x: 10, y: 210 },
    { id: 'keep', label: 'dp[next] unchanged', title: 'Candidate is not cheaper', plain: 'The candidate cost does not beat the stored cost of the enlarged mask, so the stored cost stays.', x: 470, y: 210 },
    { id: 'done', label: 'answer = dp[full mask]', title: 'Done', plain: 'The full mask has every second-array position used, so its stored cost is the answer.', x: 240, y: 270 },
  ],
  edges: [
    { from: 'start', to: 'pick', label: 'first candidate', why: 'The empty mask is expanded: the first first-array value can be paired with any second-array position.' },
    { from: 'pick', to: 'improve', label: 'candidate wins', why: 'The candidate is cheaper than what the enlarged mask stores, so the stored cost is replaced.', labelAt: 0.4 },
    { from: 'pick', to: 'keep', label: 'candidate loses', why: 'The candidate is not cheaper, so the stored cost of the enlarged mask stays.' },
    { from: 'improve', to: 'pick', why: 'Move on to the next unused second-array position for the same mask, or to the next mask.' },
    { from: 'keep', to: 'pick', why: 'Move on to the next unused second-array position for the same mask, or to the next mask.' },
    { from: 'improve', to: 'done', label: 'all masks visited', why: 'Every mask has been expanded, so the full mask holds the answer.', labelAt: 0.5 },
    { from: 'keep', to: 'done', why: 'Every mask has been expanded, so the full mask holds the answer.' },
  ],
};

// One case per state. Each input is the smallest that reaches it. The inputs are authored for this lesson.
export const CASES = [
  { id: 'case-first-pick', title: 'First candidate from the empty mask', target: 'pick', input: { nums1: [6], nums2: [9] }, rule: 'The empty mask has no pair yet, so the only candidate is the one pair of 6 and 9.' },
  { id: 'case-improve', title: 'A candidate beats the stored cost', target: 'improve', input: { nums1: [6], nums2: [9] }, rule: 'No cost is stored for mask 1 yet, so the candidate 0 + 6 XOR 9 = 15 replaces it.' },
  { id: 'case-keep', title: 'A candidate does not beat the stored cost', target: 'keep', input: { nums1: [0, 0], nums2: [1, 2] }, rule: 'Mask 11 already stores 3, from pairing 0 with 1 and then 0 with 2. The other order gives 2 + (0 XOR 1) = 3, which is not below 3, so the stored cost stays.' },
  { id: 'case-done', title: 'The full mask holds the answer', target: 'done', input: { nums1: [6], nums2: [9] }, rule: 'Every second-array position is used, so the stored cost of the full mask is the answer.' },
];

const list = items => `[${items.join(', ')}]`;
export const formatInput = input => `nums1 ${list(input.nums1)}, nums2 ${list(input.nums2)}`;
const cost = v => (v === Infinity ? 'no cost yet' : String(v));
export const describeState = step => {
  const a = step.assignment;
  if (a.final) return `full mask ${a.maskBits}, answer ${a.answer}`;
  return `mask ${a.maskBits}, stored cost ${cost(step.table[a.mask])}`;
};
