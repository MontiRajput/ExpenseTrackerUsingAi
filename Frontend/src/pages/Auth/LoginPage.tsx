import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthFormCard from "../../components/forms/AuthFormCard";
import AuthPageLayout from "../../components/layout/AuthPageLayout";
import Button from "../../components/ui/Button";
import PopupMessage from "../../components/ui/PopupMessage";
import { loginUser } from "../../features/auth/services/loginUser";
import "./LoginPage.css";

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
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
      const result = await loginUser({
        email,
        password,
      });

      localStorage.setItem("accessToken", result.accessToken);
      localStorage.setItem("refreshToken", result.refreshToken);
      localStorage.setItem("authUser", JSON.stringify(result.user));

      navigate("/dashboard");
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Something went wrong during login.";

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
            title="Login"
            description="Enter your account details to access the app."
            footer={
              <>
                Don&apos;t have an account? <Link to="/signup">Sign up</Link>
              </>
            }
          >
            <form className="login-form" onSubmit={handleSubmit}>
              <label className="login-form__field">
                <span>Email</span>
                <input
                  autoComplete="email"
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  required
                  type="email"
                  value={email}
                />
              </label>

              <label className="login-form__field">
                <span>Password</span>
                <input
                  autoComplete="current-password"
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  required
                  type="password"
                  value={password}
                />
              </label>

              <div className="login-form__actions">
                <Button disabled={isSubmitting} type="submit" variant="primary">
                  {isSubmitting ? "Logging In..." : "Login"}
                </Button>
              </div>
            </form>
          </AuthFormCard>
        }
        intro={
          <>
            <p className="login-page__eyebrow">Welcome back</p>
            <h1>Log in to continue tracking your expenses.</h1>
            <p className="login-page__copy">
              Access your dashboard, review spending history, and stay on top of
              your budget from one place.
            </p>

            <ul className="login-page__benefits">
              <li>Review all expense entries in one place</li>
              <li>Track category-wise spending faster</li>
              <li>Stay focused on your monthly budget</li>
            </ul>
          </>
        }
      />
    </>
  );
}

export default LoginPage;
