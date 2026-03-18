import Button from "../../components/ui/Button";
import FeatureCard from "../../components/ui/FeatureCard";
import "./LandingPage.css";

const features = [
  {
    title: "Track expenses",
    description:
      "Save every transaction with amount, category, date, and notes.",
  },
  {
    title: "See spending clearly",
    description:
      "Review your daily, weekly, and monthly spending in one place.",
  },
  {
    title: "Manage your budget",
    description:
      "Stay aware of limits and make better financial decisions early.",
  },
];

function LandingPage() {
  return (
    <main className="landing-page">
      <section className="hero">
        <p className="hero__eyebrow">Personal expense tracking</p>
        <h1>Understand your money with a simpler expense tracker.</h1>
        <p className="hero__copy">
          This website helps you record expenses, organize spending by category,
          and monitor your budget with a clean, focused dashboard.
        </p>

        <div className="hero__actions">
          <Button to="/signup" variant="primary">
            Sign Up
          </Button>
          <Button to="/login" variant="secondary">
            Login
          </Button>
        </div>
      </section>

      <section className="features">
        {features.map((feature) => (
          <FeatureCard
            key={feature.title}
            title={feature.title}
            description={feature.description}
          />
        ))}
      </section>
    </main>
  );
}

export default LandingPage;
