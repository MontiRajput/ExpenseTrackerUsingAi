import { Link } from "react-router-dom";

type ExpensesStateProps = {
  message: string;
  ctaLabel?: string;
  ctaTo?: string;
};

function ExpensesState({ message, ctaLabel, ctaTo }: ExpensesStateProps) {
  return (
    <section className="expenses-page__state">
      <p>{message}</p>
      {ctaLabel && ctaTo ? (
        <Link className="expenses-page__link expenses-page__link--primary" to={ctaTo}>
          {ctaLabel}
        </Link>
      ) : null}
    </section>
  );
}

export default ExpensesState;
