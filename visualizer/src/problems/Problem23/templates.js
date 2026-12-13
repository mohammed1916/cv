// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the k-way merge with a min-heap: keep one candidate per sorted source, pop the smallest, and refill from the same source.

const SIMILAR = [
  { number: 21, title: 'Merge Two Sorted Lists', relation: 'variation_of', pattern: 'the two-source case of the same merge, where comparing two heads is enough' },
  { number: 378, title: 'Kth Smallest Element in a Sorted Matrix', relation: 'similar_to', pattern: 'each sorted row is a source, and a heap of row heads finds the next smallest value' },
  { number: 373, title: 'Find K Pairs with Smallest Sums', relation: 'similar_to', pattern: 'a heap over candidate pairs, where popping one pair pushes its successor in the same list' },
];

const CODE = `import heapq

class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def merge_k_lists(lists):
    heap = []
    for i, head in enumerate(lists):
        if head is not None:
            heapq.heappush(heap, (head.val, i, head))
    dummy = ListNode()
    tail = dummy
    while heap:
        _, i, node = heapq.heappop(heap)
        tail.next = node
        tail = node
        if node.next is not None:
            heapq.heappush(heap, (node.next.val, i, node.next))
    return dummy.next

def to_list(head):
    out = []
    while head is not None:
        out.append(head.val)
        head = head.next
    return out

def build(values):
    dummy = ListNode()
    tail = dummy
    for v in values:
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next

if __name__ == "__main__":
    lists = [build([1, 4, 5]), build([1, 3, 4]), build([2, 6])]
    print(to_list(merge_k_lists(lists)))
`;

export const template = {
  category: 'Heap / Priority Queue',
  pattern: 'k-way merge with a min-heap of current heads',
  templateName: 'k-way-merge-min-heap',
  title: 'Merge k sorted lists',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Input shape', text: 'When the sources are arrays rather than linked lists, the heap stores (value, source index, position) and the refill step reads the next array slot.' },
    { name: 'Ordering key', text: 'Change the heap key (for example, a distance or a combined sum) and the same pop-then-refill loop produces the next smallest item under that key.' },
    { name: 'Output form', text: 'Return an array instead of relinking nodes by appending each popped value to a list; the heap logic stays the same.' },
  ],
  patterns: [
    { name: 'One candidate per source', text: 'The heap holds only the current head of each source, so its size is bounded by the number of sources.' },
    { name: 'Tie-break by source index', text: 'Including the source index in the key gives a total order, so the heap never has to compare the node objects themselves.' },
    { name: 'Pop, then refill from the same source', text: 'After taking a value, only its own source can offer a new candidate, so the next successor is pushed immediately.' },
  ],
};
