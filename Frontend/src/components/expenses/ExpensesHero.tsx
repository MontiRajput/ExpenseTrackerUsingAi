import { Link } from "react-router-dom";

function ExpensesHero() {
  return (
    <section className="expenses-page__hero">
      <div>
        <p className="expenses-page__eyebrow">Expense history</p>
        <h1>Review every expense entry in one place.</h1>
        <p className="expenses-page__copy">
          Check titles, amounts, categories, notes, and dates. Hover any card
          to delete an expense entry.
        </p>
      </div>

      <div className="expenses-page__actions">
        <Link
          className="expenses-page__link expenses-page__link--secondary"
          to="/dashboard"
        >
          Dashboard
        </Link>
        <Link
          className="expenses-page__link expenses-page__link--primary"
          to="/add-expense"
        >
          Add Expense
        </Link>
      </div>
    </section>
  );
}

export default ExpensesHero;
