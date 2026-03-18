import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardSection from "../../components/layout/DashboardSection";
import DashboardMetricCard from "../../components/ui/DashboardMetricCard";
import Button from "../../components/ui/Button";
import PopupMessage from "../../components/ui/PopupMessage";
import { logoutUser } from "../../features/auth/services/logoutUser";
import { clearAuthStorage } from "../../features/auth/utils/authStorage";
import { getDashboardSummary } from "../../features/dashboard/services/getDashboardSummary";
import { formatCurrency, formatDate } from "../../features/shared/utils/formatters";
import type { DashboardSummary } from "../../features/dashboard/types/dashboard";
import "./DashboardPage.css";

function DashboardPage() {
  const navigate = useNavigate();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function loadSummary() {
      setIsLoading(true);
      setErrorMessage("");

      try {
        const result = await getDashboardSummary();

        if (!isMounted) {
          return;
        }

        setSummary(result);
      } catch (error) {
        if (!isMounted) {
          return;
        }

        const message =
          error instanceof Error
            ? error.message
            : "Something went wrong while loading dashboard data.";

        if (message.toLowerCase().includes("unauthorized")) {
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

    void loadSummary();

    return () => {
      isMounted = false;
    };
  }, [navigate]);

  async function handleLogout() {
    setIsLoggingOut(true);

    try {
      await logoutUser();
    } finally {
      clearAuthStorage();
      navigate("/login", { replace: true });
      setIsLoggingOut(false);
    }
  }

  const overviewMetrics = summary
    ? [
        {
          label: "Total expenses",
          value: String(summary.totalExpenses),
          note: "Number of expense entries recorded so far.",
        },
        {
          label: "Total amount spent",
          value: formatCurrency(summary.totalAmount),
          note: "Combined spending across all recorded expenses.",
        },
        {
          label: "This month spent",
          value: formatCurrency(summary.currentMonthAmount),
          note: "Amount spent during the current calendar month.",
        },
      ]
    : [];

  const highestCategoryTotal = summary?.categoryBreakdown[0]?.total ?? 0;

  return (
    <>
      {errorMessage ? <PopupMessage message={errorMessage} /> : null}
      <main className="dashboard-page">
        <section className="dashboard-page__hero">
          <div>
            <p className="dashboard-page__eyebrow">Expense overview</p>
            <h1>Keep your daily spending under control.</h1>
            <p className="dashboard-page__copy">
              Review your balance, monitor monthly progress, and track recent
              transactions from one clean dashboard.
            </p>
          </div>

          <div className="dashboard-page__hero-actions">
            <Button to="/expenses" variant="primary">
              View Expenses
            </Button>
            <Button to="/add-expense" variant="secondary">
              Add Expense
            </Button>
            <Button
              disabled={isLoggingOut}
              onClick={handleLogout}
              variant="secondary"
            >
              {isLoggingOut ? "Logging Out..." : "Logout"}
            </Button>
          </div>
        </section>

        <DashboardSection
          title="Overview"
          subtitle="A quick summary of your current financial position."
        >
          {isLoading ? (
            <p className="dashboard-page__status">Loading summary...</p>
          ) : (
            <div className="dashboard-page__metrics">
              {overviewMetrics.map((metric) => (
                <DashboardMetricCard
                  key={metric.label}
                  label={metric.label}
                  note={metric.note}
                  value={metric.value}
                />
              ))}
            </div>
          )}
        </DashboardSection>

        <div className="dashboard-page__grid">
          <DashboardSection
            title="Recent Expenses"
            subtitle="Your latest logged transactions."
          >
            {isLoading ? (
              <p className="dashboard-page__status">Loading recent expenses...</p>
            ) : summary?.recentExpenses.length ? (
              <div className="dashboard-page__list">
                {summary.recentExpenses.map((expense) => (
                  <article className="dashboard-page__list-item" key={expense.id}>
                    <div>
                      <h3>{expense.title}</h3>
                      <p>
                        {expense.category} • {formatDate(expense.spentAt)}
                      </p>
                    </div>
                    <strong>-{formatCurrency(expense.amount)}</strong>
                  </article>
                ))}
              </div>
            ) : (
              <p className="dashboard-page__status">No expenses found yet.</p>
            )}
          </DashboardSection>

          <DashboardSection
            title="Category Breakdown"
            subtitle="See where most of your spending is going."
          >
            {isLoading ? (
              <p className="dashboard-page__status">Loading category totals...</p>
            ) : summary?.categoryBreakdown.length ? (
              <div className="dashboard-page__budget-card">
                {summary.categoryBreakdown.map((item) => {
                  const percentage =
                    highestCategoryTotal > 0
                      ? (item.total / highestCategoryTotal) * 100
                      : 0;

                  return (
                    <div className="dashboard-page__breakdown-item" key={item.category}>
                      <div className="dashboard-page__budget-row">
                        <span>{item.category}</span>
                        <strong>{formatCurrency(item.total)}</strong>
                      </div>
                      <div className="dashboard-page__progress">
                        <div
                          className="dashboard-page__progress-bar"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="dashboard-page__status">
                No category breakdown available yet.
              </p>
            )}
          </DashboardSection>
        </div>
      </main>
    </>
  );
}

export default DashboardPage;
