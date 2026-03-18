import { Link } from "react-router-dom";
import "./Button.css";

type ButtonVariant = "primary" | "secondary";

type ButtonProps = {
  children: string;
  type?: "button" | "submit" | "reset";
  variant?: ButtonVariant;
  onClick?: () => void;
  to?: string;
  disabled?: boolean;
};

function Button({
  children,
  type = "button",
  variant = "primary",
  onClick,
  to,
  disabled = false,
}: ButtonProps) {
  if (to) {
    return (
      <Link className={`button button--${variant}`} to={to}>
        {children}
      </Link>
    );
  }

  return (
    <button
      className={`button button--${variant}`}
      disabled={disabled}
      onClick={onClick}
      type={type}
    >
      {children}
    </button>
  );
}

export default Button;
