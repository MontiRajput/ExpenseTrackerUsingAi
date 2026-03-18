import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthFormCard from "../../components/forms/AuthFormCard";
import AuthPageLayout from "../../components/layout/AuthPageLayout";
import Button from "../../components/ui/Button";
import PopupMessage from "../../components/ui/PopupMessage";
import { registerUser } from "../../features/auth/services/registerUser";
import "./RegisterPage.css";

function RegisterPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!errorMessage) {
      return undefined;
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
      const result = await registerUser({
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
          : "Something went wrong during registration.";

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
            description="Create your account to access the expense tracker."
            footer={
              <>
                Already have an account? <Link to="/login">Login</Link>
              </>
            }
            title="Sign Up"
          >
            <form className="register-form" onSubmit={handleSubmit}>
              <label className="register-form__field">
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

              <label className="register-form__field">
                <span>Password</span>
                <input
                  autoComplete="new-password"
                  minLength={6}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Create a password"
                  required
                  type="password"
                  value={password}
                />
              </label>

              <div className="register-form__actions">
                <Button disabled={isSubmitting} type="submit" variant="primary">
                  {isSubmitting ? "Creating Account..." : "Create Account"}
                </Button>
              </div>
            </form>
          </AuthFormCard>
        }
        intro={
          <>
            <p className="register-page__eyebrow">Create your account</p>
            <h1>Start tracking your expenses with a simple setup.</h1>
            <p className="register-page__copy">
              Join the app to record spending, monitor your budget, and keep your
              financial activity organized from day one.
            </p>
          </>
        }
      />
    </>
  );
}

export default RegisterPage;
