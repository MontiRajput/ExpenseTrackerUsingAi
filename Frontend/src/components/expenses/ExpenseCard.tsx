import type { ExpenseItem } from "../../features/expenses/types/expenseList";

type ExpenseCardProps = {
  expense: ExpenseItem;
  isDeleting: boolean;
  onDelete: (expenseId: string) => void;
  formatCurrency: (amount: number) => string;
  formatDate: (date: string) => string;
};

function ExpenseCard({
  expense,
  isDeleting,
  onDelete,
  formatCurrency,
  formatDate,
}: ExpenseCardProps) {
  return (
    <article className="expense-card">
      <button
        aria-label={`Delete ${expense.title}`}
        className="expense-card__delete"
        disabled={isDeleting}
        onClick={() => onDelete(expense.id)}
        type="button"
      >
        <span />
        <span />
      </button>

      <div className="expense-card__header">
        <div>
          <p className="expense-card__category">{expense.category}</p>
          <h2>{expense.title}</h2>
        </div>
        <strong>{formatCurrency(expense.amount)}</strong>
      </div>

      <dl className="expense-card__details">
        <div>
          <dt>Spent on</dt>
          <dd>{formatDate(expense.spentAt)}</dd>
        </div>
        <div>
          <dt>Created</dt>
          <dd>{formatDate(expense.createdAt)}</dd>
        </div>
        <div>
          <dt>Category</dt>
          <dd>{expense.category}</dd>
        </div>
        <div>
          <dt>Note</dt>
          <dd>{expense.note?.trim() || "No note added"}</dd>
        </div>
      </dl>
    </article>
  );
}

export default ExpenseCard;
