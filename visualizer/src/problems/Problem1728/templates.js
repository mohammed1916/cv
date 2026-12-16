// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 913, title: "Cat and Mouse", relation: "similar_to", pattern: "BFS from terminal states over (mouse, cat, turn)" },
  { number: 1, title: "Two Sum", relation: "general_pattern", pattern: "a state map that stores results for reuse" },
];

const CODE = "def solve(grid, cat_jump, mouse_jump):\n    # state = (mouse cell, cat cell, whose turn)\n    result = {}\n    queue = deque(terminal_states())\n    while queue:\n        state = queue.popleft()\n        for prev in predecessors(state):\n            if decided(prev, result):\n                continue\n            update(prev, state, result, queue)\n    return result.get(start_state, 'draw')\n";

export const template = {
  category: "Game Theory",
  pattern: "Retrograde analysis on states",
  templateName: "retrograde-game-states",
  title: "Cat and Mouse II",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Piece jumps", text: "Each piece moves one to its jump length in a straight line." },
    { name: "Turn limit", text: "After many turns the game is a draw." },
    { name: "Winning cells", text: "Food and the opponent cell decide the terminal states." },
  ],
  patterns: [
    { name: "Start from ends", text: "Terminal states are known, so work backwards from them." },
    { name: "Count moves", text: "The number of moves decides ties between winning lines." },
    { name: "Visited once", text: "Each state is decided one time." },
  ],
};
