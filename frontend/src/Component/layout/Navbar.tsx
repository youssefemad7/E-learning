import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Search, Menu, X, LogOut, LayoutDashboard } from "lucide-react";
import { useLogout } from "../../features/Auth/useLogout";
import { useRestoreSession } from "../../features/Auth/useRestoreSession";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `whitespace-nowrap text-sm font-medium transition-colors hover:text-[#159b9d] ${isActive ? "text-[#159b9d]" : "text-slate-700"}`;

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const { logoutUser, isLoggingOut } = useLogout();
  const { user } = useRestoreSession();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    setSearchValue(new URLSearchParams(location.search).get("q") ?? "");
  }, [location.search]);

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = searchValue.trim();
    navigate(query ? `/courses?q=${encodeURIComponent(query)}` : "/courses");
    setMobileOpen(false);
  };

  const roleLink =
    user?.role === "instructor"
      ? { to: "/instructor", label: "Instructor dashboard", icon: LayoutDashboard }
      : user?.role === "admin"
        ? { to: "/admin/users", label: "User directory", icon: LayoutDashboard }
        : null;

  const SearchForm = ({ mobile = false }: { mobile?: boolean }) => (
    <form onSubmit={handleSearch} className={`flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 ${mobile ? "w-full" : "w-52 xl:w-64"}`}>
      <Search size={17} className="shrink-0 text-slate-400" aria-hidden="true" />
      <input
        type="search"
        value={searchValue}
        onChange={(event) => setSearchValue(event.target.value)}
        placeholder="Search courses"
        aria-label="Search courses"
        className="min-w-0 w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
      />
      <button type="submit" className="sr-only">Search</button>
    </form>
  );

  return (
    <header className={`relative z-40 w-full border-b border-slate-200 ${location.pathname === "/home" ? "bg-[#00CBB8]" : "bg-white"}`}>
      <nav aria-label="Main navigation" className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/home" className="flex shrink-0 items-center gap-2" aria-label="TOTC home">
          <span className="grid h-9 w-9 rotate-45 place-items-center rounded-md bg-[#00CBB8]">
            <span className="-rotate-45 text-sm font-extrabold text-white">T</span>
          </span>
          <span className="text-2xl font-extrabold tracking-tight text-slate-900">TOTC</span>
        </Link>

        <div className="hidden items-center gap-5 lg:flex xl:gap-7">
          <NavLink to="/home" className={navLinkClass}>Home</NavLink>
          <NavLink to="/courses" end className={navLinkClass}>Courses</NavLink>
          <NavLink to="/blog" className={navLinkClass}>Blog</NavLink>
          {roleLink && <NavLink to={roleLink.to} className={navLinkClass}>{roleLink.label}</NavLink>}
            {user?.role === "admin" && <NavLink to="/admin/reviews" className={navLinkClass}>Course reviews</NavLink>
          {user?.role === "admin" && <NavLink to="/admin/reviews" className={navLinkClass}>Course reviews</NavLink>}
        </div>

        <div className="hidden flex-1 items-center justify-end gap-3 lg:flex">
          <div className="hidden xl:block"><SearchForm /></div>
          {user ? (
            <>
              <span className="hidden max-w-36 truncate text-sm text-slate-600 xl:block">Hi, {user.name}</span>
              <button
                type="button"
                onClick={() => logoutUser()}
                disabled={isLoggingOut}
                className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-60"
              >
                <LogOut size={16} /> {isLoggingOut ? "Signing out..." : "Logout"}
              </button>
            </>
          ) : (
            <>
              <Link to="/" className="rounded-full px-4 py-2 text-sm font-semibold text-slate-700 hover:text-indigo-600">Log in</Link>
              <Link to="/register" className="rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700">Sign up</Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 lg:hidden"
        >
          {mobileOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      {mobileOpen && (
        <div id="mobile-navigation" className="absolute left-0 right-0 top-full border-b border-slate-200 bg-white p-4 shadow-lg lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-4">
            <SearchForm mobile />
            <NavLink to="/home" className={navLinkClass}>Home</NavLink>
            <NavLink to="/courses" className={navLinkClass}>Courses</NavLink>
            <NavLink to="/blog" className={navLinkClass}>Blog</NavLink>
            {roleLink && <NavLink to={roleLink.to} className={navLinkClass}>{roleLink.label}</NavLink>}
            {user ? (
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
                <span className="text-sm text-slate-600">Signed in as {user.name}</span>
                <button type="button" onClick={() => logoutUser()} disabled={isLoggingOut} className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60">
                  <LogOut size={15} /> {isLoggingOut ? "Signing out..." : "Logout"}
                </button>
              </div>
            ) : (
              <div className="flex gap-3 border-t border-slate-100 pt-3">
                <Link to="/" className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold">Log in</Link>
                <Link to="/register" className="rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white">Sign up</Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
