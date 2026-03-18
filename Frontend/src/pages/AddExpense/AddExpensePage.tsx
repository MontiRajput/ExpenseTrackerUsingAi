import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthFormCard from "../../components/forms/AuthFormCard";
import AuthPageLayout from "../../components/layout/AuthPageLayout";
import Button from "../../components/ui/Button";
import PopupMessage from "../../components/ui/PopupMessage";
import { clearAuthStorage } from "../../features/auth/utils/authStorage";
import { createExpense } from "../../features/expenses/services/createExpense";
import "./AddExpensePage.css";

const expenseCategories = [
  "Food",
  "Transport",
  "Utilities",
  "Shopping",
  "Health",
  "Entertainment",
  "Other",
];

function getTodayDate() {
  return new Date().toISOString().split("T")[0];
}

function AddExpensePage() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(expenseCategories[0]);
  const [spentAt, setSpentAt] = useState(getTodayDate());
  const [note, setNote] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      await createExpense({
        title,
        amount: Number(amount),
        category,
        note: note.trim() || undefined,
        spentAt,
      });

      navigate("/dashboard");
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Something went wrong while saving the expense.";

      if (message === "Unauthorized") {
        clearAuthStorage();
        navigate("/login", { replace: true });
        return;
      }

      setErrorMessage(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      {errorMessage ? <PopupMessage message={errorMessage} /> : null}
      <AuthPageLayout
        form={
          <AuthFormCard
            title="Add Expense"
            description="Save a new expense entry to your account."
            footer={
              <>
                Want to go back? <Link to="/dashboard">Dashboard</Link>
              </>
            }
          >
            <form className="add-expense-form" onSubmit={handleSubmit}>
              <label className="add-expense-form__field">
                <span>Title</span>
                <input
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="Groceries"
                  required
                  type="text"
                  value={title}
                />
              </label>

              <label className="add-expense-form__field">
                <span>Amount</span>
                <input
                  min="0"
                  onChange={(event) => setAmount(event.target.value)}
                  placeholder="1250"
                  required
                  step="0.01"
                  type="number"
                  value={amount}
                />
              </label>

              <label className="add-expense-form__field">
                <span>Category</span>
                <select
                  onChange={(event) => setCategory(event.target.value)}
                  value={category}
                >
                  {expenseCategories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>

              <label className="add-expense-form__field">
                <span>Date</span>
                <input
                  onChange={(event) => setSpentAt(event.target.value)}
                  required
                  type="date"
                  value={spentAt}
                />
              </label>

              <label className="add-expense-form__field">
                <span>Note</span>
                <textarea
                  onChange={(event) => setNote(event.target.value)}
                  placeholder="Optional details about this expense"
                  rows={4}
                  value={note}
                />
              </label>

              <div className="add-expense-form__actions">
                <Button disabled={isSubmitting} type="submit" variant="primary">
                  {isSubmitting ? "Saving..." : "Save Expense"}
                </Button>
              </div>
            </form>
          </AuthFormCard>
        }
        intro={
          <>
            <p className="add-expense-page__eyebrow">Track spending</p>
            <h1>Add a new expense and keep your records up to date.</h1>
            <p className="add-expense-page__copy">
              Capture the amount, category, and date so your dashboard summary
              and recent expenses stay accurate.
            </p>
          </>
        }
      />
    </>
  );
}

export default AddExpensePage;
