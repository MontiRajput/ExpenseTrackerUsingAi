export type CreateExpensePayload = {
  title: string;
  amount: number;
  category: string;
  note?: string;
  spentAt: string;
};
