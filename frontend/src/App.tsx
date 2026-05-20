import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Footer from "./components/Footer";
import { ProtectedRoute } from "./components/auth/ProtectedRoute";
import { useAuth0 } from "@auth0/auth0-react";
import Home from "./pages/Home";
import About from "./pages/About";
import Dashboard from "./pages/Dashboard";
import AuthSync from "./components/auth/AuthSync";
import Profile from "./pages/Profile";
import DailyCheckIn from "./pages/DailyCheckIn";
import Calendar from "./pages/Calendar";
import { Loader } from "@mantine/core";
import { Navbar } from "./components/Navbar";
import DailyCheckInWizardPage from "./pages/DailyCheckInWizardPage";

function App() {
  const { isAuthenticated, isLoading } = useAuth0();

  if (isLoading) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center">
        <Loader color="var(--color-focus)" />
      </div>
    );
  }
  return (
    <Router>
      <AuthSync />
      <main className="bg-surface mx-auto w-full max-w-screen-xl px-4 py-10">
        <Routes>
          <Route
            path="/"
            element={<Home />}
          />
          <Route
            path="/about"
            element={<About />}
          />

          <Route element={<ProtectedRoute isAuthenticated={isAuthenticated} />}>
            <Route
              path="/dashboard"
              element={<Dashboard />}
            />
            <Route
              path="/profile"
              element={<Profile />}
            />
            <Route
              path="/calendar"
              element={<Calendar />}
            />
            <Route
              path="/daily-check-in"
              element={<DailyCheckIn />}
            />
            <Route
              path="/daily-check-in/:date"
              element={<DailyCheckIn />}
            />
            <Route path="/daily-check-in-wizard/:date?" element={<DailyCheckInWizardPage />} />
          </Route>
        </Routes>
      </main>
      <Navbar />
      <Footer />
    </Router>
  );
}

export default App;
