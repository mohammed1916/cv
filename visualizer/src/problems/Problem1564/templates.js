const SIMILAR = [
  { number: 1655, title: "Distribute Repeating Integers", relation: "similar_to", pattern: "assign items to slots under a capacity rule" },
  { number: 826, title: "Most Profit Assigning Work", relation: "similar_to", pattern: "sort one side and sweep with a running best" },
  { number: 2561, title: "Rearranging Fruits", relation: "similar_to", pattern: "greedy matching after sorting" },
];

const CODE = "def max_boxes(boxes, warehouse):\n    cap = []\n    low = float(\"inf\")\n    for h in warehouse:\n        low = min(low, h)\n        cap.append(low)\n    boxes = sorted(boxes)\n    placed = 0\n    for c in cap:\n        if placed < len(boxes) and boxes[placed] <= c:\n            placed += 1\n    return placed\n";

export const template = {
  category: "Array",
  pattern: "Greedy with prefix ceilings",
  templateName: "warehouse-prefix-ceiling",
  title: "Put boxes into the warehouse",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Entrance side", text: "Only the left side is open, so each room is capped by the lowest room before it." },
    { name: "Empty warehouse", text: "No rooms means no boxes fit." },
    { name: "Equal heights", text: "A box that equals a ceiling still fits." },
  ],
  patterns: [
    { name: "Prefix minimum", text: "Each room holds the lowest height on its path in." },
    { name: "Smallest box first", text: "The smallest unplaced box is tried in each room, so no fitting room is wasted." },
    { name: "One box per room", text: "A room takes at most one box in this model." },
  ],
};
