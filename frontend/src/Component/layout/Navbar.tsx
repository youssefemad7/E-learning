import React from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import { faSquare } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useLogout } from "../../features/Auth/useLogout";
import { useRestoreSession } from "../../features/Auth/useRestoreSession";

export default function Component() {
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = React.useState(false);
  const [searchValue, setSearchValue] = React.useState(
    new URLSearchParams(location.search).get("q") ?? "",
  );
  const { logoutUser, isLoggingOut } = useLogout();
  const { user } = useRestoreSession();

  React.useEffect(() => {
    setSearchValue(new URLSearchParams(location.search).get("q") ?? "");
  }, [location.search]);

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = searchValue.trim();
    navigate(query ? `/courses?q=${encodeURIComponent(query)}` : "/courses");
    setOpen(false);
  };

  const linkClass = (path: string) =>
    location.pathname.toLowerCase() === path.toLowerCase()
      ? "text-indigo-500 font-bold whitespace-nowrap"
      : "text-[#000000] font-medium whitespace-nowrap";

  return (
    <nav
      className={`relative z-40 flex w-full items-center justify-between gap-4 border-b border-none px-4 py-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-24 ${location.pathname === "/home" ? "bg-[#00CBB8]" : "bg-[#FFFFFF]"}`}
    >
      <Link
        to="/home"
        onClick={() => setOpen(false)}
        className="relative flex shrink-0 items-center"
      >
        <FontAwesomeIcon
          icon={faSquare}
          className="absolute -left-3 -top-2 rotate-45 text-[#00FFF0] sm:-left-5"
          size="3x"
        />
        <h1 className="z-10 text-2xl font-bold text-[#000000]">TOTC</h1>
      </Link>

      {/* Original desktop navigation, shown when there is enough room */}
      <div className="hidden xl:flex xl:flex-1 xl:items-center xl:justify-center xl:gap-6 2xl:gap-8">
        <Link to="/home" className={linkClass("/home")}>
          Home
        </Link>
        <Link to="/courses" className={linkClass("/courses")}>
          Courses
        </Link>
        {user?.role === "student" && (
          <>
            <Link to="/my-learning" className={linkClass("/my-learning")}>
              My Learning
            </Link>

            <Link
              to="/payment-history"
              className={linkClass("/payment-history")}
            >
              Payment History
            </Link>
          </>
        )}
        <Link to="/blog" className={linkClass("/blog")}>
          Blog
        </Link>
        {user?.role === "instructor" && (
          <Link to="/instructor" className={linkClass("/instructor")}>
            Instructor Dashboard
          </Link>
        )}
        {user?.role === "admin" && (
          <>
            <Link to="/admin/users" className={linkClass("/admin/users")}>
              Users
            </Link>
            <Link
              to="/admin/categories"
              className={linkClass("/admin/categories")}
            >
              Categories
            </Link>
            <Link to="/admin/reviews" className={linkClass("/admin/reviews")}>
              Course Management
            </Link>
            <Link
              to="/admin/dashboard"
              className={linkClass("/admin/dashboard")}
            >
              Overview
            </Link>
          </>
        )}
      </div>

      <div className="hidden xl:flex xl:shrink-0 xl:items-center xl:gap-3">
        <form
          onSubmit={handleSearch}
          className="flex w-40 items-center gap-2 rounded-full border border-gray-300 px-3 text-sm 2xl:w-52"
        >
          <input
            className="min-w-0 w-full border-none bg-transparent py-1.5 outline-none placeholder-gray-500"
            type="search"
            value={searchValue}
            onChange={(event) => setSearchValue(event.target.value)}
            placeholder="Search courses"
            aria-label="Search courses"
          />
          <button
            type="submit"
            aria-label="Search"
            className="shrink-0 text-gray-500"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10.836 10.615 15 14.695"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M9.141 11.738c2.729-1.136 4.001-4.224 2.841-6.898S7.67.921 4.942 2.057C2.211 3.193.94 6.281 2.1 8.955s4.312 3.92 7.041 2.783"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </form>
        {user ? (
          <>
            <button
              type="button"
              className="cursor-pointer whitespace-nowrap rounded-full bg-indigo-500 px-5 py-2 text-white transition hover:bg-indigo-600 disabled:opacity-60"
              onClick={() => logoutUser()}
              disabled={isLoggingOut}
            >
              {isLoggingOut ? "Logging out..." : "Logout"}
            </button>
            <div className="max-w-40 truncate whitespace-nowrap rounded-full bg-indigo-500 px-3 py-2 text-white">
              Welcome {user.name}
            </div>
          </>
        ) : (
          <Link
            to="/"
            className="whitespace-nowrap rounded-full bg-indigo-500 px-5 py-2 text-white transition hover:bg-indigo-600"
          >
            Login
          </Link>
        )}
      </div>

      {/* Mobile/tablet menu */}
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="navbar-mobile-menu"
        className="inline-flex h-10 w-10 shrink-0 items-center justify-center xl:hidden"
      >
        {open ? (
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="m4 4 12 12M16 4 4 16"
              stroke="#426287"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        ) : (
          <svg
            width="21"
            height="15"
            viewBox="0 0 21 15"
            fill="none"
            aria-hidden="true"
          >
            <rect width="21" height="1.5" rx=".75" fill="#426287" />
            <rect x="8" y="6" width="13" height="1.5" rx=".75" fill="#426287" />
            <rect
              x="6"
              y="13"
              width="15"
              height="1.5"
              rx=".75"
              fill="#426287"
            />
          </svg>
        )}
      </button>

      {open && (
        <div
          id="navbar-mobile-menu"
          className="absolute left-0 right-0 top-full flex flex-col items-start gap-4 border-t border-gray-100 bg-white px-5 py-5 text-sm shadow-md xl:hidden"
        >
          <Link
            to="/home"
            onClick={() => setOpen(false)}
            className={linkClass("/home")}
          >
            Home
          </Link>
          <Link
            to="/courses"
            onClick={() => setOpen(false)}
            className={linkClass("/courses")}
          >
            Courses
          </Link>
          {user?.role === "student" && (
            <>
              <Link
                to="/my-learning"
                onClick={() => setOpen(false)}
                className={linkClass("/my-learning")}
              >
                My Learning
              </Link>

              <Link
                to="/payment-history"
                onClick={() => setOpen(false)}
                className={linkClass("/payment-history")}
              >
                Payment History
              </Link>
            </>
          )}
          <Link
            to="/blog"
            onClick={() => setOpen(false)}
            className={linkClass("/blog")}
          >
            Blog
          </Link>
          {user?.role === "instructor" && (
            <Link
              to="/instructor"
              onClick={() => setOpen(false)}
              className={linkClass("/instructor")}
            >
              Instructor Dashboard
            </Link>
          )}
          {user?.role === "admin" && (
            <>
              <Link
                to="/admin/users"
                onClick={() => setOpen(false)}
                className={linkClass("/admin/users")}
              >
                Users
              </Link>
              <Link
                to="/admin/categories"
                onClick={() => setOpen(false)}
                className={linkClass("/admin/categories")}
              >
                Categories
              </Link>
              <Link
                to="/admin/reviews"
                onClick={() => setOpen(false)}
                className={linkClass("/admin/reviews")}
              >
                Course Management
              </Link>
              <Link
                to="/admin/dashboard"
                onClick={() => setOpen(false)}
                className={linkClass("/admin/dashboard")}
              >
                Overview
              </Link>
            </>
          )}
          <form
            onSubmit={handleSearch}
            className="flex w-full max-w-sm items-center gap-2 rounded-full border border-gray-300 px-3"
          >
            <input
              className="min-w-0 w-full border-none bg-transparent py-2 outline-none placeholder-gray-500"
              type="search"
              value={searchValue}
              onChange={(event) => setSearchValue(event.target.value)}
              placeholder="Search courses"
              aria-label="Search courses"
            />
            <button
              type="submit"
              aria-label="Search"
              className="shrink-0 text-gray-500"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M10.836 10.615 15 14.695"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M9.141 11.738c2.729-1.136 4.001-4.224 2.841-6.898S7.67.921 4.942 2.057C2.211 3.193.94 6.281 2.1 8.955s4.312 3.92 7.041 2.783"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </form>
          <div className="flex w-full flex-wrap items-center gap-3 border-t border-gray-100 pt-4">
            {user ? (
              <>
                <button
                  type="button"
                  className="cursor-pointer rounded-full bg-indigo-500 px-6 py-2 text-white transition hover:bg-indigo-600 disabled:opacity-60"
                  onClick={() => logoutUser()}
                  disabled={isLoggingOut}
                >
                  {isLoggingOut ? "Logging out..." : "Logout"}
                </button>
                <div className="max-w-full truncate rounded-full bg-indigo-500 px-6 py-2 text-white">
                  Welcome {user.name}
                </div>
              </>
            ) : (
              <Link
                to="/"
                onClick={() => setOpen(false)}
                className="rounded-full bg-indigo-500 px-6 py-2 text-white transition hover:bg-indigo-600"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
