import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminApplications from "./pages/AdminApplications";
import AdminDashboard from "./pages/AdminDashboard";
import AdminJobs from "./pages/AdminJobs";
import ApplyJob from "./pages/ApplyJob";
import Jobs from "./pages/Jobs";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Reports from "./pages/Reports";
import UserDashboard from "./pages/UserDashboard";
import { useAuth } from "./context/AuthContext";

const HomeRedirect = () => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <Navigate to={user.role === "admin" ? "/admin" : "/candidate"} replace />;
};

const App = () => (
  <Routes>
    <Route path="/" element={<HomeRedirect />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />

    <Route element={<ProtectedRoute role="user" />}>
      <Route element={<Layout />}>
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/jobs/:id/apply" element={<ApplyJob />} />
        <Route path="/candidate" element={<UserDashboard />} />
        <Route path="/dashboard" element={<Navigate to="/candidate" replace />} />
      </Route>
    </Route>

    <Route element={<ProtectedRoute role="admin" />}>
      <Route element={<Layout />}>
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/jobs" element={<AdminJobs />} />
        <Route path="/admin/applications" element={<AdminApplications />} />
        <Route path="/admin/reports" element={<Reports />} />
      </Route>
    </Route>

    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

export default App;
