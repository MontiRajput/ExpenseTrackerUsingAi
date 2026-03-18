import "./AuthFormCard.css";

type AuthFormCardProps = {
  title: string;
  description: string;
  footer: React.ReactNode;
  children: React.ReactNode;
};

function AuthFormCard({
  title,
  description,
  footer,
  children,
}: AuthFormCardProps) {
  return (
    <div className="auth-card">
      <div className="auth-card__header">
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      {children}
      <p className="auth-card__footer">{footer}</p>
    </div>
  );
}

export default AuthFormCard;
