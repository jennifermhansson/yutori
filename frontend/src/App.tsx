import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Footer from "./components/Footer";
import { ProtectedRoute } from "./components/auth/ProtectedRoute";
import { useAuth0 } from "@auth0/auth0-react";

import Home from "./pages/Home";
import About from "./pages/About";
import Dashboard from "./pages/Dashboard";
import AuthSync from "./components/auth/AuthSync";
import Profile from "./pages/Profile";
import MainCalender from "./pages/MainCalender";

function App() {
  const { isAuthenticated, isLoading } = useAuth0();

  if (isLoading) {
    return <div>Laddar...</div>;
  }
  return (
    <Router>
      <AuthSync />

      <main className="bg-surface grow w-full max-w-400px mx-auto p-4 shadow-md md:my-6 md:rounded-2xl">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />

          <Route element={<ProtectedRoute isAuthenticated={isAuthenticated} />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/maincalender" element={<MainCalender />} />
          </Route>
        </Routes>
      </main>

      <Footer />
    </Router>
  );
}

export default App;
