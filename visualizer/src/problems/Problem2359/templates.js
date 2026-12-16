// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = "def closest_meeting_point(edges, first, second):\n    def walk(start):\n        dist = [-1] * len(edges)\n        cur = start\n        steps = 0\n        while cur != -1 and dist[cur] == -1:\n            dist[cur] = steps\n            cur = edges[cur]\n            steps += 1\n        return dist\n\n    from_first = walk(first)\n    from_second = walk(second)\n    best = -1\n    best_worst = None\n    for node in range(len(edges)):\n        if from_first[node] < 0 or from_second[node] < 0:\n            continue\n        worst = max(from_first[node], from_second[node])\n        if best_worst is None or worst < best_worst:\n            best = node\n            best_worst = worst\n    return best\n";

export const template = {
  category: "General",
  pattern: "General",
  templateName: "find-closest-node-to-given-two-nodes",
  title: "Find Closest Node to Given Two Nodes",
  similarProblems: [
    { number: 802, title: "Find Eventual Safe States", relation: "similar_to", pattern: "follow outgoing edges in a graph where each node has one" },
    { number: 2127, title: "Maximum Employees to Be Invited to a Meeting", relation: "similar_to", pattern: "functional graph with a single outgoing edge per node" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Tie break", text: "Break ties on the smaller index when two meeting nodes have the same larger distance." },
    { name: "Unreachable", text: "If a node cannot be reached from one start, the answer is minus one." },
  ],
  patterns: [
    { name: "Walk each start", text: "Follow outgoing edges from each start and record the distance, stopping when a node is seen again." },
    { name: "Min of max", text: "Among nodes reached by both, pick the one with the smallest larger distance." },
  ],
};
