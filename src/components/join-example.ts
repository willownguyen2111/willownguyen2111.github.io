export type JoinKind = 'left' | 'inner';
export type FilterPlacement = 'none' | 'on' | 'where';

const customers = [1, 2, 3];
const loans = [
  { customerId: 1, loanId: 101 },
  { customerId: 1, loanId: 102 },
  { customerId: 2, loanId: 103 },
];

export function joinExample(kind: JoinKind, filter: FilterPlacement) {
  const afterThreshold = (loanId: number | null) => loanId !== null && loanId > 101;
  const rows = customers.flatMap<{ customerId: number; loanId: number | null }>((customerId) => {
    const matches = loans.filter((loan) => loan.customerId === customerId &&
      (filter !== 'on' || afterThreshold(loan.loanId)));
    if (matches.length === 0 && kind === 'left') return [{ customerId, loanId: null }];
    return matches;
  });

  const predicate = 'l.loan_id > 101';
  const query = [
    'SELECT c.customer_id, l.loan_id',
    'FROM customers AS c',
    `${kind.toUpperCase()} JOIN loans AS l`,
    `  ON c.customer_id = l.customer_id${filter === 'on' ? `\n AND ${predicate}` : ''}`,
  ];
  if (filter === 'where') query.push(`WHERE ${predicate}`);
  query.push('ORDER BY c.customer_id, l.loan_id;');

  return {
    query: query.join('\n'),
    rows: filter === 'where' ? rows.filter(({ loanId }) => afterThreshold(loanId)) : rows,
  };
}
