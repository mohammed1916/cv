// Solution flow for 1871 (jump window with a sliding count): states, arrows and one case per state.
// Layout is on a 650 x 320 grid; every state box is 170 x 32.

export const FLOW = {
  width: 650, height: 320,
  nodes: [
    { id: 'start', label: 'reachable[0] = true', title: 'Start', plain: 'Position 0 is the start, so it is reachable. The window count starts at zero.', x: 10, y: 10 },
    { id: 'loop', label: 'destination i: window', title: 'Next destination', plain: 'For destination i, the legal predecessors are the positions in [i - maxJump, i - minJump].', x: 240, y: 10 },
    { id: 'enter_check', label: 'new right edge i - minJump', title: 'Check the entering position', plain: 'The position i - minJump joins the window on the right, but only if it is not negative.', x: 470, y: 10 },
    { id: 'enter', label: 'count += reachable[entering]', title: 'Entering position', plain: 'If the entering position is reachable, the window count rises by one.', x: 470, y: 110 },
    { id: 'leave_check', label: 'leaving i - maxJump - 1', title: 'Check the leaving position', plain: 'The position i - maxJump - 1 falls off the left edge of the window, if it exists.', x: 10, y: 110 },
    { id: 'leave', label: 'count -= reachable[leaving]', title: 'Leaving position', plain: 'If the leaving position was reachable, the window count falls by one.', x: 470, y: 210 },
    { id: 'update', label: 'reachable[i] = open and count > 0', title: 'Decide destination i', plain: 'A blocked 1 stays unreachable. An open 0 is reachable only if the window still holds a reachable position.', x: 240, y: 210 },
    { id: 'done', label: 'answer = reachable[last]', title: 'Done', plain: 'Every destination is decided. The answer is whether the last position is reachable.', x: 10, y: 210 },
  ],
  edges: [
    { from: 'start', to: 'loop', label: 'next destination', why: 'Position 0 is set, so the first destination to decide is position 1.' },
    { from: 'loop', to: 'enter_check', label: 'window known', why: 'The legal window for this destination is known, so the entering position is checked next.' },
    { from: 'enter_check', to: 'enter', label: 'position exists', why: 'The position i - minJump is not negative, so it joins the window and its flag is read.' },
    { from: 'enter_check', to: 'leave_check', label: 'too early', why: 'The destination is closer than minJump, so no position enters the window yet.' },
    { from: 'enter', to: 'leave_check', label: 'count updated', why: 'The count now includes the entering position. Next, the leaving position is checked.' },
    { from: 'leave_check', to: 'leave', label: 'position expires', why: 'The position i - maxJump - 1 has fallen out of the window, so its flag leaves the count.' },
    { from: 'leave_check', to: 'update', label: 'nothing leaves', why: 'No position has fallen out of the window yet, so the count stays as it is.' },
    { from: 'leave', to: 'update', label: 'count updated', why: 'The count now covers only the window. The destination can be decided.' },
    { from: 'update', to: 'loop', label: 'next destination', why: 'The destination is decided, and the next position is handled in the same way.', labelAt: 0.2 },
    { from: 'update', to: 'done', label: 'last decided', why: 'The last position has been decided, so the answer is ready.' },
  ],
};

// One case per state. Each input is the smallest that reaches it. The inputs are authored for this lesson.
export const CASES = [
  { id: 'case-first-destination', title: 'Start, then the first destination', target: 'loop', input: { s: '00', minJump: 1, maxJump: 1 }, rule: 'Position 0 is set, so the first destination, position 1, is considered next.' },
  { id: 'case-enter-open', title: 'A reachable position enters the window', target: 'enter', input: { s: '00', minJump: 1, maxJump: 1 }, rule: 'Position 0 is the entering position for destination 1. It is reachable, so the count rises.' },
  { id: 'case-too-early', title: 'Too early for any entrant', target: 'leave_check', input: { s: '00', minJump: 2, maxJump: 2 }, rule: 'Destination 1 is closer than minJump 2, so no position enters the window yet.' },
  { id: 'case-leave', title: 'A position expires from the window', target: 'leave', input: { s: '000', minJump: 1, maxJump: 1 }, rule: 'At destination 2, position 0 is now too far behind, so it leaves the window and the count falls.' },
  { id: 'case-nothing-leaves', title: 'Nothing leaves the window yet', target: 'update', input: { s: '00', minJump: 1, maxJump: 1 }, rule: 'No position has fallen out of the window, so the destination is decided with the current count.' },
  { id: 'case-done', title: 'Every destination decided', target: 'done', input: { s: '00', minJump: 1, maxJump: 1 }, rule: 'The last position is decided, so the answer is ready.' },
];

const list = items => `[${items.join(', ')}]`;
export const formatInput = input => `s "${input.s}", minJump ${input.minJump}, maxJump ${input.maxJump}`;
export const describeState = step => {
  const j = step.jumpWindow;
  const window = j.earliest === null ? 'empty' : `[${j.earliest}..${j.latest}]`;
  return `destination ${j.destination}, window ${window}, count ${j.count ?? 'not yet'}`;
};
