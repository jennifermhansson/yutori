import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Footer from "./components/Footer";
import { ProtectedRoute } from "./components/auth/ProtectedRoute";
import { useAuth0 } from "@auth0/auth0-react";
import AuthSync from "./components/auth/AuthSync";
import { AppShell, Loader } from "@mantine/core";
import { Navbar } from "./components/Navbar";
import Header from "./components/Header";
import { useHeadroom } from "@mantine/hooks";
import {
  About,
  Calendar,
  DailyCheckIn,
  DailyCheckInWizard,
  Dashboard,
  Home,
  Profile,
} from "./pages";

const HEADER_REVEAL_SCROLL_DISTANCE = 500;
const HEADER_TOP_VISIBLE_THRESHOLD = 80;

function App() {
  const { isAuthenticated, isLoading, user } = useAuth0();
  const { scrollProgress } = useHeadroom({
    fixedAt: HEADER_TOP_VISIBLE_THRESHOLD,
    scrollDistance: HEADER_REVEAL_SCROLL_DISTANCE,
  });
  const isHeaderVisible = scrollProgress >= 1;

  if (isLoading) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center">
        <Loader color="var(--icon-color)" />
      </div>
    );
  }

  return (
    <Router>
      <AuthSync />

      <AppShell
        withBorder={false}
        header={{ height: 100, collapsed: !isHeaderVisible, offset: true }}
        footer={{ height: 75, offset: true }}
      >
        <AppShell.Header
          className="border-b shadow-(--shadow-soft)"
          style={{
            background: "var(--header-bg-color)",
            borderColor: "var(--header-bg-color)",
            borderBottomWidth: "1px",
          }}
        >
          <Header
            user={user}
            isAuthenticated={isAuthenticated}
          />
        </AppShell.Header>

        <AppShell.Main pt="var(--app-shell-header-height)">
          <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
            <Routes>
              <Route
                path="/"
                element={<Home />}
              />
              <Route
                path="/about"
                element={<About />}
              />

              <Route
                element={<ProtectedRoute isAuthenticated={isAuthenticated} />}
              >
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
                <Route
                  path="/daily-check-in-wizard/:date?"
                  element={<DailyCheckInWizard />}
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
