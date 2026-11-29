export const CODE = [
  "def cloneGraph(node):",
  "    if not node: return None",
  "    clones = {}",
  "    queue = deque([node])",
  "    clones[node.val] = Node(node.val)",
  "    while queue:",
  "        curr = queue.popleft()",
  "        for neighbor in curr.neighbors:",
  "            if neighbor.val not in clones:",
  "                clones[neighbor.val] = Node(neighbor.val)",
  "                queue.append(neighbor)",
  "            clones[curr.val].neighbors.append(clones[neighbor.val])",
  "    return clones[node.val]",
];

/**
 * Deterministic simulated heap address generator.
 * Gives original nodes a distinct 0x1... address and clones a 0x7... address.
 */
export function getOriginalAddress(val) {
  return "0x" + (0x1000 + val * 0x19).toString(16).toUpperCase();
}

export function getCloneAddress(val) {
  return "0x" + (0x7000 + val * 0x3b).toString(16).toUpperCase();
}

/**
 * Parses and strictly validates a 1-indexed adjacency list input.
 * Supports string JSON/Python syntax or raw arrays.
 * Validates:
 * - 1-indexed node numbers (1..N)
 * - Array of arrays
 * - Max 20 nodes
 * - No negative values, non-integers, self-loops, or duplicate neighbors
 * - Reciprocity (undirected graph property: u in adj[v] <=> v in adj[u])
 */
export function parseAdjListInput(input) {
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
        throw new Error("Invalid JSON format for adjacency list");
      }
    }
  }

  if (!Array.isArray(parsed)) {
    throw new Error("Adjacency list must be an array of arrays");
  }

  // Empty graph
  if (parsed.length === 0) {
    return [];
  }

  if (parsed.length > 20) {
    throw new Error("Graph node count exceeds 20 (max 20 nodes allowed)");
  }

  const N = parsed.length;

  for (let i = 0; i < N; i++) {
    const u = i + 1;
    const neighbors = parsed[i];
    if (!Array.isArray(neighbors)) {
      throw new Error(`Node ${u} neighbors must be an array`);
    }

    const seenNeighbors = new Set();
    for (const v of neighbors) {
      if (typeof v !== "number" || !Number.isInteger(v)) {
        throw new Error(`Neighbor values must be integers (node ${u})`);
      }
      if (v < 1 || v > N) {
        throw new Error(`Neighbor ${v} of node ${u} is out of bounds (must be 1..${N})`);
      }
      if (v === u) {
        throw new Error(`Node ${u} contains a self-loop`);
      }
      if (seenNeighbors.has(v)) {
        throw new Error(`Node ${u} contains duplicate neighbor entry ${v}`);
      }
      seenNeighbors.add(v);
    }
  }

  // Reciprocity check: undirected graph requires u in neighbors(v) iff v in neighbors(u)
  for (let u = 1; u <= N; u++) {
    const neighbors = parsed[u - 1];
    for (const v of neighbors) {
      if (!parsed[v - 1].includes(u)) {
        throw new Error(
          `Graph is not undirected: edge ${u}-${v} is missing reciprocal edge ${v}-${u}`
        );
      }
    }
  }

  return parsed.map((row) => [...row]);
}

/**
 * Builds the visual story for Clone Graph (Problem 133).
 * Returns { originalGraph, clonedGraph, frames }.
 */
export function buildCloneGraphStory(input) {
  const adjList = parseAdjListInput(input);
  const numNodes = adjList.length;

  // Build originalGraph metadata
  const origNodes = [];
  const origAdj = {};
  const origEdges = [];
  const edgeSeen = new Set();

  for (let u = 1; u <= numNodes; u++) {
    origNodes.push({
      id: u,
      val: u,
      label: `Node ${u}`,
      address: getOriginalAddress(u),
    });
    origAdj[u] = [...adjList[u - 1]];

    for (const v of adjList[u - 1]) {
      const key = `${Math.min(u, v)}-${Math.max(u, v)}`;
      if (!edgeSeen.has(key)) {
        edgeSeen.add(key);
        origEdges.push({ u: Math.min(u, v), v: Math.max(u, v), key });
      }
    }
  }

  const originalGraph = {
    numNodes,
    nodes: origNodes,
    edges: origEdges,
    adj: origAdj,
  };

  // Build clonedGraph target metadata
  const cloneNodes = origNodes.map((n) => ({
    id: n.id,
    val: n.val,
    label: `Node ${n.val}'`,
    address: getCloneAddress(n.val),
  }));

  const clonedGraph = {
    numNodes,
    nodes: cloneNodes,
    edges: origEdges.map((e) => ({ ...e })),
    adj: { ...origAdj },
  };

  const frames = [];

  // One sentence per step type: why the step happens.
  const WHY = {
    "start": "We begin at the root, because cloning walks outward from it.",
    "check-null": "An empty input has no root, so we check for one first.",
    "init-map": "A map from original to copy lets us reuse each copy instead of making it twice.",
    "init-queue": "The queue holds nodes waiting for their neighbours to be checked, so the walk is breadth first.",
    "clone-start": "The root needs a copy before any edge can point to it.",
    "check-queue": "We keep going while some node is still waiting in the queue.",
    "pop": "Take the oldest waiting node so its neighbours can be processed.",
    "scan-neighbors": "A node with no neighbours adds no edges, so there is nothing more to copy here.",
    "next-neighbor": "Each neighbour must be linked into the copy of the current node.",
    "check-neighbor": "We check for an existing copy so no node is copied twice.",
    "clone-node": "This neighbour has no copy yet, so we make one and record it.",
    "enqueue": "The new copy's own neighbours still need exploring, so it joins the queue.",
    "clone-edge": "The copy of the current node must point to the copy of this neighbour.",
    "queue-empty": "Every reachable node has been visited, so the copy is complete.",
    "done": "The root copy is the entry point to the whole new graph.",
  };

  // Helper to snapshot a frame immutably
  function addFrame({
    activeLine,
    phase,
    explanation,
    message,
    queue,
    clones,
    curr = null,
    neighbor = null,
    activeOriginalNode = null,
    activeCloneNode = null,
    activeEdge = null,
    highlightCloneEdge = null,
    compare = null,
    result = undefined,
  }) {
    const clonesSnapshot = {};
    for (const [k, obj] of Object.entries(clones)) {
      clonesSnapshot[k] = {
        val: obj.val,
        address: obj.address,
        neighbors: [...obj.neighbors],
      };
    }

    const clonedUndirectedKeys = new Set();
    const clonedEdgesList = [];
    for (const [uStr, obj] of Object.entries(clonesSnapshot)) {
      const u = Number(uStr);
      for (const v of obj.neighbors) {
        clonedEdgesList.push({ from: u, to: v });
        clonedUndirectedKeys.add(`${Math.min(u, v)}-${Math.max(u, v)}`);
      }
    }

    frames.push({
      activeLine,
      phase,
      why: WHY[phase] ?? null,
      ...(compare ? { compare } : {}),
      explanation,
      message: message || explanation,
      queue: [...queue],
      clones: clonesSnapshot,
      curr,
      neighbor,
      activeOriginalNode,
      activeCloneNode,
      activeEdge: activeEdge ? { ...activeEdge } : null,
      highlightCloneEdge: highlightCloneEdge ? { ...highlightCloneEdge } : null,
      clonedEdges: clonedEdgesList,
      clonedUndirectedKeys: Array.from(clonedUndirectedKeys),
      result,
    });
  }

  // Edge case: Empty graph
  if (numNodes === 0) {
    addFrame({
      activeLine: 1,
      phase: "start",
      explanation: "cloneGraph(node) called with node = None (empty graph).",
      message: "Call cloneGraph with no node, which means an empty graph.",
      queue: [],
      clones: {},
    });

    addFrame({
      activeLine: 2,
      phase: "check-null",
      explanation: "Input node is None, so return None immediately.",
      message: "There is no node, so return None straight away.",
      queue: [],
      clones: {},
      result: null,
    });

    addFrame({
      activeLine: 2,
      phase: "done",
      explanation: "Empty graph handled: returned None.",
      message: "The function returns None for the empty graph.",
      queue: [],
      clones: {},
      result: null,
    });

    return { originalGraph, clonedGraph, frames };
  }

  // Standard BFS cloning traversal
  let queue = [];
  const clones = {};

  // Frame 1: line 1 def cloneGraph(node)
  addFrame({
    activeLine: 1,
    phase: "start",
    explanation: `Call cloneGraph(node) starting at root Node(1) located at ${getOriginalAddress(1)}.`,
    message: "Call cloneGraph with the root, node 1.",
    queue,
    clones,
    activeOriginalNode: 1,
  });

  // Frame 2: line 2 if not node: return None
  addFrame({
    activeLine: 2,
    phase: "check-null",
    explanation: "Node(1) exists (is not None). Continue initialization.",
    message: "The node exists, so keep going.",
    queue,
    clones,
    activeOriginalNode: 1,
  });

  // Frame 3: line 3 clones = {}
  addFrame({
    activeLine: 3,
    phase: "init-map",
    explanation: "Initialize empty hash map clones = {} to store original-to-clone node mappings.",
    message: "Create an empty map called clones to pair each original node with its copy.",
    queue,
    clones,
  });

  // Frame 4: line 4 queue = deque([node])
  queue.push(1);
  addFrame({
    activeLine: 4,
    phase: "init-queue",
    explanation: "Initialize BFS queue with starting node: queue = deque([Node(1)]).",
    message: "Put node 1 in the queue so it is visited first.",
    queue,
    clones,
    activeOriginalNode: 1,
  });

  // Frame 5: line 5 clones[node.val] = Node(node.val)
  clones[1] = { val: 1, address: getCloneAddress(1), neighbors: [] };
  addFrame({
    activeLine: 5,
    phase: "clone-start",
    explanation: `Instantiate clone Node(1)' at ${getCloneAddress(1)} and register in clones[1].`,
    message: "Make the copy of node 1 and record it in clones.",
    queue,
    clones,
    activeOriginalNode: 1,
    activeCloneNode: 1,
  });

  // BFS loop
  while (queue.length > 0) {
    // Line 6: while queue:
    addFrame({
      activeLine: 6,
      phase: "check-queue",
      explanation: `Queue has ${queue.length} node(s): [${queue.map((v) => `Node(${v})`).join(", ")}]. Continue BFS loop.`,
      message: `While the queue is not empty: ${queue.length} node${queue.length > 1 ? "s are" : " is"} waiting.`,
      queue,
      clones,
    });

    // Line 7: curr = queue.popleft()
    const curr = queue.shift();
    addFrame({
      activeLine: 7,
      phase: "pop",
      explanation: `Dequeued curr = Node(${curr}) at ${getOriginalAddress(curr)} from queue to process neighbors.`,
      message: `Take node ${curr} off the front of the queue.`,
      queue,
      clones,
      curr,
      activeOriginalNode: curr,
      activeCloneNode: curr,
    });

    const neighbors = adjList[curr - 1];
    if (neighbors.length === 0) {
      addFrame({
        activeLine: 8,
        phase: "scan-neighbors",
        explanation: `Node(${curr}) has no neighbors. Loop finishes for this node.`,
        message: `Node ${curr} has no neighbours, so there is nothing to copy from it.`,
        queue,
        clones,
        curr,
        activeOriginalNode: curr,
        activeCloneNode: curr,
      });
    }

    for (const nbr of neighbors) {
      // Line 8: for neighbor in curr.neighbors:
      addFrame({
        activeLine: 8,
        phase: "next-neighbor",
        explanation: `Inspecting neighbor Node(${nbr}) of curr Node(${curr}).`,
        message: `Look at neighbour ${nbr} of node ${curr}.`,
        queue,
        clones,
        curr,
        neighbor: nbr,
        activeOriginalNode: curr,
        activeEdge: { from: curr, to: nbr },
      });

      // Line 9: if neighbor.val not in clones:
      const notInClones = !(nbr in clones);
      addFrame({
        activeLine: 9,
        phase: "check-neighbor",
        compare: {
          left: { label: `Copy of Node ${nbr} exists?`, value: notInClones ? "no" : "yes" },
          right: { label: "Needed to make a new copy", value: "no" },
          op: "=",
          verdict: notInClones ? "No copy yet, so make one." : "Copy exists, so reuse it.",
        },
        explanation: notInClones
          ? `Neighbor Node(${nbr}) is not in clones map yet. Needs instantiation.`
          : `Neighbor Node(${nbr}) is already in clones map (clones[${nbr}] exists).`,
        message: notInClones
          ? `Node ${nbr} has no copy yet, so make one and queue it.`
          : `Node ${nbr} already has a copy, so link to that copy.`,
        queue,
        clones,
        curr,
        neighbor: nbr,
        activeOriginalNode: nbr,
        activeEdge: { from: curr, to: nbr },
      });

      if (notInClones) {
        // Line 10: clones[neighbor.val] = Node(neighbor.val)
        clones[nbr] = { val: nbr, address: getCloneAddress(nbr), neighbors: [] };
        addFrame({
          activeLine: 10,
          phase: "clone-node",
          explanation: `Instantiate new clone Node(${nbr})' at ${getCloneAddress(nbr)} and register in clones[${nbr}].`,
          message: `Make the copy of node ${nbr} and record it in clones.`,
          queue,
          clones,
          curr,
          neighbor: nbr,
          activeOriginalNode: nbr,
          activeCloneNode: nbr,
          activeEdge: { from: curr, to: nbr },
        });

        // Line 11: queue.append(neighbor)
        queue.push(nbr);
        addFrame({
          activeLine: 11,
          phase: "enqueue",
          explanation: `Enqueue original Node(${nbr}) into queue for later exploration.`,
          message: `Add node ${nbr} to the back of the queue to visit later.`,
          queue,
          clones,
          curr,
          neighbor: nbr,
          activeOriginalNode: nbr,
          activeEdge: { from: curr, to: nbr },
        });
      }

      // Line 12: clones[curr.val].neighbors.append(clones[neighbor.val])
      clones[curr].neighbors.push(nbr);
      addFrame({
        activeLine: 12,
        phase: "clone-edge",
        explanation: `Connect cloned edge: append clone Node(${nbr})' to clones[${curr}].neighbors.`,
        message: `Link the copy of node ${curr} to the copy of node ${nbr}.`,
        queue,
        clones,
        curr,
        neighbor: nbr,
        activeCloneNode: curr,
        activeEdge: { from: curr, to: nbr },
        highlightCloneEdge: { from: curr, to: nbr },
      });
    }
  }

  // Queue is now empty
  addFrame({
    activeLine: 6,
    phase: "queue-empty",
    explanation: "BFS queue is now empty. All reachable nodes and edges have been cloned.",
    message: "The queue is empty, so every reachable node has been copied.",
    queue: [],
    clones,
  });

  // Line 13: return clones[node.val]
  addFrame({
    activeLine: 13,
    phase: "done",
    explanation: `Cloning successful! Return cloned root Node(1)' at ${getCloneAddress(1)}. Deep copy complete.`,
    message: "Return the copy of node 1, which is the root of the new graph.",
    queue: [],
    clones,
    activeCloneNode: 1,
    result: clones[1],
  });

  return { originalGraph, clonedGraph, frames };
}

const withMessages = frames => frames.map(frame => ({ ...frame, message: frame.message ?? frame.explanation ?? "" }))

// Adjacency list over labels 1..n, e.g. {"adj_list": [[2,4],[1,3],[2,4],[1,3]]}.
export function parseInput(text) {
  let data = text
  if (typeof text === "string") {
    try { data = JSON.parse(text.trim()) } catch { throw new Error('Input must be JSON, e.g. {"adj_list": [[2,4],[1,3],[2,4],[1,3]]}.') }
  }
  if (!data || typeof data !== "object" || !Array.isArray(data.adj_list)) throw new Error('Input must be an object with an "adj_list" array.')
  const adj = data.adj_list
  const n = adj.length
  if (n > 100) throw new Error("Use at most 100 nodes for this trace.")
  adj.forEach((list, i) => {
    if (!Array.isArray(list)) throw new Error("Each adj_list entry must be an array of neighbour labels.")
    if (new Set(list).size !== list.length) throw new Error("Repeated edges are not allowed.")
    for (const v of list) {
      if (!Number.isInteger(v) || v < 1 || v > n) throw new Error(`Neighbours must be node labels from 1 to ${n}.`)
      if (v === i + 1) throw new Error("Self-loops are not allowed.")
      if (!adj[v - 1].includes(i + 1)) throw new Error("The adjacency must be symmetric: if a lists b, b must list a.")
    }
  })
  if (n > 0) {
    const seen = new Set([1]), queue = [1]
    for (let q = 0; q < queue.length; q++) for (const v of adj[queue[q] - 1]) if (!seen.has(v)) { seen.add(v); queue.push(v) }
    if (seen.size !== n) throw new Error("The graph must be connected.")
  }
  return { adj_list: adj }
}

// The scene's story builder runs unchanged; the result is the clone's adjacency list.
export function buildTrace(input) {
  const story = buildCloneGraphStory(JSON.stringify(input.adj_list))
  const neighbours = Array.from({ length: story.clonedGraph.numNodes }, () => [])
  for (const { u, v } of story.clonedGraph.edges) { neighbours[u - 1].push(v); neighbours[v - 1].push(u) }
  const result = neighbours.map(list => list.sort((a, b) => a - b))
  return { ...story, input, result, frames: withMessages(story.frames) }
}

export const code = CODE.map((text, index) => ({ line: index + 1, text }))

export const python = `def clone_graph(adj_list):
    if len(adj_list) == 0:
        return []
    copies = {}

    def clone(v):
        if v in copies:
            return copies[v]
        copy = {"val": v, "neighbors": []}
        copies[v] = copy
        for w in adj_list[v - 1]:
            copy["neighbors"].append(clone(w))
        return copy

    clone(1)
    return [[nb["val"] for nb in copies[v]["neighbors"]] for v in range(1, len(adj_list) + 1)]
`

// Python playback: pseudocode activeLine -> Python line doing the same step.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 15, 5: 10, 6: 11, 7: 12, 8: 11, 9: 7, 10: 9, 11: 12, 12: 12, 13: 16 }
