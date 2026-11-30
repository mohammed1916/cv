export const CODE = [
  "def solve(board):",
  "    if not board or not board[0]: return",
  "    R, C = len(board), len(board[0])",
  "    def dfs(r, c):",
  "        if r < 0 or r >= R or c < 0 or c >= C or board[r][c] != 'O':",
  "            return",
  "        board[r][c] = 'E'  # Escape/Safe",
  "        dfs(r+1, c); dfs(r-1, c); dfs(r, c+1); dfs(r, c-1)",
  "    for r in range(R):",
  "        dfs(r, 0); dfs(r, C-1)",
  "    for c in range(C):",
  "        dfs(0, c); dfs(R-1, c)",
  "    for r in range(R):",
  "        for c in range(C):",
  "            if board[r][c] == 'O': board[r][c] = 'X'",
  "            elif board[r][c] == 'E': board[r][c] = 'O'",
];

export function parseBoardInput(input) {
  if (input === null || input === undefined) {
    throw new Error("Input cannot be empty");
  }

  let parsed = input;
  if (typeof input === "string") {
    const trimmed = input.trim();
    if (!trimmed) {
      throw new Error("Input cannot be empty");
    }
    try {
      parsed = JSON.parse(trimmed);
    } catch {
      try {
        const normalized = trimmed.replace(/'/g, '"');
        parsed = JSON.parse(normalized);
      } catch {
        throw new Error("Invalid JSON format for board: must be a 2D array of 'X' and 'O'");
      }
    }
  }

  if (!Array.isArray(parsed)) {
    throw new Error("Board must be a 2D array");
  }

  if (parsed.length === 0) {
    return [];
  }

  if (parsed.length > 20) {
    throw new Error("Board row count exceeds 20 (max 20x20)");
  }

  const R = parsed.length;
  const C = parsed[0]?.length;

  for (let r = 0; r < R; r++) {
    const row = parsed[r];
    if (!Array.isArray(row)) {
      throw new Error(`Row ${r} must be an array`);
    }
    if (row.length !== C) {
      throw new Error(`Board must be rectangular: row ${r} has length ${row.length}, expected ${C}`);
    }
    if (row.length > 20) {
      throw new Error("Board column count exceeds 20 (max 20x20)");
    }
    for (let c = 0; c < row.length; c++) {
      const cell = row[c];
      if (typeof cell !== "string") {
        throw new Error(`Invalid cell at (${r}, ${c}): must be string 'X' or 'O'`);
      }
      const val = cell.trim().toUpperCase();
      if (val !== "X" && val !== "O") {
        throw new Error(`Invalid cell '${cell}' at (${r}, ${c}): must be 'X' or 'O'`);
      }
    }
  }

  return parsed.map((row) => row.map((cell) => cell.trim().toUpperCase()));
}

export function buildSurroundedStory(input) {
  const board = parseBoardInput(input);
  const initialBoard = board.map((row) => [...row]);
  const R = board.length;
  const C = R > 0 ? board[0].length : 0;

  if (R === 0 || C === 0) {
    return {
      initialBoard,
      finalBoard: [],
      rows: 0,
      cols: 0,
      stats: {
        totalCells: 0,
        initialOCount: 0,
        escapedCount: 0,
        capturedCount: 0,
      },
      frames: [
        {
          activeLine: 2,
          phase: "done",
          action: "done",
          why: "There are no cells to check, so nothing is captured.",
          currentCell: null,
          recentCell: null,
          activeNeighbors: [],
          board: [],
          escapedCells: [],
          capturedCells: [],
          restoredCells: [],
          message: "Empty board: nothing to solve.",
          explanation: "The board has no cells, so solve returns immediately.",
          stats: { totalCells: 0, initialOCount: 0, escapedCount: 0, capturedCount: 0 },
        },
      ],
    };
  }

  let initialOCount = 0;
  for (let r = 0; r < R; r++) {
    for (let c = 0; c < C; c++) {
      if (board[r][c] === "O") initialOCount++;
    }
  }

  const escapedCells = [];
  const capturedCells = [];
  const restoredCells = [];
  const frames = [];

  const addFrame = ({
    activeLine,
    phase,
    action,
    currentCell = null,
    recentCell = null,
    activeNeighbors = [],
    why,
    message,
    explanation,
    compare = null,
  }) => {
    frames.push({
      activeLine,
      phase,
      action,
      why,
      compare,
      currentCell,
      recentCell,
      activeNeighbors,
      board: board.map((row) => [...row]),
      escapedCells: escapedCells.map(([r, c]) => [r, c]),
      capturedCells: capturedCells.map(([r, c]) => [r, c]),
      restoredCells: restoredCells.map(([r, c]) => [r, c]),
      message,
      explanation,
      stats: {
        totalCells: R * C,
        initialOCount,
        escapedCount: escapedCells.length,
        capturedCount: capturedCells.length,
        restoredCount: restoredCells.length,
      },
    });
  };

  // Frame 1: Solve start
  addFrame({
    activeLine: 1,
    phase: "init",
    action: "init",
    why: `We flood in from the border and repeat until no border-connected O is left to visit. The board is ${R} by ${C} with ${initialOCount} O cells, so the search starts there.`, message: `Initialized solve(board) on a ${R}×${C} matrix with ${initialOCount} 'O' cells.`,
    explanation: "Any region of 'O's completely enclosed by 'X' will be captured. Any 'O' connected to a boundary border can escape.",
  });

  // Frame 2: Dimensions set
  addFrame({
    activeLine: 3,
    phase: "init",
    action: "init",
    why: `With R = ${R} and C = ${C}, the four border lines are the only starting points.`, message: `Matrix dimensions established: R = ${R}, C = ${C}.`,
    explanation: "Phase 1: Scan all 4 borders (top, bottom, left, right). Any border 'O' triggers DFS to flood-fill and mark safe connected cells as 'E' (Escape).",
  });

  // DFS function
  const dfs = (r, c) => {
    if (r < 0 || r >= R || c < 0 || c >= C || board[r][c] !== "O") {
      return;
    }

    board[r][c] = "E";
    escapedCells.push([r, c]);

    addFrame({
      activeLine: 7,
      phase: "border-scan",
      action: "dfs-visit",
      currentCell: [r, c],
      recentCell: [r, c],
      why: `(${r}, ${c}) is an O reached from the border, so no surrounding X can trap it.`, message: `Border connection at (${r}, ${c}): marked as 'E' (Safe Escape).`,
      explanation: `Cell (${r}, ${c}) is connected to the boundary. It cannot be surrounded, so it is temporarily marked 'E' (safe).`,
    });

    const directions = [
      [r + 1, c],
      [r - 1, c],
      [r, c + 1],
      [r, c - 1],
    ];

    const validONeighbors = directions.filter(
      ([nr, nc]) => nr >= 0 && nr < R && nc >= 0 && nc < C && board[nr][nc] === "O"
    );

    if (validONeighbors.length > 0) {
      addFrame({
        activeLine: 8,
        phase: "border-scan",
        action: "dfs-neighbor",
        currentCell: [r, c],
        activeNeighbors: validONeighbors,
        why: `(${r}, ${c}) has ${validONeighbors.length} unmarked O neighbour${validONeighbors.length === 1 ? '' : 's'} to explore next.`, message: `DFS flood-fill expanding from (${r}, ${c}) to connected 'O' neighbor(s).`,
        explanation: `Flood-fill wave propagates to adjacent unvisited 'O' cells: ${validONeighbors.map(([nr, nc]) => `(${nr}, ${nc})`).join(", ")}.`,
      });
    }

    for (const [nr, nc] of directions) {
      dfs(nr, nc);
    }
  };

  // Phase 1: Scan vertical borders (cols 0 and C - 1)
  addFrame({
    activeLine: 9,
    phase: "border-scan",
    action: "scan-vertical",
    why: `Columns 0 and ${C - 1} hold the side border cells, so each O there is a starting point.`, message: `Scanning vertical borders: Column 0 (left) and Column ${C - 1} (right).`,
    explanation: "Iterating through all rows to find any 'O' situated on the left or right edges of the board.",
  });

  for (let r = 0; r < R; r++) {
    if (board[r][0] === "O") {
      addFrame({
        activeLine: 10,
        phase: "border-scan",
        action: "border-start",
        compare: { left: { label: "Cell value", value: "O" }, right: { label: "Searched value", value: "O" }, op: "==", verdict: "It is an O on the border, so flood from it." },
                currentCell: [r, 0],
        why: `The O at (${r}, 0) is on the left edge, so it is connected to the border.`, message: `Found border 'O' at left edge (${r}, 0). Initiating DFS flood-fill.`,
        explanation: `Starting DFS from left border cell (${r}, 0).`,
      });
      dfs(r, 0);
    }
    if (C - 1 > 0 && board[r][C - 1] === "O") {
      addFrame({
        activeLine: 10,
        phase: "border-scan",
        action: "border-start",
        compare: { left: { label: "Cell value", value: "O" }, right: { label: "Searched value", value: "O" }, op: "==", verdict: "It is an O on the border, so flood from it." },
                currentCell: [r, C - 1],
        why: `The O at (${r}, ${C - 1}) is on the right edge, so it is connected to the border.`, message: `Found border 'O' at right edge (${r}, ${C - 1}). Initiating DFS flood-fill.`,
        explanation: `Starting DFS from right border cell (${r}, ${C - 1}).`,
      });
      dfs(r, C - 1);
    }
  }

  // Phase 1: Scan horizontal borders (rows 0 and R - 1)
  addFrame({
    activeLine: 11,
    phase: "border-scan",
    action: "scan-horizontal",
    why: `Rows 0 and ${R - 1} hold the top and bottom border cells, so each O there is a starting point.`, message: `Scanning horizontal borders: Row 0 (top) and Row ${R - 1} (bottom).`,
    explanation: "Iterating through all columns to find any 'O' situated on the top or bottom edges of the board.",
  });

  for (let c = 0; c < C; c++) {
    if (board[0][c] === "O") {
      addFrame({
        activeLine: 12,
        phase: "border-scan",
        action: "border-start",
        compare: { left: { label: "Cell value", value: "O" }, right: { label: "Searched value", value: "O" }, op: "==", verdict: "It is an O on the border, so flood from it." },
                currentCell: [0, c],
        why: `The O at (0, ${c}) is on the top edge, so it is connected to the border.`, message: `Found border 'O' at top edge (0, ${c}). Initiating DFS flood-fill.`,
        explanation: `Starting DFS from top border cell (0, ${c}).`,
      });
      dfs(0, c);
    }
    if (R - 1 > 0 && board[R - 1][c] === "O") {
      addFrame({
        activeLine: 12,
        phase: "border-scan",
        action: "border-start",
        compare: { left: { label: "Cell value", value: "O" }, right: { label: "Searched value", value: "O" }, op: "==", verdict: "It is an O on the border, so flood from it." },
                currentCell: [R - 1, c],
        why: `The O at (${R - 1}, ${c}) is on the bottom edge, so it is connected to the border.`, message: `Found border 'O' at bottom edge (${R - 1}, ${c}). Initiating DFS flood-fill.`,
        explanation: `Starting DFS from bottom border cell (${R - 1}, ${c}).`,
      });
      dfs(R - 1, c);
    }
  }

  // Phase 2: Sweep entire board
  addFrame({
    activeLine: 13,
    phase: "sweep",
    action: "sweep-start",
    currentCell: null,
    why: `${board.flat().filter(v => v === 'O').length} O cells remain unmarked, so they are enclosed; E cells go back to O.`, message: `Phase 2: Sweeping entire ${R}×${C} board to capture surrounded 'O' and restore safe 'E'.`,
    explanation: "Any cell still labeled 'O' was never reached from any border, meaning it is surrounded by 'X'. We capture it to 'X'. Any cell labeled 'E' is restored to 'O'.",
  });

  for (let r = 0; r < R; r++) {
    for (let c = 0; c < C; c++) {
      if (board[r][c] === "O") {
        board[r][c] = "X";
        capturedCells.push([r, c]);
        addFrame({
          activeLine: 15,
          phase: "sweep",
          action: "sweep-capture",
          compare: { left: { label: "Marked safe", value: "no" }, right: { label: "Safe needed", value: "yes" }, op: "!=", verdict: "Not reached from the border, so it is enclosed and flips to X." },
          currentCell: [r, c],
          recentCell: [r, c],
          why: `(${r}, ${c}) was never reached from the border, so it is enclosed and becomes X.`, message: `Captured surrounded 'O' at (${r}, ${c}): flipped to 'X'.`,
          explanation: `Cell (${r}, ${c}) has no escape path to the border and is completely encircled by 'X'. It is captured and turned into 'X'.`,
        });
      } else if (board[r][c] === "E") {
        board[r][c] = "O";
        restoredCells.push([r, c]);
        addFrame({
          activeLine: 16,
          phase: "sweep",
          action: "sweep-restore",
          compare: { left: { label: "Cell value", value: "E" }, right: { label: "Safe mark", value: "E" }, op: "==", verdict: "It was marked safe, so it returns to O." },
          currentCell: [r, c],
          recentCell: [r, c],
          why: `(${r}, ${c}) was marked E during the border fill, so it returns to O.`, message: `Restored safe cell at (${r}, ${c}): 'E' -> 'O'.`,
          explanation: `Cell (${r}, ${c}) escaped capture via a border path. Its safe status is finalized by restoring it to 'O'.`,
        });
      }
    }
  }

  const finalBoard = board.map((row) => [...row]);

  addFrame({
    activeLine: 1,
    phase: "done",
    action: "done",
    currentCell: null,
    why: `The sweep loop stops here because every cell has been checked: ${capturedCells.length} enclosed O cell(s) became X and ${escapedCells.length} border-connected cell(s) stayed O.`, message: `Algorithm finished: ${capturedCells.length} surrounded 'O' captured, ${escapedCells.length} safe 'O' preserved.`,
    explanation: `All surrounded regions of 'O' have been flipped to 'X'. All border-connected regions have been preserved as 'O'.`,
  });

  return {
    initialBoard,
    finalBoard,
    rows: R,
    cols: C,
    stats: {
      totalCells: R * C,
      initialOCount,
      capturedCount: capturedCells.length,
      escapedCount: escapedCells.length,
    },
    frames,
  };
}

const MAX_SIDE = 20
const withMessages = frames => frames.map(frame => ({ ...frame, message: frame.message ?? frame.explanation ?? "" }))

// Board rows of "X" and "O" cells, e.g. {"board": [["X","X"],["X","O"]]}.
export function parseInput(text) {
  let data = text
  if (typeof text === "string") {
    try { data = JSON.parse(text.trim()) } catch { throw new Error('Input must be JSON, e.g. {"board": [["X","O"],["X","X"]]}.') }
  }
  if (!data || typeof data !== "object" || !Array.isArray(data.board)) throw new Error('Input must be an object with a "board" array.')
  const board = data.board
  if (board.length < 1 || board.length > MAX_SIDE) throw new Error(`Use between 1 and ${MAX_SIDE} rows for this trace.`)
  if (!Array.isArray(board[0]) || board[0].length < 1 || board[0].length > MAX_SIDE) throw new Error(`Use between 1 and ${MAX_SIDE} columns for this trace.`)
  for (const row of board) {
    if (!Array.isArray(row) || row.length !== board[0].length) throw new Error("Every row must have the same number of cells.")
    for (const cell of row) if (cell !== "X" && cell !== "O") throw new Error('Cells must be "X" or "O".')
  }
  return { board }
}

// The scene's story builder runs unchanged; its frames carry phase, activeLine and message.
export function buildTrace(input) {
  const story = buildSurroundedStory(JSON.stringify(input.board))
  return { ...story, input, result: story.finalBoard, frames: withMessages(story.frames) }
}

export const code = CODE.map((text, index) => ({ line: index + 1, text }))

export const python = `def solve(board):
    rows = len(board)
    cols = len(board[0])
    safe = set()
    stack = []
    for r in range(rows):
        for c in range(cols):
            on_edge = r in (0, rows - 1) or c in (0, cols - 1)
            if on_edge and board[r][c] == "O" and (r, c) not in safe:
                safe.add((r, c))
                stack.append((r, c))
    while stack:
        r, c = stack.pop()
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and board[nr][nc] == "O" and (nr, nc) not in safe:
                safe.add((nr, nc))
                stack.append((nr, nc))
    for r in range(rows):
        for c in range(cols):
            if board[r][c] == "O" and (r, c) not in safe:
                board[r][c] = "X"
    return board
`

// Python playback: pseudocode activeLine -> Python line doing the same step.
export const pythonLineMap = { 1: 1, 3: 2, 7: 10, 8: 14, 9: 9, 10: 10, 11: 9, 12: 10, 13: 19, 15: 21, 16: 21 }
