export const NQUEENSII_PATTERNS = ['check', 'done', 'init', 'place', 'remove', 'skip', 'solution']

export const LINE_PATTERN_MAP = {
  7: 'solution',
  9: 'check',
  10: 'skip',
  11: 'place',
  12: 'place',
  13: 'remove',
}

export const SOLUTION_CODE = [
  { line: 1,  text: "def totalNQueens(n):" },
  { line: 2,  text: "    cols, diag1, diag2 = set(), set(), set()" },
  { line: 3,  text: "    count = 0" },
  { line: 4,  text: "    def backtrack(row):" },
  { line: 5,  text: "        nonlocal count" },
  { line: 6,  text: "        if row == n:" },
  { line: 7,  text: "            count += 1; return" },
  { line: 8,  text: "        for col in range(n):" },
  { line: 9,  text: "            if col in cols or (row-col) in diag1 or (row+col) in diag2:" },
  { line: 10, text: "                continue  # under attack" },
  { line: 11, text: "            cols.add(col); diag1.add(row-col); diag2.add(row+col)" },
  { line: 12, text: "            backtrack(row + 1)" },
  { line: 13, text: "            cols.remove(col); diag1.remove(row-col); diag2.remove(row+col)" },
  { line: 14, text: "    backtrack(0)" },
  { line: 15, text: "    return count" },
];


export function generateSteps(n) {
  if (!Number.isInteger(n) || n < 1 || n > 9) throw new Error("Use an integer n from 1 to 9.");
  const steps = [];
  const treeNodes = [];
  const nodeById = new Map();
  let eventCount = 0;
  const board = Array.from({ length: n }, () => Array(n).fill("."));
  const cols = new Set(), diag1 = new Set(), diag2 = new Set();
  const queens = [];
  const queenText = () => queens.map(([r, c]) => `(${r},${c})`).join(" ") || "none";
  const addNode = (parentId, row, col, decision, pruneReason) => {
    const node = { id: `n${treeNodes.length}`, parentId, depth: row + 1, choice: `row ${row}, col ${col}`, decision, pruneReason, subtitle: `queens: ${queenText()}`, children: [] };
    treeNodes.push(node);
    nodeById.get(parentId)?.children.push(node.id);
    nodeById.set(node.id, node);
    return node;
  };
  const record = frame => {
    eventCount++;
    if (steps.length < 12000 || frame.done) steps.push({ ...frame, treeCount: treeNodes.length, boardRef: board.map(row => [...row]) });
  };
  const root = { id: "root", parentId: null, depth: 0, choice: "start: row 0", decision: null, subtitle: "queens: none", children: [] };
  treeNodes.push(root);
  nodeById.set(root.id, root);

  let count = 0;

  record({
    activeLine: 3,
    row: 0, col: -1, phase: "init", solutions: 0, nodeId: "root",
    message: `Start N-Queens II for n=${n}. Empty board, count=0.`,
  });

  function backtrack(row, parentId) {
    if (row === n) {
      count++;
      record({
        activeLine: 7,
        row, col: -1, phase: "solution", solutions: count, nodeId: parentId,
        message: `✓ Solution #${count} found! Increment count.`,
      });
      return;
    }
    for (let col = 0; col < n; col++) {
      const attacked = cols.has(col) || diag1.has(row - col) || diag2.has(row + col);
      const node = addNode(parentId, row, col, attacked ? "pruned" : "chosen", attacked ? "same column or diagonal" : undefined);
      record({
        activeLine: 9,
        row, col, phase: "check", solutions: count, nodeId: node.id,
        message: `Row ${row}, Col ${col}: check attacks`,
      });
      if (attacked) {
        record({
          activeLine: 10,
          row, col, phase: "skip", solutions: count, nodeId: node.id,
          message: `(${row},${col}) under attack — skip`,
        });
        continue;
      }
      board[row][col] = "Q";
      cols.add(col); diag1.add(row - col); diag2.add(row + col);
      queens.push([row, col]);
      node.subtitle = `queens: ${queenText()}`;
      record({
        activeLine: 11,
        row, col, phase: "place", solutions: count, nodeId: node.id,
        message: `Place Queen at (${row},${col})`,
      });
      backtrack(row + 1, node.id);
      board[row][col] = ".";
      cols.delete(col); diag1.delete(row - col); diag2.delete(row + col);
      queens.pop();
      record({
        activeLine: 13,
        row, col, phase: "remove", solutions: count, nodeId: node.id,
        message: `Backtrack: remove Queen from (${row},${col})`,
      });
    }
  }

  backtrack(0, "root");
  record({
    activeLine: 15,
    row: -1, col: -1, phase: "done", solutions: count, done: true, nodeId: "root",
    message: `Done! Found ${count} solution(s) for ${n}-Queens II.`,
  });
  steps.truncated = eventCount > steps.length;
  steps.treeNodes = treeNodes;
  return steps;
}

// ---- N-Queens II (statement-sourced; see scratch statements/52.md) ----
export function parseInput(text) {
  let n = text
  if (n && typeof n === 'object' && !Array.isArray(n)) n = n.n ?? n.value
  if (typeof n === 'string') {
    const digits = n.trim().replace(/^"(.*)"$/, '$1').trim()
    if (!/^\d+$/.test(digits)) throw new Error('Use an integer board size from 1 to 6 (the visualization caps the size).')
    n = Number(digits)
  }
  if (!Number.isInteger(n) || n < 1 || n > 6) throw new Error('Use an integer board size from 1 to 6 (the visualization caps the size).')
  return n
}

// generateSteps owns the board snapshots and counts. Each frame is mapped to the pseudocode line in `code`.
const PSEUDO_LINE_FOR_LEGACY = { 3: 2, 7: 7, 9: 9, 10: 9, 11: 10, 13: 12, 15: 4 }

export function buildTrace(input) {
  const n = parseInput(input)
  const steps = generateSteps(n)
  const WHY = {
    init: () => `Start with an empty board and no queens placed for n=${n}, so the count is 0.`,
    check: frame => `Row ${frame.row} is tested at column ${frame.col}: the column and both diagonals must be free of queens before a queen can go here.`,
    skip: frame => `(${frame.row},${frame.col}) shares a column or diagonal with an earlier queen, so no queen goes here.`,
    place: frame => `(${frame.row},${frame.col}) is free of attacks, so a queen is placed and row ${frame.row + 1} is searched next.`,
    remove: frame => `Every placement below (${frame.row},${frame.col}) has been explored, so this queen is taken back and the search moves on from column ${frame.col}.`,
    solution: frame => `All ${n} rows hold a queen with no attacks, so solution #${frame.solutions} is counted.`,
    done: frame => `Every column in every row has been tried, so the final count is ${frame.solutions} for n=${n}.`,
  }
  const frames = steps.map(frame => ({
    ...frame,
    why: WHY[frame.phase](frame),
    compare: frame.phase === "solution" ? { left: { label: "row", value: frame.row }, right: { label: "n", value: n }, op: "=", verdict: `Row ${frame.row} equals n=${n}, so a full placement was found.` } : null,
    legacyLine: frame.activeLine,
    activeLine: PSEUDO_LINE_FOR_LEGACY[frame.activeLine],
    message: frame.message,
    explanation: frame.message,
  }))
  return { input: n, result: frames.at(-1).solutions, truncated: steps.truncated, frames, tree: steps.treeNodes }
}

export const code = `count n-queens solutions (n):
  set count to 0
  call place with row 0
  return count

place(row):
  if row equals n then add 1 to count and stop
  for each column col from 0 to n - 1:
    if the square at row and col is safe then
      put a queen there
      call place with row + 1
      take the queen back

square is safe:
  no earlier queen shares the column or a diagonal`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `def total_n_queens(n):
    cols = []
    count = 0

    def safe(row, col):
        for r, c in enumerate(cols):
            if c == col or abs(c - col) == row - r:
                return False
        return True

    def place(row):
        nonlocal count
        if row == n:
            count += 1
            return
        for col in range(n):
            if safe(row, col):
                cols.append(col)
                place(row + 1)
                cols.pop()

    place(0)
    return count
`

// Maps each pseudocode activeLine to the Python line that performs the same action.
export const pythonLineMap = {
  2: 3,
  3: 22,
  4: 23,
  6: 11,
  7: 13,
  8: 16,
  9: 17,
  10: 18,
  11: 19,
  12: 20,
  14: 5,
  15: 7,
}
