// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: task lists per user. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 355, title: "Design Twitter", relation: "similar_to", pattern: "per-user lists updated on each call" },
  { number: 146, title: "LRU Cache", relation: "similar_to", pattern: "keyed state updated on every request" },
];

const CODE = "def run_ops(ops):\n    tasks, next_id, out = {}, 1, []\n    for op in ops:\n        name, user = op[0], op[1]\n        if name == \"add\":\n            tasks.setdefault(user, []).append({\"id\": next_id, \"text\": op[2], \"due\": op[3], \"tags\": op[4], \"done\": False})\n            out.append(next_id)\n            next_id += 1\n        elif name == \"complete\":\n            for t in tasks.get(user, []):\n                if t[\"id\"] == op[2]:\n                    t[\"done\"] = True\n            out.append(None)\n        else:\n            pending = [t for t in tasks.get(user, []) if not t[\"done\"]]\n            if name == \"tag\":\n                pending = [t for t in pending if op[2] in t[\"tags\"]]\n            pending.sort(key=lambda t: (t[\"due\"], t[\"id\"]))\n            out.append([t[\"text\"] for t in pending])\n    return out\n";

export const template = {
  category: "Design",
  pattern: "Task lists per user",
  templateName: "task-lists-per-user",
  title: "Design a Todo List",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Tasks per user", text: "Each user keeps a list of tasks with due dates." },
    { name: "Due today", text: "A query returns tasks due by the given date." },
    { name: "Completion", text: "Completing a task removes it from the list." },
  ],
  patterns: [
    { name: "Keep lists sorted", text: "Sort by due date when a task is added." },
    { name: "Filter on read", text: "A read only scans tasks due by the date." },
  ],
};
