import "./DashboardMetricCard.css";

type DashboardMetricCardProps = {
  label: string;
  value: string;
  note: string;
};

function DashboardMetricCard({
  label,
  value,
  note,
}: DashboardMetricCardProps) {
  return (
    <article className="dashboard-metric-card">
      <span className="dashboard-metric-card__label">{label}</span>
      <strong className="dashboard-metric-card__value">{value}</strong>
      <p className="dashboard-metric-card__note">{note}</p>
    </article>
  );
}

export default DashboardMetricCard;
