import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { isUserLoggedIn } from "../features/auth/utils/authStorage";
import LoginPage from "../pages/Auth/LoginPage";
import RegisterPage from "../pages/Auth/RegisterPage";
import AddExpensePage from "../pages/AddExpense/AddExpensePage";
import DashboardPage from "../pages/Dashboard/DashboardPage";
import ExpensesPage from "../pages/Expenses/ExpensesPage";
import LandingPage from "../pages/Landing/LandingPage";

function PublicRoute({ children }: { children: React.ReactNode }) {
  if (isUserLoggedIn()) {
    return <Navigate replace to="/dashboard" />;
  }

  return <>{children}</>;
}

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  if (!isUserLoggedIn()) {
    return <Navigate replace to="/login" />;
  }

  return <>{children}</>;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          element={
            <PublicRoute>
              <LandingPage />
            </PublicRoute>
          }
          path="/"
        />
        <Route
          element={
            <PublicRoute>
              <LoginPage />
            </PublicRoute>
          }
          path="/login"
        />
        <Route
          element={
            <PublicRoute>
              <RegisterPage />
            </PublicRoute>
          }
          path="/signup"
        />
        <Route
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
          path="/dashboard"
        />
        <Route
          element={
            <ProtectedRoute>
              <AddExpensePage />
            </ProtectedRoute>
          }
          path="/add-expense"
        />
        <Route
          element={
            <ProtectedRoute>
              <ExpensesPage />
            </ProtectedRoute>
          }
          path="/expenses"
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
