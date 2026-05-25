import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Footer from "./components/Footer";
import { ProtectedRoute } from "./components/auth/ProtectedRoute";
import { useAuth0 } from "@auth0/auth0-react";
import Home from "./pages/HomePage";
import About from "./pages/AboutPage";
import Dashboard from "./pages/DashboardPage";
import AuthSync from "./components/auth/AuthSync";
import Profile from "./pages/Profile";
import DailyCheckIn from "./pages/DailyCheckInPage";
import Calendar from "./pages/CalendarPage";
import { AppShell, Loader } from "@mantine/core";
import { Navbar } from "./components/Navbar";
import Header from "./components/Header";
import { useHeadroom } from "@mantine/hooks";
import DailyCheckInWizardPage from "./pages/DailyCheckInWizardPage";

function App() {
  const { isAuthenticated, isLoading, user } = useAuth0();
  const { pinned } = useHeadroom();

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

      <AppShell
        withBorder={false}
        header={{ height: 100, collapsed: !pinned, offset: true }}
        footer={{ height: 75, offset: true }}
      >
        <AppShell.Header
          className="border-b shadow-(--shadow-soft)"
          style={{
            background: "var(--color-surface)",
            borderColor: "var(--color-base)",
          }}
        >
          <Header user={user} isAuthenticated={isAuthenticated} />
        </AppShell.Header>

        <AppShell.Main pt="var(--app-shell-header-height)">
          <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />

              <Route
                element={<ProtectedRoute isAuthenticated={isAuthenticated} />}
              >
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/calendar" element={<Calendar />} />
                <Route path="/daily-check-in" element={<DailyCheckIn />} />
                <Route
                  path="/daily-check-in/:date"
                  element={<DailyCheckIn />}
                />
                <Route
                  path="/daily-check-in-wizard/:date?"
                  element={<DailyCheckInWizardPage />}
                />
              </Route>
            </Routes>
          </main>

          <Footer />
        </AppShell.Main>

        <AppShell.Footer>
          <Navbar />
        </AppShell.Footer>
      </AppShell>
    </Router>
  );
}

export default App;
