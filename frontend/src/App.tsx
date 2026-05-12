import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Footer from "./components/Footer";
import { ProtectedRoute } from "./components/auth/ProtectedRoute";
import { useAuth0 } from "@auth0/auth0-react";

import Home from "./pages/Home";
import About from "./pages/About";
import Dashboard from "./pages/Dashboard";
import AuthSync from "./components/auth/AuthSync";
import Profile from "./pages/Profile";
import MainCalender from "./pages/MainCalendar";
import DailyCheckIn from "./pages/DailyCheckIn";
import { useEffect } from "react";
import { useAuthenticatedUser } from "./hooks/useAuthenticatedUser";
import { useDailyCheckInStore } from "./stores/dailyCheckInStore";


function App() {
  const { isAuthenticated, isLoading: isAuthLoading } = useAuth0();
  const { accessToken } = useAuthenticatedUser();
  const { load, isLoading } = useDailyCheckInStore();

  useEffect(() => {
    if (accessToken) load(accessToken);
  }, [accessToken, load]);

  if (isLoading || isAuthLoading) {
    return <div>Laddar...</div>;
  }
  return (
    <Router>
      <AuthSync />

      <main className='bg-surface w-96 mx-auto m-10'>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />

          <Route element={<ProtectedRoute isAuthenticated={isAuthenticated} />}>
            <Route path='/dashboard' element={<Dashboard />} />
            <Route path='/profile' element={<Profile />} />
            <Route path='/maincalender' element={<MainCalender />} />
            <Route path='/daily-check-in' element={<DailyCheckIn />} />
          </Route>
        </Routes>
      </main>

      <Footer />
    </Router>
  );
}

export default App;
