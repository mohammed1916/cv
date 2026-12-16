// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a grouped count: count open loans per book, then keep books whose open loans reach the copies.

const SIMILAR = [
  { number: 1581, title: 'Customer Who Visited but Did Not Make Any Transactions', relation: 'similar_to', pattern: 'rows with no matching record are kept' },
  { number: 183, title: 'Customers Who Never Order', relation: 'similar_to', pattern: 'left join style check for missing rows' },
];

const CODE = `from collections import Counter

def books_with_no_copies(books, loans):
    # books: (book_id, total_copies); loans: (book_id, returned_on), returned_on None while out
    open_loans = Counter(book for book, returned in loans if returned is None)
    return sorted(book for book, total in books if open_loans[book] >= total)
`;

export const template = {
  category: 'Database',
  pattern: 'Count open rows, compare to a limit',
  templateName: 'open-count-compare',
  title: 'Books with every copy on loan',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Open rule', text: 'Change the open test when an open loan is marked differently.' },
    { name: 'Limit', text: 'Compare against a different total when the limit is not the copy count.' },
    { name: 'Missing rows', text: 'Count books with no loans as zero open loans.' },
  ],
  patterns: [
    { name: 'Count per key', text: 'Open loans are counted once per book.' },
    { name: 'Compare to limit', text: 'Each book is kept when its count reaches its total.' },
  ],
};
