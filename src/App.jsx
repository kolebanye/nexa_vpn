import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";

import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage";
import InstallationPage from "./pages/InstallationPage";
import ServersPage from "./pages/ServersPage";

// Reset scroll on route change (but preserve in-page hash navigation).
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/install" element={<InstallationPage />} />
        <Route path="/servers" element={<ServersPage />} />
        {/* Unknown routes fall back to the homepage */}
        <Route path="*" element={<HomePage />} />
      </Routes>
    </>
  );
}

export default App;
