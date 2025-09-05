import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { Menu, Stethoscope, CalendarDays, Phone, Brain, BookOpen, User } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const routes = [
  { to: "/doctors", label: "Doctors", icon: Stethoscope },
  { to: "/appointments", label: "Appointments", icon: CalendarDays },
  { to: "/free-listeners", label: "Free Listeners", icon: Phone },
  { to: "/ai-counselor", label: "AI Counselor", icon: Brain },
  { to: "/#blog", label: "Blog", icon: BookOpen },
];

const mentalItems = ["Therapy","Psychiatry","ADHD","Cancer Care","Personality Disorder","Gift Therapy","Couple's Therapy"];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => setOpen(false), [location.pathname]);

  const cityFromUrl = useMemo(() => new URLSearchParams(location.search).get("city") ?? "Delhi", [location.search]);
  const [city, setCity] = useState(cityFromUrl);

  useEffect(() => {
    const p = new URLSearchParams(location.search);
    p.set("city", city);
    navigate({ pathname: location.pathname, search: p.toString() }, { replace: true });
  }, [city]);

  return (
    <header className="sticky top-0 z-50 w-full bg-white">
      <div className="border-b border-border/60">
        <div className="container flex h-20 items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <Link to="/" className="flex items-center gap-3">
              <span className="text-2xl font-semibold" style={{ fontFamily: "var(--heading-font)" }}>MindConnect</span>
            </Link>

            <nav className="hidden lg:flex items-center gap-4">
              <NavItem label="Mental Health" items={mentalItems} />
              {routes.map((r) => (
                <NavLink
                  key={r.to}
                  to={r.to}
                  className={({ isActive }) =>
                    cn(
                      "px-4 py-3 text-sm font-medium flex items-center gap-2",
                      isActive && "text-primary",
                    )
                  }
                >
                  <r.icon className="h-4 w-4" /> {r.label}
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <CitySelect value={city} onChange={setCity} />
            <UserMenu />
            <AuthActions />
            <button className="lg:hidden inline-flex items-center justify-center rounded-md border px-3 py-2 hover:bg-muted/70" onClick={() => setOpen((v) => !v)} aria-label="Open Menu">
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border/60 bg-background">
          <div className="container grid py-3">
            <div className="py-1 px-2">
            <div className="text-xs text-muted-foreground px-3 py-2">Mental Health</div>
            {mentalItems.map((it) => (
              <a key={it} href="#" className="block px-3 py-2 rounded-md text-sm text-gray-700 hover:bg-muted/60">{it}</a>
            ))}
          </div>
          {routes.map((r) => (
              <NavLink key={r.to} to={r.to} className={({ isActive }) => cn("px-3 py-2 rounded-md text-sm font-medium hover:bg-muted/60 transition-colors flex items-center gap-2", isActive && "bg-muted/70 text-primary")}>
                <r.icon className="h-4 w-4" /> {r.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

function NavItem({ label, items }: { label: string; items?: string[] }) {
  return (
    <div className="relative group">
      <button className="px-4 py-3 text-sm font-medium text-gray-900 flex items-center gap-2">{label}</button>
      {items && (
        <div className="absolute left-0 mt-2 w-56 rounded-md bg-white shadow-lg opacity-0 group-hover:opacity-100 transform scale-95 group-hover:scale-100 mega-dropdown">
          <div className="p-3">
            {items.map((it) => {
              const slug = it.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'');
              return (
                <a key={it} href={`/mental/${slug}`} className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded">{it}</a>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function CitySelect({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const cities = ["Delhi", "Mumbai", "Bengaluru", "Pune", "Kolkata", "Chennai"];
  return (
    <label className="flex items-center gap-2 text-sm">
      <span className="sr-only">Select city</span>
      <select
        className="rounded-md border bg-background px-3 py-2 text-sm shadow-sm hover:bg-muted/60 focus:outline-none focus:ring-2 focus:ring-ring"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {cities.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
    </label>
  );
}

function UserMenu() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [openMenu, setOpenMenu] = useState(false);

  function openSignIn() {
    window.dispatchEvent(new CustomEvent('mc:open-signin'));
  }

  if (!user) {
    return (
      <div className="flex items-center">
        <button onClick={openSignIn} className="rounded-md border px-3 py-2 text-sm">Sign in</button>
      </div>
    );
  }

  const initials = (user.name || "U").split(" ").map(s => s[0]).slice(0,2).join("");

  return (
    <div className="relative">
      <button onClick={() => setOpenMenu(v => !v)} className="inline-flex items-center gap-2 rounded-full border px-2 py-1">
        <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-sm font-semibold">{initials}</div>
        <span className="hidden md:inline text-sm">{user.name}</span>
      </button>
      {openMenu && (
        <div className="absolute right-0 mt-2 w-56 rounded-md bg-white shadow-lg p-2 z-50">
          <div className="px-3 py-2 text-xs text-muted-foreground">{user.email}</div>
          <div className="border-t my-1" />
          <button onClick={() => { navigate('/profile'); setOpenMenu(false); }} className="block w-full text-left px-3 py-2 text-sm hover:bg-muted/60">Profile</button>
          <button onClick={() => { navigate('/appointments'); setOpenMenu(false); }} className="block w-full text-left px-3 py-2 text-sm hover:bg-muted/60">My Bookings</button>
          {user.role === 'ADMIN' && (
            <button onClick={() => { navigate('/add-doctor'); setOpenMenu(false); }} className="block w-full text-left px-3 py-2 text-sm hover:bg-muted/60">Add Doctor</button>
          )}
          {user.role === 'DOCTOR' && (
            <button onClick={() => { navigate('/profile'); setOpenMenu(false); }} className="block w-full text-left px-3 py-2 text-sm hover:bg-muted/60">Manage Profile</button>
          )}
          <div className="border-t my-1" />
          <button onClick={() => { logout(); navigate('/'); setOpenMenu(false); }} className="block w-full text-left px-3 py-2 text-sm text-destructive hover:bg-muted/60">Logout</button>
        </div>
      )}
    </div>
  );
}

function AuthActions() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  if (!user) {
    return null; // sign-in is handled by modal on app start
  }
  return (
    <div className="hidden md:flex items-center gap-2">
      <button className="inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm" onClick={() => navigate('/profile')}>
        <User className="h-4 w-4" /> {user.name}
      </button>
      <button className="inline-flex items-center gap-2 rounded-md bg-destructive px-3 py-2 text-sm text-destructive-foreground" onClick={() => { logout(); navigate('/'); }}>
        Logout
      </button>
    </div>
  );
}

export default Navbar;
