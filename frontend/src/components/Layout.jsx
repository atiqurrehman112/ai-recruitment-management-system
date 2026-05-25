import { BriefcaseBusiness, ChartNoAxesCombined, ClipboardList, LayoutDashboard, LogOut, Menu, UserRound } from "lucide-react";
import { useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const navClass = ({ isActive }) =>
  `flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition ${
    isActive ? "bg-brand text-slate-950" : "text-slate-300 hover:bg-slate-800 hover:text-white"
  }`;

const Layout = () => {
  const [open, setOpen] = useState(false);
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const isAdmin = user?.role === "admin";

  const links = isAdmin
    ? [
        { to: "/admin", label: "Dashboard", icon: LayoutDashboard },
        { to: "/admin/jobs", label: "Jobs", icon: BriefcaseBusiness },
        { to: "/admin/applications", label: "Applications", icon: ClipboardList },
        { to: "/admin/reports", label: "Reports", icon: ChartNoAxesCombined }
      ]
    : [
        { to: "/jobs", label: "Jobs", icon: BriefcaseBusiness },
        { to: "/candidate", label: "My applications", icon: UserRound }
      ];

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="shell">
      <header className="sticky top-0 z-20 border-b border-line bg-ink/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to={isAdmin ? "/admin" : "/jobs"} className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-md bg-brand text-slate-950">
              <BriefcaseBusiness size={21} />
            </span>
            <span>
              <span className="block text-base font-bold">AI Recruitment</span>
              <span className="text-xs text-slate-400">{isAdmin ? "Admin workspace" : "Candidate portal"}</span>
            </span>
          </Link>
          <button className="btn-secondary md:hidden" onClick={() => setOpen((value) => !value)} aria-label="Open menu">
            <Menu size={18} />
          </button>
          <div className="hidden items-center gap-3 md:flex">
            <span className="text-sm text-slate-400">{user?.name}</span>
            <button className="btn-secondary" onClick={handleLogout}>
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 md:grid-cols-[240px_1fr] lg:px-8">
        <aside className={`${open ? "block" : "hidden"} md:block`}>
          <nav className="panel space-y-1 p-3">
            {links.map(({ to, label, icon: Icon }) => (
              <NavLink key={to} to={to} end={to === "/admin"} className={navClass} onClick={() => setOpen(false)}>
                <Icon size={18} />
                {label}
              </NavLink>
            ))}
            <button className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white md:hidden" onClick={handleLogout}>
              <LogOut size={18} />
              Logout
            </button>
          </nav>
        </aside>
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
