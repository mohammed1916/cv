// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def closest_meeting_point(edges, first, second):\n    def walk(start):\n        dist = [-1] * len(edges)\n        cur = start\n        steps = 0\n        while cur != -1 and dist[cur] == -1:\n            dist[cur] = steps\n            cur = edges[cur]\n            steps += 1\n        return dist\n\n    from_first = walk(first)\n    from_second = walk(second)\n    best = -1\n    best_worst = None\n    for node in range(len(edges)):\n        if from_first[node] < 0 or from_second[node] < 0:\n            continue\n        worst = max(from_first[node], from_second[node])\n        if best_worst is None or worst < best_worst:\n            best = node\n            best_worst = worst\n    return best\n";

export const template = {
  category: "General",
  pattern: "General",
  templateName: "find-closest-node-to-given-two-nodes",
  title: "Find Closest Node to Given Two Nodes",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Each node has one outgoing edge, so walking from each start gives its distances; pick the shared node whose farther distance is smallest." }],
};
