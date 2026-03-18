import "./AuthPageLayout.css";

type AuthPageLayoutProps = {
  intro: React.ReactNode;
  form: React.ReactNode;
};

function AuthPageLayout({ intro, form }: AuthPageLayoutProps) {
  return (
    <main className="auth-page">
      <section className="auth-page__panel auth-page__panel--intro">
        {intro}
      </section>
      <section className="auth-page__panel auth-page__panel--form">{form}</section>
    </main>
  );
}

export default AuthPageLayout;
