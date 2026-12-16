// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: splice by index. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 19, title: "Remove Nth Node From End of List", relation: "similar_to", pattern: "walk to a position then relink" },
  { number: 203, title: "Remove Linked List Elements", relation: "similar_to", pattern: "relink around removed nodes" },
  { number: 2095, title: "Delete the Middle Node of a Linked List", relation: "similar_to", pattern: "find an index then reconnect" },
];

const CODE = "class ListNode:\n    def __init__(self, val, nxt=None):\n        self.val = val\n        self.next = nxt\n\ndef merge_in_between(list1, a, b, list2):\n    head1 = None\n    for v in reversed(list1):\n        head1 = ListNode(v, head1)\n    head2 = None\n    for v in reversed(list2):\n        head2 = ListNode(v, head2)\n    left = head1\n    for _ in range(a - 1):\n        left = left.next\n    right = left\n    for _ in range(b - a + 1):\n        right = right.next\n    tail = head2\n    while tail.next is not None:\n        tail = tail.next\n    left.next = head2\n    tail.next = right.next\n    out = []\n    cur = head1\n    while cur is not None:\n        out.append(cur.val)\n        cur = cur.next\n    return out\n";

export const template = {
  category: "Linked List",
  pattern: "Splice by index",
  templateName: "splice-by-index",
  title: "Merge In Between Linked Lists",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Cut range", text: "Remove nodes from index a through index b." },
    { name: "Insert list", text: "The second list is placed where the removed range was." },
    { name: "Tail link", text: "The inserted list's tail reconnects to the node after b." },
  ],
  patterns: [
    { name: "Walk to a-1", text: "Stop on the node just before the cut." },
    { name: "Walk to b", text: "Find the last removed node to know where to rejoin." },
    { name: "Relink both ends", text: "Set the left node to the new head and the new tail to the rest." },
  ],
};
