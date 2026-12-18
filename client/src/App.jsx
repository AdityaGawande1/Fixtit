import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import TechnicianDashboard from "./pages/TechnicianDashboard";
import CreateComplaint from "./pages/CreateComplaint";
import AuthPage from "./pages/AuthPage";
import HelpPage from "./pages/HelpPage";
import LandingPage from "./pages/LandingPage";

function HomeRedirect() {
  const token = localStorage.getItem("token");
  let user = null;
  try { user = JSON.parse(localStorage.getItem("user") || "null"); } catch { /* invalid session */ }
  if (!token || !user?.role) return <LandingPage />;
  const paths = { user: "/user-dashboard", admin: "/admin-dashboard", technician: "/technician-dashboard" };
  return <Navigate to={paths[user.role] || "/login"} replace />;
}

function Protected({ roles, children }) {
  const location = useLocation();
  const token = localStorage.getItem("token");
  let user = null;
  try { user = JSON.parse(localStorage.getItem("user") || "null"); } catch { /* invalid session */ }
  if (!token || !user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  if (roles && !roles.includes(user.role)) return <HomeRedirect />;
  return children;
}

function Workspace({ children }) {
  return <div className="app-shell"><Navbar /><main className="workspace">{children}</main></div>;
}

function AppRoutes() {
  return <Routes>
    <Route path="/" element={<HomeRedirect />} />
    <Route path="/login" element={<AuthPage />} />
    <Route path="/register" element={<AuthPage />} />
    <Route path="/user-dashboard" element={<Protected roles={["user"]}><Workspace><UserDashboard /></Workspace></Protected>} />
    <Route path="/admin-dashboard" element={<Protected roles={["admin"]}><Workspace><AdminDashboard /></Workspace></Protected>} />
    <Route path="/technician-dashboard" element={<Protected roles={["technician"]}><Workspace><TechnicianDashboard /></Workspace></Protected>} />
    <Route path="/create-complaint" element={<Protected roles={["user"]}><Workspace><CreateComplaint /></Workspace></Protected>} />
    <Route path="/help" element={<Protected roles={["user", "admin", "technician"]}><Workspace><HelpPage /></Workspace></Protected>} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>;
}

export default function App() {
  return <BrowserRouter><AppRoutes /></BrowserRouter>;
}
