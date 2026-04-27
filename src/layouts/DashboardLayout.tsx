import {
  Bell,
  ChevronRight,
  LogOut,
  Menu,
  Search,
  UserCircle2,
} from "lucide-react";
import { useMemo, useState } from "react";
import {
  Link,
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { clearAuthToken } from "../app/auth";
import { navItems } from "../app/nav";
import { ThemeToggleButton } from "../components/common/ThemeToggleButton";
import { cn } from "../lib/cn";

export function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const currentLabel = useMemo(() => {
    const current = navItems.find(
      (item) =>
        location.pathname === item.path ||
        location.pathname.startsWith(`${item.path}/`),
    );
    return current?.label ?? "Boshqaruv";
  }, [location.pathname]);

  const handleLogout = () => {
    clearAuthToken();
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen text-white">
      <div className="mx-auto flex min-h-screen gap-5 p-4 md:p-5">
        <aside
          className={cn(
            "glass-card hidden shrink-0 flex-col rounded-[32px] border-white/8 lg:flex",
            collapsed ? "w-[92px]" : "w-[280px]",
          )}
        >
          <div className="flex items-center justify-between gap-3 border-b border-white/8 px-5 py-5">
            {!collapsed ? (
              <div>
                <div className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-300">
                  Nazoratchi
                </div>
                <div className="mt-1 text-xs text-white/45">
                  Employee control system
                </div>
              </div>
            ) : (
              <div className="text-sm font-semibold tracking-wide text-emerald-300">
                N
              </div>
            )}
            <button
              onClick={() => setCollapsed((value) => !value)}
              className="grid h-10 w-10 place-items-center rounded-2xl border border-white/8 bg-white/5 text-white/80"
            >
              <Menu size={18} />
            </button>
          </div>
          <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
            {navItems.map((item) => (
              <NavLink
                key={item.key}
                to={item.path}
                className={({ isActive }) =>
                  cn(
                    "group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition",
                    isActive
                      ? "bg-white/8 text-white shadow-[0_8px_24px_rgba(0,0,0,0.22)]"
                      : "text-white/60 hover:bg-white/5 hover:text-white",
                    collapsed && "justify-center px-3",
                  )
                }
              >
                <span className="text-white/80">{item.iconNode}</span>
                {!collapsed ? (
                  <span className="flex-1 text-white">{item.label}</span>
                ) : null}
              </NavLink>
            ))}
          </nav>
          <div className="border-t border-white/8 p-3">
            <Link
              to="/employees"
              className={cn(
                "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-white/65 hover:bg-white/5 hover:text-white",
                collapsed && "justify-center px-3",
              )}
            >
              <UserCircle2 size={18} />
              {!collapsed ? <span>Profil</span> : null}
            </Link>
          </div>
        </aside>

        <main className="flex min-w-0 flex-1 flex-col gap-5">
          <header className="glass-card flex items-center justify-between rounded-[28px] border-white/8 px-4 py-3 md:px-5">
            <div className="flex items-center gap-3">
              <button className="grid h-10 w-10 place-items-center rounded-2xl border border-white/8 bg-white/5 text-white/80 lg:hidden">
                <Menu size={18} />
              </button>
              <div>
                <div className="text-xs uppercase tracking-[0.3em] text-white/35">
                  {currentLabel}
                </div>
                <div className="text-sm text-white/55">
                  Xodimlar jadvali va nazorat markazi
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 md:gap-3">
              <button className="hidden h-10 items-center gap-2 rounded-2xl border border-white/8 bg-white/5 px-4 text-sm text-white/70 md:flex">
                <Search size={16} /> Qidirish
              </button>
              <button className="grid h-10 w-10 place-items-center rounded-2xl border border-white/8 bg-white/5 text-white/70">
                <Bell size={16} />
              </button>
              <ThemeToggleButton />
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex h-10 items-center gap-2 rounded-2xl border border-white/8 bg-white/5 px-4 text-sm text-white/70 transition hover:bg-white/10 hover:text-white"
              >
                <LogOut size={16} />
                Chiqish
              </button>
              <div className="flex items-center gap-2 rounded-2xl border border-white/8 bg-white/5 px-3 py-2 text-sm text-white/70">
                <span className="h-2 w-2 rounded-full bg-emerald-400" /> Online
              </div>
            </div>
          </header>

          <div className="min-h-0 flex-1 pb-4">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
