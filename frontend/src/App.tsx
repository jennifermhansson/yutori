import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Dashboard from "./pages/Dashboard";
import AuthSync from "./components/auth/AuthSync";

function App() {
  return (
    <Router>
      <AuthSync />
      <Navbar />

      <main
        className="app-container"
        style={{ padding: "2rem" }}
      >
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
            path="/dashboard"
            element={<Dashboard />}
          />
        </Routes>
        <Footer />
      </main>
    </Router>
  );
}

export default App;
