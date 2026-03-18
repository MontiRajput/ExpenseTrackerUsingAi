import "./DashboardSection.css";

type DashboardSectionProps = {
  title: string;
  subtitle: string;
  children: React.ReactNode;
};

function DashboardSection({
  title,
  subtitle,
  children,
}: DashboardSectionProps) {
  return (
    <section className="dashboard-section">
      <header className="dashboard-section__header">
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </header>
      {children}
    </section>
  );
}

export default DashboardSection;
