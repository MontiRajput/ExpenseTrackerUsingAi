import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ExpenseCard from "../../components/expenses/ExpenseCard";
import ExpensesHero from "../../components/expenses/ExpensesHero";
import ExpensesState from "../../components/expenses/ExpensesState";
import PopupMessage from "../../components/ui/PopupMessage";
import { clearAuthStorage } from "../../features/auth/utils/authStorage";
import { deleteExpense } from "../../features/expenses/services/deleteExpense";
import { getExpenses } from "../../features/expenses/services/getExpenses";
import type { ExpenseItem } from "../../features/expenses/types/expenseList";
import { formatCurrency, formatDate } from "../../features/shared/utils/formatters";
import "./ExpensesPage.css";

function getInputDateValue(date: string) {
  return date.split("T")[0];
}

function ExpensesPage() {
  const navigate = useNavigate();
  const [expenses, setExpenses] = useState<ExpenseItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [deletingExpenseId, setDeletingExpenseId] = useState<string | null>(null);

  useEffect(() => {
    if (!errorMessage) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setErrorMessage("");
    }, 4000);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [errorMessage]);

  useEffect(() => {
    let isMounted = true;

    async function loadExpenses() {
      setIsLoading(true);
      setErrorMessage("");

      try {
        const result = await getExpenses();

        if (!isMounted) {
          return;
        }

        setExpenses(result);
      } catch (error) {
        if (!isMounted) {
          return;
        }

        const message =
          error instanceof Error
            ? error.message
            : "Something went wrong while loading expenses.";

        if (message === "Unauthorized") {
          clearAuthStorage();
          navigate("/login", { replace: true });
          return;
        }

        setErrorMessage(message);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    void loadExpenses();

    return () => {
      isMounted = false;
    };
  }, [navigate]);

  async function handleDelete(expenseId: string) {
    setDeletingExpenseId(expenseId);
    setErrorMessage("");

    try {
      await deleteExpense(expenseId);
      setExpenses((currentExpenses) =>
        currentExpenses.filter((expense) => expense.id !== expenseId),
      );
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Something went wrong while deleting the expense.";

      if (message === "Unauthorized") {
        clearAuthStorage();
        navigate("/login", { replace: true });
        return;
      }

      setErrorMessage(message);
    } finally {
      setDeletingExpenseId(null);
    }
  }

  const categories = Array.from(
    new Set(expenses.map((expense) => expense.category)),
  ).sort((firstCategory, secondCategory) =>
    firstCategory.localeCompare(secondCategory),
  );

  const filteredExpenses = [...expenses]
    .sort(
      (firstExpense, secondExpense) =>
        new Date(secondExpense.spentAt).getTime() -
        new Date(firstExpense.spentAt).getTime(),
    )
    .filter((expense) => {
      const expenseDate = getInputDateValue(expense.spentAt);

      if (
        selectedCategory !== "All" &&
        expense.category !== selectedCategory
      ) {
        return false;
      }

      if (startDate && expenseDate < startDate) {
        return false;
      }

      if (endDate && expenseDate > endDate) {
        return false;
      }

      return true;
    });

  return (
    <>
      {errorMessage ? <PopupMessage message={errorMessage} /> : null}
      <main className="expenses-page">
        <ExpensesHero />

        {isLoading ? (
          <ExpensesState message="Loading expenses..." />
        ) : expenses.length ? (
          <>
            <section className="expenses-page__filters">
              <div className="expenses-page__filters-header">
                <div>
                  <p className="expenses-page__filters-eyebrow">Filters</p>
                  <h2>Find expenses by category and date range</h2>
                </div>
                <span className="expenses-page__filters-count">
                  {filteredExpenses.length} item
                  {filteredExpenses.length === 1 ? "" : "s"}
                </span>
              </div>

              <div className="expenses-page__filters-grid">
                <label className="expenses-page__filter">
                  <span>Category</span>
                  <select
                    onChange={(event) => setSelectedCategory(event.target.value)}
                    value={selectedCategory}
                  >
                    <option value="All">All categories</option>
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="expenses-page__filter">
                  <span>Start date</span>
                  <input
                    max={endDate || undefined}
                    onChange={(event) => setStartDate(event.target.value)}
                    type="date"
                    value={startDate}
                  />
                </label>

                <label className="expenses-page__filter">
                  <span>End date</span>
                  <input
                    min={startDate || undefined}
                    onChange={(event) => setEndDate(event.target.value)}
                    type="date"
                    value={endDate}
                  />
                </label>
              </div>
            </section>

            {filteredExpenses.length ? (
              <section className="expenses-page__list">
                {filteredExpenses.map((expense) => (
                  <ExpenseCard
                    expense={expense}
                    formatCurrency={formatCurrency}
                    formatDate={formatDate}
                    isDeleting={deletingExpenseId === expense.id}
                    key={expense.id}
                    onDelete={(expenseId) => {
                      void handleDelete(expenseId);
                    }}
                  />
                ))}
              </section>
            ) : (
              <ExpensesState message="No expenses match the selected filters." />
            )}
          </>
        ) : (
          <ExpensesState
            ctaLabel="Add your first expense"
            ctaTo="/add-expense"
            message="No expenses found yet."
          />
        )}
      </main>
    </>
  );
}

export default ExpensesPage;
