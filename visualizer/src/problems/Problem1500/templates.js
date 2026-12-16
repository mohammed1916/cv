// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: smallest free id with holder sets. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1845, title: "Seat Reservation Manager", relation: "similar_to", pattern: "reserve the smallest free number and release it later" },
  { number: 355, title: "Design Twitter", relation: "similar_to", pattern: "per-user sets that update on each operation" },
  { number: 146, title: "LRU Cache", relation: "similar_to", pattern: "keyed state updated on every request" },
];

const CODE = "def share(ops):\n    owners = {}\n    answers = []\n    for op in ops:\n        if op[0] == \"join\":\n            uid = 1\n            while uid in owners:\n                uid += 1\n            owners[uid] = set(op[1])\n            answers.append(uid)\n        elif op[0] == \"leave\":\n            owners.pop(op[1], None)\n            answers.append(None)\n        else:\n            _, uid, chunk = op\n            holders = sorted(u for u, chunks in owners.items() if chunk in chunks)\n            if any(u != uid for u in holders):\n                owners[uid].add(chunk)\n            answers.append(holders)\n    return answers\n";

export const template = {
  category: "Design",
  pattern: "Smallest free id with holder sets",
  templateName: "smallest-free-id-holders",
  title: "Design a File Sharing System",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Id pool", text: "Joining users take the smallest positive id not in use." },
    { name: "Holder list", text: "Each chunk request lists holders in ascending order." },
    { name: "Leaving user", text: "A leave removes that id and its held chunks from the holders." },
  ],
  patterns: [
    { name: "Scan for the free id", text: "The smallest free id is found by counting up from 1 past used ids." },
    { name: "Sorted answer", text: "Sort holders at query time so the output order is fixed." },
    { name: "Gain on request", text: "The requester keeps a copy only if another holder exists." },
  ],
};
