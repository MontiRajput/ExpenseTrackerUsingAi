export type DashboardSummary = {
  totalExpenses: number;
  totalAmount: number;
  currentMonthAmount: number;
  recentExpenses: {
    id: string;
    title: string;
    amount: number;
    category: string;
    spentAt: string;
  }[];
  categoryBreakdown: {
    category: string;
    total: number;
  }[];
};
