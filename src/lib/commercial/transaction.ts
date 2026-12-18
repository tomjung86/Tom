export type Transaction = {
  revenue: number;
  acquisition: number;
  freight: number;
  importCosts: number;
};

export function calculateTransaction(transaction: Transaction) {
  const directCosts =
    transaction.acquisition +
    transaction.freight +
    transaction.importCosts;

  const contribution = transaction.revenue - directCosts;

  const margin = transaction.revenue > 0
    ? contribution / transaction.revenue * 100
    : null;

  return {
    directCosts,
    contribution,
    margin,
  };
}
